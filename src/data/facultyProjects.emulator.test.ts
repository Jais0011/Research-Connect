import { signInWithEmailAndPassword, signOut } from "firebase/auth"
import { auth } from "../firebase"
import { loadOpenProjects, loadProject, loadProjectsByFaculty, saveProject } from "./projectRecords"

const emulatorPassword = "ResearchConnectEmulatorOnly2026!"
const facultyEmail = "maya.chen@research-connect.test"
const studentEmail = "omar.mayorga@research-connect.test"

describe.skipIf(import.meta.env.VITE_USE_EMULATORS !== "true")("faculty project management", () => {
  it("loads, edits, archives, restores, and persists faculty-owned projects", async () => {
    await signInWithEmailAndPassword(auth, facultyEmail, emulatorPassword)

    const originalProject = await loadProject("project-1")
    expect(originalProject).not.toBeNull()
    if (!originalProject) {
      throw new Error("Seeded project-1 was not found.")
    }

    const updatedTitle = "Machine Learning for Healthcare — Updated"
    const editedProject = await saveProject({
      ...originalProject,
      title: updatedTitle,
      description: "Updated faculty description for the project.",
    })

    expect(editedProject.title).toBe(updatedTitle)
    const refreshed = await loadProject("project-1")
    expect(refreshed?.title).toBe(updatedTitle)

    const archived = await saveProject({
      ...editedProject,
      status: "archived",
      openPositions: 0,
    })
    expect(archived.status).toBe("archived")
    expect((await loadOpenProjects()).some((project) => project.id === "project-1")).toBe(false)

    await signOut(auth)
    await signInWithEmailAndPassword(auth, facultyEmail, emulatorPassword)
    const persistAfterRefresh = await loadProject("project-1")
    expect(persistAfterRefresh?.status).toBe("archived")

    const restored = await saveProject({
      ...persistAfterRefresh!,
      status: "open",
      openPositions: 2,
    })
    expect(restored.status).toBe("open")
    expect((await loadOpenProjects()).some((project) => project.id === "project-1")).toBe(true)

    await signOut(auth)
  }, 30_000)

  it("rejects invalid updates and unauthorized ownership changes", async () => {
    await signInWithEmailAndPassword(auth, facultyEmail, emulatorPassword)

    const facultyProject = await loadProject("project-2")
    expect(facultyProject).not.toBeNull()
    if (!facultyProject) {
      throw new Error("Seeded project-2 was not found.")
    }

    await expect(
      saveProject({
        ...facultyProject,
        openPositions: -1,
      }),
    ).rejects.toThrow()

    await signOut(auth)
    await signInWithEmailAndPassword(auth, studentEmail, emulatorPassword)

    const otherFacultyProject = await loadProject("project-3")
    expect(otherFacultyProject).not.toBeNull()
    if (!otherFacultyProject) {
      throw new Error("Seeded project-3 was not found.")
    }

    await expect(
      saveProject({
        ...otherFacultyProject,
        title: "Student tampering",
      }),
    ).rejects.toThrow()

    await signOut(auth)
  }, 30_000)

  it("only returns projects owned by the signed-in faculty account", async () => {
    await signInWithEmailAndPassword(auth, facultyEmail, emulatorPassword)
    const ownProjects = await loadProjectsByFaculty(auth.currentUser!.uid)
    expect(ownProjects.length).toBeGreaterThan(0)
    expect(ownProjects.every((project) => project.facultyId === auth.currentUser!.uid)).toBe(true)
    await signOut(auth)
  }, 20_000)
})
