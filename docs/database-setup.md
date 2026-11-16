Research Connect — Team Database Setup

Part 3: Configure the Database for Team Collaboration

3.1 Team Development Database

Our team uses Firebase Cloud Firestore as the database for Research Connect, along with Firebase Authentication for user accounts.

Firebase Project ID: research-connect-522e6

We use the Firebase Emulator Suite for local development and testing. This allows each team member to test database operations without affecting the shared cloud development database.

The project uses the following local services:

Service

Port

Firestore Emulator

8080

Authentication Emulator

9099

Emulator UI

4000

Vite Development Server

5173

Each team member must configure their own development environment using the same project files and database setup instructions.

3.2 Secure Database Configuration

The repository includes an .env.example file containing placeholder Firebase configuration values.

Each team member creates a local .env.local file using:

cp .env.example .env.local

For local development, the configuration must include:

VITE_FIREBASE_PROJECT_ID=research-connect-522e6
VITE_USE_EMULATORS=true

The remaining Firebase web configuration values should be obtained from the team's authorized Firebase project settings.

Local environment files must not be committed to GitHub. The project's .gitignore should exclude .env.local and other sensitive configuration files.

Firebase administrator credentials, service-account keys, and private keys must never be included in the repository.

3.3 Local Database Setup

The following steps were used to configure and test the development database.

1. Install project dependencies

npm install

2. Install Firebase CLI

npm install --global firebase-tools

3. Start Firebase emulators

npm run emulators

4. Load sample development data

In a separate terminal:

npm run seed

The seed operation successfully created:

2 faculty profiles

3 student profiles

6 research projects

4 saved projects

3 applications

5. Start the application

npm run dev

The Research Connect website successfully started at http://localhost:5173/.

6. Run automated database tests

With the Firebase emulators running:

npm test

Test results:

5 test files passed.

19 tests passed.

0 tests failed.

The Firestore integration test successfully wrote a saved project and retrieved it from the database.

Team Database Verification

Team Member

Connection Test

Result

Juan

Started Firebase emulators, seeded sample data, verified Firestore collections, and ran automated database tests

Passed

Other team members

Local setup and connectivity verification

Pending

Each remaining team member must verify that they can start the application, connect to the agreed-upon database environment, and successfully perform database operations.

For the shared cloud database, the team must also confirm authorized access and demonstrate that records created by one member can be retrieved by another member.

Current Status

Local Firebase setup and database read/write testing have been completed successfully on Juan's development environment.

Team-wide connectivity and shared cloud database verification are still pending. These results will be updated after the remaining team members complete their tests.