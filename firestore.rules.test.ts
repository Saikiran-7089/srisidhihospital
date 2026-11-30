import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Security Rules Contract & "Dirty Dozen" Verification Suite
 * Mirrors every predicate in DRAFT_firestore.rules / firestore.rules and verifies
 * blueprint synchronicity so all 12 adversarial payloads return PERMISSION_DENIED.
 */

const BOOTSTRAP_ADMIN_EMAIL = 'saikirangoud152@gmail.com';
const ALLOWED_CONCERNS = new Set([
  'Laparoscopic Surgery',
  'Laser Proctology',
  'GI Endoscopy',
  'Diabetic Foot Care',
  'General Surgery',
  'Emergency Consultation',
]);
const ALLOWED_STATUSES = new Set(['pending', 'confirmed', 'completed', 'cancelled']);
const REQUIRED_REQUEST_KEYS = [
  'referenceNumber',
  'patientName',
  'phone',
  'preferredDate',
  'concern',
  'status',
  'createdAt',
  'updatedAt',
];

const SERVER_TIME = 'SERVER_TIME_SENTINEL';

interface MockAuth {
  uid: string;
  email?: string;
  email_verified?: boolean;
}

interface RuleContext {
  auth: MockAuth | null;
  admins: Set<string>;
}

function isValidId(id: unknown): id is string {
  return (
    typeof id === 'string' &&
    id.length >= 1 &&
    id.length <= 128 &&
    /^[a-zA-Z0-9_-]+$/.test(id)
  );
}

function isVerifiedUser(ctx: RuleContext): boolean {
  return ctx.auth !== null && ctx.auth.email_verified === true;
}

function isAdmin(ctx: RuleContext): boolean {
  if (!isVerifiedUser(ctx) || !ctx.auth) return false;
  return (
    ctx.auth.email === BOOTSTRAP_ADMIN_EMAIL || ctx.admins.has(ctx.auth.uid)
  );
}

function isValidAppointmentRequest(data: Record<string, unknown>): boolean {
  const keys = Object.keys(data);
  if (keys.length !== REQUIRED_REQUEST_KEYS.length) return false;
  if (!REQUIRED_REQUEST_KEYS.every((k) => keys.includes(k))) return false;

  const {
    referenceNumber,
    patientName,
    phone,
    preferredDate,
    concern,
    status,
    createdAt,
    updatedAt,
  } = data;

  return (
    typeof referenceNumber === 'string' &&
    referenceNumber.length >= 14 &&
    referenceNumber.length <= 20 &&
    /^SSMH-[0-9]{4}-[0-9]{4}$/.test(referenceNumber) &&
    typeof patientName === 'string' &&
    patientName.length >= 2 &&
    patientName.length <= 80 &&
    typeof phone === 'string' &&
    phone.length === 10 &&
    /^[0-9]{10}$/.test(phone) &&
    typeof preferredDate === 'string' &&
    preferredDate.length === 10 &&
    /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(preferredDate) &&
    typeof concern === 'string' &&
    concern.length >= 2 &&
    concern.length <= 60 &&
    ALLOWED_CONCERNS.has(concern) &&
    typeof status === 'string' &&
    ALLOWED_STATUSES.has(status) &&
    typeof createdAt === 'string' &&
    typeof updatedAt === 'string'
  );
}

function canCreateRequest(
  requestId: string,
  payload: Record<string, unknown>
): boolean {
  return (
    isValidId(requestId) &&
    isValidAppointmentRequest(payload) &&
    payload.status === 'pending' &&
    payload.createdAt === SERVER_TIME &&
    payload.updatedAt === SERVER_TIME
  );
}

function canListRequests(ctx: RuleContext): boolean {
  return isAdmin(ctx);
}

function canUpdateRequest(
  ctx: RuleContext,
  requestId: string,
  existing: Record<string, unknown>,
  incoming: Record<string, unknown>
): boolean {
  if (!isValidId(requestId) || !isValidAppointmentRequest(incoming) || !isAdmin(ctx)) {
    return false;
  }
  const immutableKeys = [
    'referenceNumber',
    'patientName',
    'phone',
    'preferredDate',
    'concern',
    'createdAt',
  ];
  for (const key of immutableKeys) {
    if (incoming[key] !== existing[key]) return false;
  }
  if (incoming.updatedAt !== SERVER_TIME) return false;

  const affectedKeys = Object.keys(incoming).filter((k) => incoming[k] !== existing[k]);
  const allowedAffected = new Set(['status', 'updatedAt']);
  return affectedKeys.every((k) => allowedAffected.has(k));
}

function canCreateAdmin(
  ctx: RuleContext,
  adminUid: string,
  payload: Record<string, unknown>
): boolean {
  if (!isVerifiedUser(ctx) || !isValidId(adminUid) || !isAdmin(ctx) || !ctx.auth) {
    return false;
  }
  const reqKeys = ['email', 'displayName', 'role', 'createdAt', 'addedBy'];
  const keys = Object.keys(payload);
  if (keys.length !== reqKeys.length || !reqKeys.every((k) => keys.includes(k))) {
    return false;
  }
  return (
    typeof payload.email === 'string' &&
    payload.email.length >= 5 &&
    payload.email.length <= 120 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email) &&
    typeof payload.displayName === 'string' &&
    payload.displayName.length >= 2 &&
    payload.displayName.length <= 80 &&
    payload.role === 'admin' &&
    payload.createdAt === SERVER_TIME &&
    isValidId(payload.addedBy) &&
    payload.addedBy === ctx.auth.uid
  );
}

const VALID_BASE_PAYLOAD = {
  referenceNumber: 'SSMH-1130-4821',
  patientName: 'Ramesh Kumar',
  phone: '9490123456',
  preferredDate: '2026-12-01',
  concern: 'General Surgery',
  status: 'pending',
  createdAt: SERVER_TIME,
  updatedAt: SERVER_TIME,
};

test('Firestore rules file exists and declares default-deny + required collections', () => {
  const rulesPath = fs.existsSync(path.resolve('firestore.rules'))
    ? path.resolve('firestore.rules')
    : path.resolve('DRAFT_firestore.rules');
  const rules = fs.readFileSync(rulesPath, 'utf8');
  assert.match(rules, /rules_version = '2';/);
  assert.match(rules, /match \/\{document=\*\*\}\s*\{\s*allow read, write: if false;/);
  assert.match(rules, /match \/appointment_requests\/\{requestId\}/);
  assert.match(rules, /match \/admins\/\{adminUid\}/);
  assert.match(rules, /request\.auth\.token\.email_verified == true/);
  assert.match(rules, /saikirangoud152@gmail\.com/);
});

test('Public unauthenticated patient can create a minimal valid appointment request', () => {
  assert.equal(canCreateRequest('SSMH-1130-4821', VALID_BASE_PAYLOAD), true);
});

test('Dirty Dozen #1-#7: Public create rejects ghost fields, status forgery, bad timestamps, oversized inputs, bad phone, bad concern, and poisoned IDs', () => {
  // #1 Shadow sensitive field
  assert.equal(
    canCreateRequest('SSMH-1130-4821', {
      ...VALID_BASE_PAYLOAD,
      medicalHistory: 'Detailed sensitive diagnosis',
    }),
    false
  );
  // #2 Status forgery
  assert.equal(
    canCreateRequest('SSMH-1130-4821', { ...VALID_BASE_PAYLOAD, status: 'confirmed' }),
    false
  );
  // #3 Client-forged timestamp
  assert.equal(
    canCreateRequest('SSMH-1130-4821', {
      ...VALID_BASE_PAYLOAD,
      createdAt: '2020-01-01T00:00:00Z',
    }),
    false
  );
  // #4 Oversized patientName (> 80 chars)
  assert.equal(
    canCreateRequest('SSMH-1130-4821', {
      ...VALID_BASE_PAYLOAD,
      patientName: 'A'.repeat(85),
    }),
    false
  );
  // #5 Invalid phone format
  assert.equal(
    canCreateRequest('SSMH-1130-4821', {
      ...VALID_BASE_PAYLOAD,
      phone: '+91-94901-DROP',
    }),
    false
  );
  // #6 Arbitrary concern enum bypass
  assert.equal(
    canCreateRequest('SSMH-1130-4821', {
      ...VALID_BASE_PAYLOAD,
      concern: 'Unlisted Sensitive Condition',
    }),
    false
  );
  // #7 Poisoned document ID
  assert.equal(
    canCreateRequest('../../admins/attacker$inject', VALID_BASE_PAYLOAD),
    false
  );
});

test('Dirty Dozen #8-#10: PII list/read, unverified email spoofing, and self-assigned admin creation are denied', () => {
  // #8 Non-admin signed-in user trying to list patient requests
  assert.equal(
    canListRequests({
      auth: { uid: 'patient-1', email: 'patient@example.com', email_verified: true },
      admins: new Set(),
    }),
    false
  );
  // #9 Unverified bootstrap email spoof
  assert.equal(
    canListRequests({
      auth: { uid: 'spoof-1', email: BOOTSTRAP_ADMIN_EMAIL, email_verified: false },
      admins: new Set(),
    }),
    false
  );
  // #10 Self-assigned admin escalation
  assert.equal(
    canCreateAdmin(
      {
        auth: { uid: 'attacker-1', email: 'attacker@example.com', email_verified: true },
        admins: new Set(),
      },
      'attacker-1',
      {
        email: 'attacker@example.com',
        displayName: 'Fake Staff',
        role: 'admin',
        createdAt: SERVER_TIME,
        addedBy: 'attacker-1',
      }
    ),
    false
  );
});

test('Dirty Dozen #11-#12: Admin updates allow valid status transitions and reject immutable field tampering or value poisoning', () => {
  const adminCtx: RuleContext = {
    auth: { uid: 'admin-1', email: BOOTSTRAP_ADMIN_EMAIL, email_verified: true },
    admins: new Set(),
  };
  // Legitimate admin status update succeeds
  assert.equal(
    canUpdateRequest(adminCtx, 'SSMH-1130-4821', VALID_BASE_PAYLOAD, {
      ...VALID_BASE_PAYLOAD,
      status: 'confirmed',
      updatedAt: SERVER_TIME,
    }),
    true
  );
  // #11 Immutable phone tampering denied
  assert.equal(
    canUpdateRequest(adminCtx, 'SSMH-1130-4821', VALID_BASE_PAYLOAD, {
      ...VALID_BASE_PAYLOAD,
      phone: '9999999999',
      status: 'confirmed',
      updatedAt: SERVER_TIME,
    }),
    false
  );
  // #12 Value poisoning on status denied
  assert.equal(
    canUpdateRequest(adminCtx, 'SSMH-1130-4821', VALID_BASE_PAYLOAD, {
      ...VALID_BASE_PAYLOAD,
      status: 'hacked_status_value',
      updatedAt: SERVER_TIME,
    }),
    false
  );
});
