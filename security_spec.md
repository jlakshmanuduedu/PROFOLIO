# Security Specification — Jonnakuti Lakshmanudu Portfolio

## 1. Data Invariants
1. **Owner-Only Mutations**: Only the verified portfolio owner (`request.auth.token.email == 'jlakshmanuduedu@gmail.com' && request.auth.token.email_verified == true` or an entry in `/admins/{uid}` with verified email) may create, update, or delete portfolio content (`/portfolio_content/main`) or media (`/portfolio_media/{mediaId}`).
2. **Public Website Isolation**: Public visitors can only `get` `/portfolio_content/main` and referenced `/portfolio_media/{mediaId}` assets; `list` queries on `/portfolio_content`, `/portfolio_media`, and `/admins` are explicitly denied.
3. **Private PII Segregation**: Visitor submissions in `/contact_inquiries/{inquiryId}` contain personal emails and messages. Public clients may only `create` strictly validated inquiry records and can NEVER `get`, `list`, `update`, or `delete` them. Only the authenticated owner may `get`, `list`, or `delete` inquiries.
4. **Temporal & Identity Integrity**: All server timestamps (`createdAt`, `updatedAt`) must equal `request.time`. Owner identifiers (`updatedBy`, `ownerId`) must match `request.auth.uid` and remain immutable on updates.
5. **Path & Size Hardening**: Every document ID must match `^[a-zA-Z0-9_\-]+$` (`<= 128` chars), and every string and array enforces explicit upper bounds.

## 2. Adversarial "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)
1. **Unauthenticated Portfolio Overwrite**: `setDoc('/portfolio_content/main', {...})` with `auth = null` -> DENIED.
2. **Non-Owner Signed-In Portfolio Write**: `setDoc('/portfolio_content/main', {...})` signed in as `attacker@gmail.com` (`email_verified: true`) -> DENIED.
3. **Unverified Owner Email Spoof**: Write `/portfolio_content/main` with `email = 'jlakshmanuduedu@gmail.com'` and `email_verified = false` -> DENIED.
4. **Shadow Field Injection on Portfolio**: Owner writes `/portfolio_content/main` with extra key `isAdminOverride: true` -> DENIED (`hasOnly` check).
5. **Wrong Portfolio Document ID**: Owner attempts write to `/portfolio_content/backup` -> DENIED (`docId == 'main'` check).
6. **Unauthenticated PII Read**: Visitor calls `getDocs('/contact_inquiries')` or `getDoc('/contact_inquiries/inq_1')` -> DENIED.
7. **Non-Owner Authenticated PII Read**: Signed-in `other@gmail.com` attempts `getDocs('/contact_inquiries')` -> DENIED.
8. **Malicious Inquiry Timestamp Spoof**: Visitor creates `/contact_inquiries/inq_1` with backdated `createdAt` (`!= request.time`) -> DENIED.
9. **Inquiry Field / Category Poisoning**: Visitor creates `/contact_inquiries/inq_1` with `category: 'AdminOverride'` or `message` > 3000 chars -> DENIED.
10. **Self-Privilege Escalation**: Signed-in `attacker@gmail.com` tries `setDoc('/admins/<uid>', { role: 'owner' })` -> DENIED.
11. **Oversized Media Resource Exhaustion**: Write `/portfolio_media/m1` with `dataUrl` > 900,000 bytes or disallowed `mimeType: 'text/html'` -> DENIED.
12. **Poisoned Document ID**: Create `/portfolio_media/../../etc/passwd` or >128 char ID -> DENIED (`isValidId` regex/length guard).
