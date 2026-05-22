# Security Specification for Kindergarten Management System

## Data Invariants
1. A Registration must have the submitting user's UID in `userId` to be eligible for ownership.
2. Only an Admin (listed in `/admins/{userId}`) can change a Registration's `status`.
3. Public content (Blog, Teachers, Gallery) is read-only for unauthenticated users and modifiable only by Admins.
4. Activity Logs are write-only for the system (auth users can trigger a log entry creation) and read-only for Admins.

## The "Dirty Dozen" Payloads (Denial Targets)
1. Creating a Registration with someone else's `userId`.
2. Updating a Registration's `status` as a non-admin.
3. Deleting a Registration as a parent after it's been "verified".
4. Creating a Blog post as a normal user.
5. Injecting a 1MB string into a Teacher's `name` field.
6. Accessing the `/logs` collection as a parent user.
7. Updating the `registrationFeeStatus` without being an Admin.
8. Bypassing state flow (e.g., status "pending" -> "paid" without "verified" step, if enforced).
9. Spoofing `createdAt` to a past date.
10. Reading another parent's Registration data.
11. Modifying PII fields of a student by an unauthorized user.
12. Listing all Registrations as a standard authenticated user.

## Security Rules Implementation Strategy
- Use `isAdmin()` helper check against `/admins/$(request.auth.uid)`.
- Use `isOwner()` helper check against `resource.data.userId == request.auth.uid`.
- Use a `isValidRegistration()` helper for schema validation.
- Default deny for all other paths.
