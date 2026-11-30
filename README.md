# Research Connect

Research Connect is a website that helps UNC Charlotte students find undergraduate and graduate research opportunities. Students can browse research projects, see each project's requirements, and keep track of the projects they are interested in. Professors will be able to post projects and find qualified students.

ITSC 3155 Software Engineering team project.

- Figma prototype: https://www.figma.com/make/JWEb1s8gozex4v7eerOTyw/Prototype-for-Research-Platform
- GitHub Project (backlog and Sprint 1): add link here

## Tech stack

- React 19 and TypeScript
- Vite (dev server and build)
- Firebase Authentication and Cloud Firestore
- Vitest and React Testing Library (tests)

## Database

We chose Firebase Firestore because this is a React/Vite app without a backend
server: Firestore can be accessed directly from the browser, integrates with
Firebase Authentication, and its document model fits our student/faculty
profiles, projects, and applications. Each teammate can use the free local
Firebase Emulator Suite, while the shared development database can use
Firebase's free Spark plan.

### Local development setup

1. Install Node.js 22 or newer, then install the Firebase CLI:

   ```bash
   npm install
   npm install --global firebase-tools
   ```

2. Create `.env.local` in the repository root with the Firebase web app
   configuration. The file is ignored by Git. Set `VITE_USE_EMULATORS=true` so
   local app and seed-script traffic stays on the emulators:

   ```env
   VITE_FIREBASE_API_KEY=your-api-key
   VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=research-connect-522e6
   VITE_FIREBASE_STORAGE_BUCKET=your-project.firebasestorage.app
   VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
   VITE_FIREBASE_APP_ID=your-app-id
   VITE_FIREBASE_MEASUREMENT_ID=your-measurement-id
   VITE_USE_EMULATORS=true
   ```

   Use the team's Firebase web app settings for the first seven values. The
   project ID must match the configured development project.

3. In a terminal, start Auth and Firestore emulators:

   ```bash
   npm run emulators
   ```

   Firestore runs on port 8080 and Auth on port 9099. Keep this terminal open.

4. In a second terminal, load development accounts, profiles, six projects,
   saved projects, and sample applications:

   ```bash
   npm run seed
   ```

   The seed script refuses to run unless emulators are enabled. Its
   `@research-connect.test` email accounts and password
   `ResearchConnectEmulatorOnly2026!` are local emulator fixtures only; they
   are not production credentials.

5. In a third terminal, start the Vite app:

   ```bash
   npm run dev
   ```

   `src/firebase.ts` connects to the local emulators only when
   `VITE_USE_EMULATORS=true`. Set it to `false` (or remove it) to use the
   configured cloud project.

6. With the emulators running and data seeded, run `npm test`. The saved-project
   integration test signs in to the Auth emulator, writes through
   `src/data/savedProjects.ts`, and reads the saved record back from Firestore.
   Stop the emulator process with Ctrl+C when finished.

   
### Credential and Secret Protection

To prevent sensitive information from being accidentally committed or pushed to GitHub, the project uses a `.gitignore` file.

The following files and information are excluded from version control:

- `.env` and other local environment configuration files
- Firebase service account credentials
- Private keys (`.pem` and `.key`)
- Local database files (`.db`, `.sqlite`, `.sqlite3`)
- Dependencies and build output

The `.env.example` file is committed to GitHub and contains placeholder values to help team members configure their local environments.

Each developer must create their own `.env.local` file using the configuration template. Actual environment files must never be committed or pushed to GitHub.

Firebase Web App configuration values are intended for client-side use and are not equivalent to private administrator credentials. Firebase service account keys and other privileged credentials must remain confidential.

Firestore access is protected through Firebase Authentication and the security rules maintained in `firestore.rules`.


The shared Firestore rules and indexes can be deployed to the configured
development project with:

```bash
firebase deploy --only firestore:rules,firestore:indexes --project research-connect-522e6
```

Google sign-in must also be enabled in Firebase Authentication for cloud
development. New accounts default to student; faculty roles are assigned by an
administrator. Documents currently store only a file name and link; file
uploads are not configured.

## Installing dependencies

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
git clone https://github.com/Jais0011/Research-Connect.git
cd Research-Connect
npm install
```

## Running the app locally

```bash
npm run dev
```

Then open the link it prints, usually http://localhost:5173.

Other commands:

| Command | What it does |
|---|---|
| `npm run emulators` | Starts the local Firebase Auth and Firestore emulators |
| `npm run seed` | Loads sample accounts and application data into the emulators |
| `npm test` | Runs all tests once |
| `npm run test:watch` | Re-runs tests every time you save a file |
| `npm run build` | Checks types and builds the app into `dist/` |

## Project structure

```
src/
  App.tsx              Switches between pages
  firebase.ts          Firebase app, Auth, and Firestore initialization
  types.ts             Shared project and page-view types
  models/              Firestore models and GPA validation
  data/projects.ts     Sample research projects for the prototype
  data/*.ts            Firestore save and load functions
  components/          Shell (header and nav), ProjectCard, ProjectDetail, Mark
  pages/               Discover, Applications, Profile
  index.css            Styles adapted from the Figma prototype
firestore.rules        Client access controls
firestore.indexes.json Firestore query indexes
```

Comments in the code mark where each Sprint 1 issue plugs in (for example `Issue #1`).

## Implemented feature

<!-- Fill this in when the Sprint 1 feature is merged. -->

**Issue #1: Save projects for later**

Describe what the feature does, which files it changed, and how it matches the Figma design.

## Testing the feature

<!-- Fill this in when the Sprint 1 feature is merged. -->

Automated tests: `npm test`

Manual testing against the acceptance criteria:

| Acceptance criteria | How we tested it | Result |
|---|---|---|
| Each project card and the details panel have a Save button | | |
| After saving, the button changes to "Saved" | | |
| Clicking it again removes the project from saved | | |
| Saved projects show in the Saved tab on My applications | | |
| The "Saved projects" count on the Discover page updates | | |
| Saved projects are still there after refreshing the page | | |

## AI usage disclosure

- **Figma Make** generated the first version of our interactive prototype from our design sprint work. Our team reviewed and refined it.
- **Claude** helped turn our user stories into GitHub Issues and created the starter app in the first commit: the project setup, the page layout and styles adapted from the prototype, sample project data, and the starter tests. Our team reviewed this code, ran it, and confirmed the tests pass.
- **GitHub Copilot** with the **Figma MCP Server**: describe how you used them to plan and build the Sprint 1 feature, and what you changed or fixed in the code they suggested.
- **Sprint 2:** GitHub Copilot in Agent Mode, with the Figma MCP Server, analyzed the prototype and generated the Firestore models, data functions, security rules, UML diagrams, emulator setup and seed data. The team corrected the AI's suggestions (see docs/design-decisions.md), fixed a PlantUML syntax error, and verified the build and all 27 tests.

## Team

| Name | GitHub | Sprint 1 work |
|---|---|---|
| Jason Banda-Cabrera | @Jais0011 | |
| | @omayorga33 | |
| Casanova Chiah | @Idonko5 | |
