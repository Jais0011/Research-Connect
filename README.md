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

## Firebase setup

Create a Firebase project, enable Google as a sign-in provider, and create a
Cloud Firestore database. Add the web app configuration to the ignored
`.env.local` file in the repository root:

```env
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
VITE_FIREBASE_APP_ID=your-app-id
VITE_FIREBASE_MEASUREMENT_ID=your-measurement-id
```

`src/firebase.ts` initializes Firebase and exports the Auth and Firestore
instances. `signInWithGoogle` creates a student account record for a new Google
user. Faculty accounts must be provisioned with the `faculty` role by a trusted
administrator; client-side rules do not allow users to grant themselves that
role.

Typed models are in `src/models`, and save/load operations are in `src/data`.
Documents currently store only a file name and link. No upload or Cloud Storage
integration is included. `firebase.json` connects the Firestore security rules
and index configuration; deploy them with the Firebase CLI after selecting the
project:

```bash
firebase deploy --only firestore:rules,firestore:indexes
```

The current data functions use single-field queries, so no composite indexes
are required.

## Installing dependencies

You need [Node.js](https://nodejs.org) 20 or newer.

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

<!-- Update this as the project goes on. Say what each tool did and what the team changed or checked. -->

- **Figma Make** generated the first version of our interactive prototype from our design sprint work. Our team reviewed and refined it.
- **Claude** helped turn our user stories into GitHub Issues and created the starter app in the first commit: the project setup, the page layout and styles adapted from the prototype, sample project data, and the starter tests. Our team reviewed this code, ran it, and confirmed the tests pass.
- **GitHub Copilot** with the **Figma MCP Server**: describe how you used them to plan and build the Sprint 1 feature, and what you changed or fixed in the code they suggested.

## Team

| Name | GitHub | Sprint 1 work |
|---|---|---|
| Jason Banda-Cabrera | @Jais0011 | |
| | @omayorga33 | |
| | @Idonko5 | |
