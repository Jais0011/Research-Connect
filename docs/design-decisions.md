# Design decisions

These decisions correct the initial AI-generated design to match the team's
scope and the current models in [`src/models`](../src/models/).

## Team corrections

- **Authentication:** Use Firebase Authentication with Google sign-in instead
  of university SSO. Passwords are never stored in Research Connect.
- **List fields:** Store skills, interests, majors, and coursework as string
  arrays on the relevant profile or project. Do not create separate Firestore
  collections for these values.
- **Saved-project identity:** Use
  `{studentId}_{projectId}` as the `SavedProject` document ID. This makes a
  student/project pair deterministic and prevents duplicate saves. IDs
  containing `_` or `/` are rejected so the delimiter cannot be ambiguous.
- **Sprint scope:** Interviews/invitations and file uploads are not included.
  A [`Document`](../src/models/Document.ts) stores only a file name and link.
- **Account roles:** A new Google account defaults to `student`. Only an
  administrator can assign the `faculty` role; users cannot promote themselves
  through the client.

## Firestore security work deferred to a later sprint

The current [`firestore.rules`](../firestore.rules) enforce ownership and role
checks for the main write paths, protect faculty project ownership, validate
optional GPA values, and constrain some project/application status changes.
The following hardening and verification work remains:

1. **Automated rules tests:** Run Firestore Emulator Suite tests for allowed and
   denied reads/writes. The rules have not yet been emulator-validated.
2. **Strict schema validation:** Add per-collection allowed-field lists and
   validate every required field's type, string length, and array size. Current
   rules do not fully validate every model's shape.
3. **Document-link policy:** Validate `Document.link` (allowed schemes/hosts
   and safe format) instead of accepting any string from an owner.
4. **Complete application transitions:** The model includes `withdrawn`, but
   the rules do not yet support the student withdrawal transition. Define and
   test the full status state machine, including faculty decisions.
5. **Role administration workflow:** Faculty assignment is protected from
   client self-promotion, but provisioning and auditing faculty role changes
   still need a trusted, documented admin workflow.

These items are deferred hardening; they do not imply that the current rules
allow a user to edit another user's profile or a project they do not own.
