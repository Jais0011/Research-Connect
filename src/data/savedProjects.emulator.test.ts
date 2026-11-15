import { signInWithEmailAndPassword, signOut } from "firebase/auth"
import { loadProject } from "./projectRecords"
import {
  loadSavedProjects,
  removeSavedProject,
  saveSavedProject,
} from "./savedProjects"
import { auth } from "../firebase"
import { seedPassword, studentAccounts } from "../../scripts/seedData"

const emulatorsEnabled = import.meta.env.VITE_USE_EMULATORS === "true"

describe.skipIf(!emulatorsEnabled)("saved projects Firestore emulator", () => {
  it("writes a saved project and reads it back", async () => {
    const student = studentAccounts[0]
    await signInWithEmailAndPassword(auth, student.email, seedPassword)

    try {
      const currentUser = auth.currentUser
      expect(currentUser).not.toBeNull()
      if (!currentUser) {
        throw new Error("Emulator sign-in did not provide a current user.")
      }

      const project = await loadProject("project-5")
      expect(project).not.toBeNull()
      if (!project) {
        throw new Error("Seed project-5 before running the emulator test.")
      }

      const existing = (await loadSavedProjects(currentUser.uid)).find(
        (saved) => saved.projectId === project.id,
      )
      if (existing) {
        await removeSavedProject(currentUser.uid, project.id)
      }

      const saved = await saveSavedProject(currentUser.uid, project.id)
      const loaded = await loadSavedProjects(currentUser.uid)

      expect(loaded).toContainEqual(
        expect.objectContaining({
          id: saved.id,
          studentId: currentUser.uid,
          projectId: project.id,
        }),
      )
    } finally {
      const currentUser = auth.currentUser
      if (currentUser) {
        const savedProjects = await loadSavedProjects(currentUser.uid)
        if (savedProjects.some((saved) => saved.projectId === "project-5")) {
          await removeSavedProject(currentUser.uid, "project-5")
        }
      }
      await signOut(auth)
    }
  }, 20_000)
})
