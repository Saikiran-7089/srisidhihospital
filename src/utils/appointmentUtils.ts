export const PATIENT_NAME_MAX_LENGTH = 80;

export const ALLOWED_CONCERNS = [
  'Laparoscopic Surgery',
  'Laser Proctology',
  'GI Endoscopy',
  'Diabetic Foot Care',
  'General Surgery',
  'Emergency Consultation',
] as const;

export type AllowedConcern = (typeof ALLOWED_CONCERNS)[number];

export interface AppointmentFormInput {
  name: string;
  phone: string;
  date: string;
  specialty: string;
  note?: string;
}

export type AppointmentValidationError =
  | 'invalid_name'
  | 'invalid_phone'
  | 'missing_date'
  | 'missing_specialty';

export type ValidationResult =
  | {
      ok: true;
      data: {
        name: string;
        phone: string;
        date: string;
        specialty: string;
        note: string;
      };
    }
  | {
      ok: false;
      error: AppointmentValidationError;
    };

export type ResponseTier = 'emergency' | 'standard';

export interface BookedAppointment {
  referenceNumber: string;
  name: string;
  phone: string;
  date: string;
  specialty: string;
  note: string;
  responseTier: ResponseTier;
  createdAt: string;
}

export function getTodayIso(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function validateAppointmentInput(input: AppointmentFormInput): ValidationResult {
  const trimmedName = input.name.trim();
  const cleanedDigits = input.phone.replace(/\D/g, '');
  const trimmedDate = input.date.trim();
  const trimmedSpecialty = input.specialty.trim();

  if (trimmedName.length < 2 || trimmedName.length > PATIENT_NAME_MAX_LENGTH) {
    return { ok: false, error: 'invalid_name' };
  }

  if (cleanedDigits.length < 10 || cleanedDigits.length > 13) {
    return { ok: false, error: 'invalid_phone' };
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(trimmedDate)) {
    return { ok: false, error: 'missing_date' };
  }

  if (!(ALLOWED_CONCERNS as readonly string[]).includes(trimmedSpecialty)) {
    return { ok: false, error: 'missing_specialty' };
  }

  return {
    ok: true,
    data: {
      name: trimmedName,
      phone: cleanedDigits.slice(-10),
      date: trimmedDate,
      specialty: trimmedSpecialty,
      note: (input.note ?? '').trim(),
    },
  };
}

export function getResponseTier(specialty: string): ResponseTier {
  return specialty === 'Emergency Consultation' ? 'emergency' : 'standard';
}

export function generateReferenceNumber(
  now: Date = new Date(),
  randomFn: () => number = Math.random
): string {
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const suffix = String(Math.floor(1000 + randomFn() * 9000));
  return `SSMH-${mm}${dd}-${suffix}`;
}

export function createBookedAppointment(
  validData: {
    name: string;
    phone: string;
    date: string;
    specialty: string;
    note: string;
  },
  now: Date = new Date(),
  randomFn: () => number = Math.random
): BookedAppointment {
  return {
    referenceNumber: generateReferenceNumber(now, randomFn),
    name: validData.name,
    phone: validData.phone,
    date: validData.date,
    specialty: validData.specialty,
    note: validData.note,
    responseTier: getResponseTier(validData.specialty),
    createdAt: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  };
}
