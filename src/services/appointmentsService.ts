import type { User } from 'firebase/auth';
import {
  Timestamp,
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import {
  BOOTSTRAP_ADMIN_EMAIL,
  OperationType,
  db,
  handleFirestoreError,
} from '../firebase';
import type { AppointmentRequestRecord, AppointmentStatus } from '../utils/adminUtils';
import {
  ALLOWED_CONCERNS,
  PATIENT_NAME_MAX_LENGTH,
  type BookedAppointment,
} from '../utils/appointmentUtils';

const REQUESTS_COLLECTION = 'appointment_requests';
const ADMINS_COLLECTION = 'admins';

function toTimestampMs(value: unknown): number {
  if (value instanceof Timestamp) {
    return value.toMillis();
  }
  if (
    value &&
    typeof value === 'object' &&
    'toMillis' in value &&
    typeof (value as { toMillis: unknown }).toMillis === 'function'
  ) {
    return (value as { toMillis: () => number }).toMillis();
  }
  return Date.now();
}

/**
 * Persists a minimal appointment request to Firestore without requiring patient login.
 * Strictly enforces firebase-blueprint.json bounds and excludes any free-text clinical notes.
 */
export async function saveAppointmentRequest(
  booking: BookedAppointment
): Promise<string> {
  const sanitizedName = booking.name.trim().slice(0, PATIENT_NAME_MAX_LENGTH);
  const sanitizedPhone = booking.phone.replace(/\D/g, '').slice(-10);
  const sanitizedDate = booking.date.trim().slice(0, 10);
  const sanitizedConcern = (ALLOWED_CONCERNS as readonly string[]).includes(
    booking.specialty
  )
    ? booking.specialty
    : 'General Surgery';

  const payload = {
    referenceNumber: booking.referenceNumber,
    patientName: sanitizedName,
    phone: sanitizedPhone,
    preferredDate: sanitizedDate,
    concern: sanitizedConcern,
    status: 'pending' as AppointmentStatus,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    const docRef = await addDoc(collection(db, REQUESTS_COLLECTION), payload);
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, REQUESTS_COLLECTION);
  }
}

/**
 * Verifies whether a signed-in Google user is authorized hospital staff.
 * Checks verified bootstrap admin email first, then checks /admins/{uid}.
 */
export async function checkIsStaffAdmin(user: User): Promise<boolean> {
  if (!user.emailVerified) {
    return false;
  }
  if (
    user.email &&
    user.email.toLowerCase() === BOOTSTRAP_ADMIN_EMAIL.toLowerCase()
  ) {
    return true;
  }

  const adminDocPath = `${ADMINS_COLLECTION}/${user.uid}`;
  try {
    const snap = await getDoc(doc(db, ADMINS_COLLECTION, user.uid));
    return snap.exists() && snap.data()?.role === 'admin';
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, adminDocPath);
  }
}

/**
 * Subscribes in real time to all appointment requests for authorized hospital staff.
 * Must only be called once authentication and staff admin authorization are confirmed.
 */
export function subscribeToAppointmentRequests(
  onUpdate: (records: AppointmentRequestRecord[]) => void,
  onError: (err: Error) => void
): () => void {
  const q = query(
    collection(db, REQUESTS_COLLECTION),
    orderBy('createdAt', 'desc')
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const records: AppointmentRequestRecord[] = snapshot.docs.map((docSnap) => {
        const data = docSnap.data();
        const statusRaw = String(data.status ?? 'pending');
        const status: AppointmentStatus =
          statusRaw === 'confirmed' ||
          statusRaw === 'completed' ||
          statusRaw === 'cancelled'
            ? statusRaw
            : 'pending';

        return {
          id: docSnap.id,
          referenceNumber: String(data.referenceNumber ?? ''),
          patientName: String(data.patientName ?? ''),
          phone: String(data.phone ?? ''),
          preferredDate: String(data.preferredDate ?? ''),
          concern: String(data.concern ?? ''),
          status,
          createdAtMs: toTimestampMs(data.createdAt),
          updatedAtMs: toTimestampMs(data.updatedAt),
        };
      });
      onUpdate(records);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, REQUESTS_COLLECTION);
      } catch (wrappedError) {
        onError(
          wrappedError instanceof Error
            ? wrappedError
            : new Error(String(wrappedError))
        );
      }
    }
  );
}

/**
 * Updates only the workflow status and server timestamp of an appointment request.
 */
export async function updateAppointmentStatus(
  requestId: string,
  status: AppointmentStatus
): Promise<void> {
  const path = `${REQUESTS_COLLECTION}/${requestId}`;
  try {
    await updateDoc(doc(db, REQUESTS_COLLECTION, requestId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

/**
 * Permanently removes an appointment request document (admin-only).
 */
export async function deleteAppointmentRequest(requestId: string): Promise<void> {
  const path = `${REQUESTS_COLLECTION}/${requestId}`;
  try {
    await deleteDoc(doc(db, REQUESTS_COLLECTION, requestId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
