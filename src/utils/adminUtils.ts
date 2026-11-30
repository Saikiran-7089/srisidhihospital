export type AppointmentStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export type StatusFilter = 'all' | AppointmentStatus;

export interface AppointmentRequestRecord {
  id: string;
  referenceNumber: string;
  patientName: string;
  phone: string;
  preferredDate: string;
  concern: string;
  status: AppointmentStatus;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface RequestStats {
  total: number;
  pending: number;
  confirmed: number;
  completed: number;
  cancelled: number;
  emergencyPending: number;
}

export interface RequestFilterOptions {
  statusFilter: StatusFilter;
  concernFilter: string;
  searchQuery: string;
}

export function computeRequestStats(
  requests: readonly AppointmentRequestRecord[]
): RequestStats {
  let pending = 0;
  let confirmed = 0;
  let completed = 0;
  let cancelled = 0;
  let emergencyPending = 0;

  for (const req of requests) {
    if (req.status === 'pending') {
      pending += 1;
      if (req.concern === 'Emergency Consultation') {
        emergencyPending += 1;
      }
    } else if (req.status === 'confirmed') {
      confirmed += 1;
    } else if (req.status === 'completed') {
      completed += 1;
    } else if (req.status === 'cancelled') {
      cancelled += 1;
    }
  }

  return {
    total: requests.length,
    pending,
    confirmed,
    completed,
    cancelled,
    emergencyPending,
  };
}

export function filterAppointmentRequests(
  requests: readonly AppointmentRequestRecord[],
  options: RequestFilterOptions
): AppointmentRequestRecord[] {
  const normalizedQuery = options.searchQuery.trim().toLowerCase();
  const normalizedDigits = normalizedQuery.replace(/\D/g, '');

  return requests.filter((req) => {
    if (options.statusFilter !== 'all' && req.status !== options.statusFilter) {
      return false;
    }
    if (options.concernFilter && req.concern !== options.concernFilter) {
      return false;
    }
    if (normalizedQuery) {
      const matchesName = req.patientName.toLowerCase().includes(normalizedQuery);
      const matchesRef = req.referenceNumber.toLowerCase().includes(normalizedQuery);
      const matchesPhone =
        req.phone.includes(normalizedQuery) ||
        (normalizedDigits.length >= 3 &&
          (req.phone.includes(normalizedDigits) ||
            `91${req.phone}`.includes(normalizedDigits)));
      if (!matchesName && !matchesRef && !matchesPhone) {
        return false;
      }
    }
    return true;
  });
}

export function isAdminRouteLocation(pathname: string, hash: string): boolean {
  const cleanHash = hash.replace(/^#\/?/, '').toLowerCase();
  const cleanPath = pathname.replace(/\/+$/, '').toLowerCase();
  return cleanHash === 'admin' || cleanPath === '/admin';
}

export function formatAdminTimestamp(ms: number): string {
  if (!ms || Number.isNaN(ms)) return '—';
  const d = new Date(ms);
  return d.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}
