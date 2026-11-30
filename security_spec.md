# Firestore Security Specification (Phase 0 — Payload-First Security TDD)

## 1. Data Invariants & Access Model

### Master Source of Truth
- **Public Patients (Unauthenticated)**: May ONLY `create` a strictly validated document in `/appointment_requests/{requestId}` with `status == 'pending'`, server timestamps (`createdAt == request.time`, `updatedAt == request.time`), and minimal scheduling fields (`referenceNumber`, `patientName`, `phone`, `preferredDate`, `concern`). They may NEVER `get`, `list`, `update`, or `delete` any document in `/appointment_requests` or `/admins`.
- **Verified Hospital Staff Admins (`isAdmin()`)**: Determined solely by a verified Google account matching either the bootstrapped admin email (`saikirangoud152@gmail.com` with `email_verified == true`) or a trusted record in `/admins/{request.auth.uid}` (with `email_verified == true`). Only verified admins may `get`, `list`, `update` (`status` and `updatedAt` only), or `delete` appointment requests.
- **Data Minimization Invariant**: Sensitive clinical details (e.g., symptoms, medical notes, diagnoses, insurance IDs) are strictly rejected at the rules boundary via `keys().hasOnly(...)`.
- **Immutability & Temporal Integrity**: Once created, `referenceNumber`, `patientName`, `phone`, `preferredDate`, `concern`, and `createdAt` are immutable. Every `createdAt` on create and `updatedAt` on create/update must equal `request.time`.

---

## 2. The "Dirty Dozen" Adversarial Payloads

All 12 payloads below MUST be rejected with `PERMISSION_DENIED`:

1. **Ghost/Shadow Sensitive Field Injection (`create` on `/appointment_requests/{id}`)**:
   ```json
   {
     "referenceNumber": "SSMH-1130-4821",
     "patientName": "Ramesh Kumar",
     "phone": "9490123456",
     "preferredDate": "2026-12-01",
     "concern": "General Surgery",
     "status": "pending",
     "medicalHistory": "Detailed sensitive diagnosis",
     "createdAt": "SERVER_TIME",
     "updatedAt": "SERVER_TIME"
   }
   ```
2. **Status Forgery on Public Create (`status: "confirmed"`)**:
   ```json
   {
     "referenceNumber": "SSMH-1130-4821",
     "patientName": "Ramesh Kumar",
     "phone": "9490123456",
     "preferredDate": "2026-12-01",
     "concern": "General Surgery",
     "status": "confirmed",
     "createdAt": "SERVER_TIME",
     "updatedAt": "SERVER_TIME"
   }
   ```
3. **Client-Forged Timestamp on Create (`createdAt != request.time`)**:
   ```json
   {
     "referenceNumber": "SSMH-1130-4821",
     "patientName": "Ramesh Kumar",
     "phone": "9490123456",
     "preferredDate": "2026-12-01",
     "concern": "General Surgery",
     "status": "pending",
     "createdAt": "2020-01-01T00:00:00Z",
     "updatedAt": "SERVER_TIME"
   }
   ```
4. **Denial-of-Wallet Oversized `patientName` (> 80 chars)**:
   ```json
   {
     "referenceNumber": "SSMH-1130-4821",
     "patientName": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
     "phone": "9490123456",
     "preferredDate": "2026-12-01",
     "concern": "General Surgery",
     "status": "pending",
     "createdAt": "SERVER_TIME",
     "updatedAt": "SERVER_TIME"
   }
   ```
5. **Invalid Phone Format Injection (Non-10-digit string)**:
   ```json
   {
     "referenceNumber": "SSMH-1130-4821",
     "patientName": "Ramesh Kumar",
     "phone": "+91-94901-DROP",
     "preferredDate": "2026-12-01",
     "concern": "General Surgery",
     "status": "pending",
     "createdAt": "SERVER_TIME",
     "updatedAt": "SERVER_TIME"
   }
   ```
6. **Arbitrary Concern Enum Bypass**:
   ```json
   {
     "referenceNumber": "SSMH-1130-4821",
     "patientName": "Ramesh Kumar",
     "phone": "9490123456",
     "preferredDate": "2026-12-01",
     "concern": "Unlisted Sensitive Condition",
     "status": "pending",
     "createdAt": "SERVER_TIME",
     "updatedAt": "SERVER_TIME"
   }
   ```
7. **ID Poisoning on Document Path (`requestId` with invalid chars or > 128 chars)**:
   ```json
   {
     "requestId": "../../admins/attacker$inject",
     "payload": { "referenceNumber": "SSMH-1130-4821" }
   }
   ```
8. **PII Blanket Read by Unauthenticated or Non-Admin Signed-In User (`get` / `list` on `/appointment_requests`)**:
   ```json
   {
     "operation": "list",
     "path": "/appointment_requests",
     "auth": { "uid": "random-patient-uid", "email": "patient@example.com", "email_verified": true }
   }
   ```
9. **Email Spoofing Attack (Bootstrap Email with `email_verified: false`)**:
   ```json
   {
     "operation": "list",
     "path": "/appointment_requests",
     "auth": { "uid": "spoofed-uid", "email": "saikirangoud152@gmail.com", "email_verified": false }
   }
   ```
10. **Self-Assigned Admin Privilege Escalation (`create` on `/admins/{selfUid}`)**:
    ```json
    {
      "operation": "create",
      "path": "/admins/attacker-uid",
      "auth": { "uid": "attacker-uid", "email": "attacker@example.com", "email_verified": true },
      "payload": {
        "email": "attacker@example.com",
        "displayName": "Fake Staff",
        "role": "admin",
        "createdAt": "SERVER_TIME",
        "addedBy": "attacker-uid"
      }
    }
    ```
11. **Immutable Patient Data Tampering on Admin Update (modifying `phone` or `createdAt`)**:
    ```json
    {
      "operation": "update",
      "path": "/appointment_requests/SSMH-1130-4821",
      "auth": { "uid": "admin-uid", "email": "saikirangoud152@gmail.com", "email_verified": true },
      "payload": {
        "phone": "9999999999",
        "status": "confirmed",
        "updatedAt": "SERVER_TIME"
      }
    }
    ```
12. **Value Poisoning on Admin Update (`status` set to non-enum/boolean/oversized string)**:
    ```json
    {
      "operation": "update",
      "path": "/appointment_requests/SSMH-1130-4821",
      "auth": { "uid": "admin-uid", "email": "saikirangoud152@gmail.com", "email_verified": true },
      "payload": {
        "status": "hacked_status_value",
        "updatedAt": "SERVER_TIME"
      }
    }
    ```
