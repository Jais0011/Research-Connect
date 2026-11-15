import { getApps, initializeApp } from "firebase-admin/app"
import { getAuth as getAdminAuth } from "firebase-admin/auth"
import { getFirestore as getAdminFirestore } from "firebase-admin/firestore"
import { facultyAccounts, seedPassword, studentAccounts } from "./seedData"
import type {
  Account,
  Application,
  ApplicationStep,
  FacultyProfile,
  Project,
  StudentProfile,
} from "../src/models"

if (process.env.VITE_USE_EMULATORS !== "true") {
  throw new Error(
    "Refusing to seed non-emulator Firebase. Set VITE_USE_EMULATORS=true in .env.local.",
  )
}

process.env.FIREBASE_AUTH_EMULATOR_HOST = "127.0.0.1:9099"
process.env.FIRESTORE_EMULATOR_HOST = "127.0.0.1:8080"

const firebaseEnvironment = globalThis as typeof globalThis & {
  __FIREBASE_ENV__?: Record<string, string | undefined>
}
firebaseEnvironment.__FIREBASE_ENV__ = process.env

const projectId = process.env.VITE_FIREBASE_PROJECT_ID
if (!projectId) {
  throw new Error("Missing VITE_FIREBASE_PROJECT_ID in .env.local.")
}

const adminApp =
  getApps()[0] ??
  initializeApp({
    projectId,
  })
const adminAuth = getAdminAuth(adminApp)
const adminDb = getAdminFirestore(adminApp)

async function ensureAuthUser(email: string, displayName: string) {
  try {
    const user = await adminAuth.getUserByEmail(email)
    return adminAuth.updateUser(user.uid, {
      displayName,
      password: seedPassword,
      emailVerified: true,
    })
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "auth/user-not-found"
    ) {
      return adminAuth.createUser({
        email,
        displayName,
        password: seedPassword,
        emailVerified: true,
      })
    }
    throw error
  }
}

async function main() {
  const { Timestamp } = await import("firebase/firestore")
  const { signInWithEmailAndPassword, signOut } = await import("firebase/auth")
  const { auth } = await import("../src/firebase")
  const { saveAccount } = await import("../src/data/accounts")
  const { saveApplication } = await import("../src/data/applications")
  const { saveFacultyProfile } = await import("../src/data/facultyProfiles")
  const { saveProject } = await import("../src/data/projectRecords")
  const { saveSavedProject } = await import("../src/data/savedProjects")
  const { saveStudentProfile } = await import("../src/data/studentProfiles")
  const { projects } = await import("../src/data/projects")

  const faculty = await Promise.all(
    facultyAccounts.map(async (seed) => ({
      seed,
      user: await ensureAuthUser(seed.email, seed.displayName),
    })),
  )
  const students = await Promise.all(
    studentAccounts.map(async (seed) => ({
      seed,
      user: await ensureAuthUser(seed.email, seed.displayName),
    })),
  )

  for (const { seed, user } of [...faculty, ...students]) {
    const account: Account = {
      id: user.uid,
      email: seed.email,
      displayName: seed.displayName,
      role: faculty.some(({ user: facultyUser }) => facultyUser.uid === user.uid)
        ? "faculty"
        : "student",
      authProvider: "google",
    }
    await adminDb.collection("accounts").doc(user.uid).set(account)
  }

  const signIn = async (email: string) => {
    await signOut(auth)
    await signInWithEmailAndPassword(auth, email, seedPassword)
  }

  for (const { seed, user } of faculty) {
    await signIn(seed.email)
    const account: Account = {
      id: user.uid,
      email: seed.email,
      displayName: seed.displayName,
      role: "faculty",
      authProvider: "google",
    }
    await saveAccount(account)

    const profile: FacultyProfile = {
      id: user.uid,
      accountId: user.uid,
      fullName: seed.displayName,
      title: seed.title,
      department: seed.department,
      office: seed.office,
      preferredContact: seed.email,
      interests: [...seed.interests],
      mentoringPreferences: [...seed.mentoringPreferences],
      studentLevels: [...seed.studentLevels],
      acceptingStudents: true,
    }
    await saveFacultyProfile(profile)
  }

  for (const { seed, user } of students) {
    await signIn(seed.email)
    const account: Account = {
      id: user.uid,
      email: seed.email,
      displayName: seed.displayName,
      role: "student",
      authProvider: "google",
    }
    await saveAccount(account)

    const profile: StudentProfile = {
      id: user.uid,
      accountId: user.uid,
      fullName: seed.displayName,
      majors: [...seed.majors],
      graduationYear: seed.graduationYear,
      gpa: seed.gpa,
      skills: [...seed.skills],
      interests: [...seed.interests],
      coursework: [...seed.coursework],
      availability: ["Fall 2026"],
    }
    await saveStudentProfile(profile)
  }

  const facultyForProject = (index: number) => faculty[index % faculty.length]
  const projectSamples = [
    ...projects,
    {
      ...projects[4],
      id: "project-6",
      title: "Responsible AI Evaluation",
      department: "Computer Science",
      professor: "Dr. Alex Rivera",
      description:
        "Develop a framework for identifying bias in generative AI systems.",
      requiredSkills: ["Python", "Responsible AI", "Data Analysis"],
      preferredMajors: ["Computer Science", "Data Science"],
      helpfulCoursework: ["ITSC 3155"],
      status: "draft" as const,
    },
  ]

  for (const [index, sample] of projectSamples.entries()) {
    const owner = facultyForProject(index)
    await signIn(owner.seed.email)
    const { tone: _tone, ...projectData } = sample
    void _tone
    const project: Project = {
      ...projectData,
      facultyId: owner.user.uid,
    }
    await saveProject(project)
  }

  const studentUser = (index: number) => students[index].user
  const ownedProject = (projectId: string) =>
    projectSamples.find((project) => project.id === projectId)

  const savedPairs = [
    [0, "project-1"],
    [0, "project-2"],
    [1, "project-3"],
    [2, "project-6"],
  ] as const
  for (const [studentIndex, projectId] of savedPairs) {
    await signIn(students[studentIndex].seed.email)
    await saveSavedProject(studentUser(studentIndex).uid, projectId)
  }

  const makeApplication = (
    id: string,
    studentIndex: number,
    projectId: string,
  ): Application => ({
    id,
    studentId: studentUser(studentIndex).uid,
    projectId,
    status: "draft",
    currentStep: "profile" satisfies ApplicationStep,
    completedSteps: [],
    statement: "I am excited to contribute to this research project.",
    documentIds: [],
    accuracyConfirmed: false,
  })

  const inProgressApplication = makeApplication(
    "application-in-progress",
    0,
    "project-1",
  )
  await signIn(students[0].seed.email)
  await saveApplication({
    ...inProgressApplication,
    status: "in_progress",
    currentStep: "statement",
    completedSteps: ["profile"],
  })

  const submittedApplication = makeApplication(
    "application-submitted",
    1,
    "project-2",
  )
  await signIn(students[1].seed.email)
  const submittedDraft = await saveApplication(submittedApplication)
  await saveApplication({
    ...submittedDraft,
    status: "submitted",
    accuracyConfirmed: true,
    submittedAt: Timestamp.now(),
  })

  const reviewingApplication = makeApplication(
    "application-reviewing",
    2,
    "project-3",
  )
  await signIn(students[2].seed.email)
  const reviewDraft = await saveApplication(reviewingApplication)
  const submittedForReview = await saveApplication({
    ...reviewDraft,
    status: "submitted",
    accuracyConfirmed: true,
    submittedAt: Timestamp.now(),
  })

  if (!ownedProject("project-3")) {
    throw new Error("The project-3 seed fixture is missing.")
  }
  const projectOwner = facultyForProject(2)
  await signIn(projectOwner.seed.email)
  await saveApplication({
    ...submittedForReview,
    status: "reviewing",
  })

  await signOut(auth)
  console.log(
    `Seeded ${faculty.length} faculty, ${students.length} students, ${projectSamples.length} projects, ${savedPairs.length} saved projects, and 3 applications into the Firebase emulators.`,
  )
}

main().catch((error: unknown) => {
  console.error("Firebase emulator seed failed:", error)
  process.exitCode = 1
})
