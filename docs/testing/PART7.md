# Part 7: Automated Testing and Code Quality

## Scope

Research Connect uses React, TypeScript, Firebase Authentication and Cloud
Firestore. Tests use Vitest; existing UI tests use React Testing Library.
The database feature selected for this work is **Issue #1: Save projects for
later**, identified in the repository README. Confirm that this is the user
story your team selected for the assignment before submitting.

The tests cover the existing data-access feature independently of the UI.
The prototype still has Save-button wiring marked as future work; these results
do not claim that the entire UI saving workflow is implemented.

## Requirement coverage

| Requirement | Test file | Verified behavior |
| --- | --- | --- |
| Successful data operation | `src/data/savedProjects.emulator.test.ts` | Save a bookmark, read it back, and verify timestamps in real local Firestore |
| Invalid input | Both saved-project test files | Empty IDs are rejected without writing; unit cases also cover `/` and `_` in IDs |
| Error handling | `src/data/savedProjects.test.ts` | Read, write, and delete failures propagate to the caller |
| Database user story | Both saved-project test files | Save, list by student, avoid duplicate bookmarks, and remove a bookmark |
| Database authorization | `src/data/savedProjects.emulator.test.ts` | Reject nonexistent projects and another student's read/delete attempts |
| Isolation | Emulator test | Removing the current student's bookmark preserves another student's fixture |
| Code quality | `eslint.config.js` | JavaScript/TypeScript recommended rules and React Hooks rules; zero warnings allowed |

Unit tests mock the persistence boundary. Emulator tests execute the actual
`src/data/savedProjects.ts` and `src/data/firestore.ts` against local Firestore
with the repository's actual `firestore.rules`. Only the Firebase app initializer
is substituted with an authenticated test context. This supplies test identity
without using the team's Google sign-in or cloud credentials.

## Run locally

Prerequisites: Node.js 22 or newer (a current Node 22 release), npm, and Java 21
or newer. The Firebase CLI is a project dependency. The first database run
needs internet access to download the emulator. No Firebase login, service-account
key, `.env.local`, or development seed command is required for these tests.

From the project root:

```bash
npm ci
npm test -- --reporter=verbose
npm run test:db
npm run lint
npm run build
```

`npm test` deliberately excludes `*.emulator.test.ts`; use `npm run test:db`
to execute the database tests. The integration command uses
`firebase.test.json`, port **8180**, and project **demo-research-connect-tests**.
It refuses direct execution without the expected local emulator address.
Fixtures are reset before each database test and removed at the end, exclusively
inside this dedicated demo project. No team development data is read or deleted.
Do not change the test project ID to the team's cloud project.

## Recorded results

Executed November 15, 2026 with Node.js v24.22.1 and Java 21:

| Check | Result | Evidence |
| --- | --- | --- |
| Unit and UI tests | 31 passed, 5 files | `unit-results.txt` |
| Firestore emulator integration | 6 passed, 1 file | `database-results.txt` |
| ESLint | Exit 0; zero errors and warnings | `lint-results.txt` |
| Type checking and production build | Exit 0 | `build-results.txt` |

**Total: 37 passing tests, with no skipped tests in these two runs.**
`execution-summary.json` records the command and exit code for each check.
The text files are actual captured terminal output. A warning about the host's
npm `http-proxy` environment setting, if present, is unrelated to ESLint results.

## Changes to review and commit

- Added `src/data/savedProjects.test.ts`: service unit tests, including failures.
- Replaced `src/data/savedProjects.emulator.test.ts`: isolated integration tests
  instead of modifying a shared seeded student's bookmarks.
- Added `firebase.test.json` and `vitest.database.config.ts`: independent test
  emulator and Vitest configuration.
- Added `eslint.config.js` and `lint`/`test:db` npm scripts.
- Updated `vite.config.ts` to separate unit/UI and emulator suites; replaced
  the triple-slash Vitest type reference with a regular import to pass lint.
- Included the database test config in TypeScript checks.
- Added test/lint development dependencies and updated `package-lock.json`.
  TypeScript is pinned to the compatible 6.0 patch series because the available
  `typescript-eslint` parser supports TypeScript below 6.1, while the uploaded
  project used 7.0.2. Runtime application dependencies are unchanged.
- Updated the README and included this report and execution evidence.

## Submission checklist

1. Copy the changed/new files into your Git checkout (or use the updated project
   archive), review the diff, and commit them on your team's working branch.
2. Include test files, configurations, both package files, and `docs/testing/`.
   Do not commit `node_modules`, `dist`, emulator debug logs, or environment files.
3. Submit the commit/repository link plus the evidence files in this directory.
   If screenshots are required by the instructor, run the commands above and
   screenshot their results in your own terminal.
4. Update your team's AI disclosure to accurately describe this assistance and
   your team's review. Suggested wording: “ChatGPT assisted with Vitest service
   tests, isolated Firestore emulator tests, ESLint setup, and test documentation.
   The team reviewed the changes and reran the checks.” Only say the team reran
   them after actually doing so.

These changes have been prepared in the supplied project copy; they have not
been pushed to GitHub or deployed to Firebase.
