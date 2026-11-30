import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AppointmentRequestRecord,
  computeRequestStats,
  filterAppointmentRequests,
  isAdminRouteLocation,
} from './adminUtils';

const SAMPLE_REQUESTS: AppointmentRequestRecord[] = [
  {
    id: 'req-1',
    referenceNumber: 'SSMH-1130-1001',
    patientName: 'S. Venkat Reddy',
    phone: '9490123456',
    preferredDate: '2026-12-01',
    concern: 'Laparoscopic Surgery',
    status: 'pending',
    createdAtMs: 1700000000000,
    updatedAtMs: 1700000000000,
  },
  {
    id: 'req-2',
    referenceNumber: 'SSMH-1130-1002',
    patientName: 'K. Padma',
    phone: '9848011223',
    preferredDate: '2026-12-01',
    concern: 'Emergency Consultation',
    status: 'pending',
    createdAtMs: 1700000001000,
    updatedAtMs: 1700000001000,
  },
  {
    id: 'req-3',
    referenceNumber: 'SSMH-1130-1003',
    patientName: 'Md. Rafeeq',
    phone: '9123456789',
    preferredDate: '2026-12-02',
    concern: 'Laser Proctology',
    status: 'confirmed',
    createdAtMs: 1700000002000,
    updatedAtMs: 1700000002000,
  },
  {
    id: 'req-4',
    referenceNumber: 'SSMH-1130-1004',
    patientName: 'Ramesh Kumar',
    phone: '9000111222',
    preferredDate: '2026-12-03',
    concern: 'General Surgery',
    status: 'completed',
    createdAtMs: 1700000003000,
    updatedAtMs: 1700000003000,
  },
];

test('computeRequestStats counts status buckets and pending emergencies accurately', () => {
  const stats = computeRequestStats(SAMPLE_REQUESTS);
  assert.deepEqual(stats, {
    total: 4,
    pending: 2,
    confirmed: 1,
    completed: 1,
    cancelled: 0,
    emergencyPending: 1,
  });
});

test('filterAppointmentRequests filters by status, concern, and search query', () => {
  const byStatus = filterAppointmentRequests(SAMPLE_REQUESTS, {
    statusFilter: 'pending',
    concernFilter: '',
    searchQuery: '',
  });
  assert.equal(byStatus.length, 2);

  const byConcern = filterAppointmentRequests(SAMPLE_REQUESTS, {
    statusFilter: 'all',
    concernFilter: 'Laser Proctology',
    searchQuery: '',
  });
  assert.deepEqual(byConcern.map((r) => r.id), ['req-3']);

  const byPhone = filterAppointmentRequests(SAMPLE_REQUESTS, {
    statusFilter: 'all',
    concernFilter: '',
    searchQuery: '+91 98480',
  });
  assert.deepEqual(byPhone.map((r) => r.id), ['req-2']);

  const byRef = filterAppointmentRequests(SAMPLE_REQUESTS, {
    statusFilter: 'all',
    concernFilter: '',
    searchQuery: '1004',
  });
  assert.deepEqual(byRef.map((r) => r.id), ['req-4']);
});

test('isAdminRouteLocation recognizes /admin and #admin cleanly', () => {
  assert.equal(isAdminRouteLocation('/', '#admin'), true);
  assert.equal(isAdminRouteLocation('/', '#/admin'), true);
  assert.equal(isAdminRouteLocation('/admin', ''), true);
  assert.equal(isAdminRouteLocation('/admin/', ''), true);
  assert.equal(isAdminRouteLocation('/', '#contact'), false);
  assert.equal(isAdminRouteLocation('/', ''), false);
});
