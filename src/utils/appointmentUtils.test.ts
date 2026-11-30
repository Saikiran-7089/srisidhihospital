import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createBookedAppointment,
  generateReferenceNumber,
  getResponseTier,
  validateAppointmentInput,
} from './appointmentUtils';

test('validateAppointmentInput rejects missing or invalid fields', () => {
  assert.deepEqual(
    validateAppointmentInput({
      name: 'A',
      phone: '9490123456',
      date: '2026-12-01',
      specialty: 'Laparoscopic Surgery',
      note: '',
    }),
    { ok: false, error: 'invalid_name' }
  );

  assert.deepEqual(
    validateAppointmentInput({
      name: 'Ramesh Kumar',
      phone: '12345',
      date: '2026-12-01',
      specialty: 'Laparoscopic Surgery',
      note: '',
    }),
    { ok: false, error: 'invalid_phone' }
  );

  assert.deepEqual(
    validateAppointmentInput({
      name: 'Ramesh Kumar',
      phone: '+91 94901 23456',
      date: '',
      specialty: 'Laparoscopic Surgery',
      note: '',
    }),
    { ok: false, error: 'missing_date' }
  );

  assert.deepEqual(
    validateAppointmentInput({
      name: 'Ramesh Kumar',
      phone: '+91 94901 23456',
      date: '2026-12-01',
      specialty: '',
      note: '',
    }),
    { ok: false, error: 'missing_specialty' }
  );
});

test('validateAppointmentInput normalizes valid phone numbers and trims whitespace', () => {
  const result = validateAppointmentInput({
    name: '  S. Venkat Reddy  ',
    phone: '+91 94901-23456',
    date: '2026-12-05',
    specialty: 'Laser Proctology',
    note: '  Consultation needed  ',
  });

  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal(result.data.name, 'S. Venkat Reddy');
    assert.equal(result.data.phone, '9490123456');
    assert.equal(result.data.note, 'Consultation needed');
  }
});

test('generateReferenceNumber produces deterministic SSMH-MMDD-XXXX format', () => {
  const fixedDate = new Date(2026, 10, 30, 10, 15, 0); // Nov 30, 2026
  const ref = generateReferenceNumber(fixedDate, () => 0.5);
  assert.equal(ref, 'SSMH-1130-5500');
});

test('getResponseTier distinguishes emergency vs standard appointments', () => {
  assert.equal(getResponseTier('Emergency Consultation'), 'emergency');
  assert.equal(getResponseTier('Laparoscopic Surgery'), 'standard');
  assert.equal(getResponseTier('Laser Proctology'), 'standard');
});

test('createBookedAppointment populates referenceNumber and responseTier', () => {
  const fixedDate = new Date(2026, 10, 30, 10, 15, 0);
  const booked = createBookedAppointment(
    {
      name: 'Ramesh Kumar',
      phone: '9490123456',
      date: '2026-12-01',
      specialty: 'Emergency Consultation',
      note: 'Acute pain',
    },
    fixedDate,
    () => 0.1234
  );

  assert.equal(booked.referenceNumber, 'SSMH-1130-2110');
  assert.equal(booked.responseTier, 'emergency');
  assert.equal(booked.name, 'Ramesh Kumar');
});
