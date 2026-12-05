# Security Specification & Threat Model

## 1. Data Invariants
1. **Default Deny**: Every unspecified Firestore path is denied (`match /{document=**} { allow read, write: if false; }`).
2. **Admin Verification**: Administrative operations require `request.auth != null`, `request.auth.token.email_verified == true`, and either the bootstrapped owner email (`sajidaabdisalam@gmail.com`) or existence in `/admins/$(request.auth.uid)`.
3. **Appointment PII Isolation**: Patient bookings (`/appointments/{appointmentId}`) contain PII (patient full name, phone number, notes). Public clients can only `create` new pending bookings (`status == 'pending'`, `createdAt == request.time`), and can NEVER `get`, `list`, `update`, or `delete` any appointment.
4. **Review Moderation**: Public clients can `get` and `list` only `status == 'approved'` reviews. Public `create` is restricted to `status == 'pending'`, `createdAt == request.time`, and bounded text lengths.
5. **Catalog Integrity**: `/clinic_info`, `/services`, `/doctors`, `/gallery` are publicly readable for rendering the clinic website, and writable ONLY by verified admins with strict schema validation.
6. **Path & Size Hardening**: All document IDs must match `^[a-zA-Z0-9_-]+$` (`<= 128` chars), and every string/map field has explicit `.size()` bounds.

## 2. The "Dirty Dozen" Malicious Payloads (All Must Yield `PERMISSION_DENIED`)
1. **PII List Scrape**: Unauthenticated or non-admin `list` on `/appointments`.
2. **PII Get Leak**: Non-admin `get` on `/appointments/appt_1`.
3. **Appointment Status Spoof on Create**: Public `create` on `/appointments/appt_2` with `status: "confirmed"`.
4. **Shadow Ghost Field on Appointment**: Public `create` on `/appointments/appt_3` adding `isVip: true` or `adminApproved: true`.
5. **Client Timestamp Forgery**: Public `create` on `/appointments/appt_4` with backdated `createdAt`.
6. **ID Poisoning**: `create` on `/appointments/` with a 500-character invalid ID containing `/$%`.
7. **Unverified Admin Email Spoof**: Request with `email == 'sajidaabdisalam@gmail.com'` and `email_verified == false` attempting to write `/services/s1`.
8. **Self-Admin Privilege Escalation**: Non-admin authenticated user writing `/admins/{theirUid}` with `{ role: "admin" }`.
9. **Auto-Approved Public Review**: Public `create` on `/reviews/rev_1` with `status: "approved"`.
10. **Reading Hidden/Pending Reviews**: Non-admin `get` or `list` on `/reviews` returning `status: "pending"` or `"hidden"`.
11. **Price Tampering**: Non-admin `update` on `/services/s1` changing `priceKgs` to `1`.
12. **Resource Exhaustion (Oversized String)**: Public `create` on `/appointments/appt_5` with a 50,000-character `notes` string.
