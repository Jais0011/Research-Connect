import type { Project as ProjectModel } from "../models"
import type { ProjectView } from "../types"
import { assertValidGpa } from "../models/validation"
import { loadRecord, loadRecordsBy, saveRecord } from "./firestore"

export function assertValidProject(project: ProjectModel | ProjectView): void {
  if (!project.title || !String(project.title).trim()) {
    throw new Error("Project title is required.")
  }
  if (!project.department || !String(project.department).trim()) {
    throw new Error("Department is required.")
  }
  if (!project.description || !String(project.description).trim()) {
    throw new Error("Project description is required.")
  }
  if (!project.hours || !String(project.hours).trim()) {
    throw new Error("Hours are required.")
  }
  if (!project.term || !String(project.term).trim()) {
    throw new Error("Term is required.")
  }
  if (!Number.isInteger(project.openPositions) || project.openPositions < 0) {
    throw new Error("Open positions must be a whole number greater than or equal to 0.")
  }
  if (!project.status || !["draft", "open", "closed", "archived"].includes(project.status)) {
    throw new Error("Project status is invalid.")
  }
  assertValidGpa(project.gpaMin, "Minimum GPA")
}

export async function saveProject(
  project: ProjectModel | ProjectView,
): Promise<ProjectModel> {
  assertValidProject(project)
  if ("tone" in project) {
    const { tone, ...projectRecord } = project
    void tone
    return saveRecord("projects", projectRecord)
  }
  return saveRecord("projects", project)
}

export function loadProject(
  projectId: string,
): Promise<ProjectModel | null> {
  return loadRecord("projects", projectId)
}

export function loadOpenProjects(): Promise<ProjectModel[]> {
  return loadRecordsBy("projects", "status", "open")
}

export function loadProjectsByFaculty(
  facultyId: string,
): Promise<ProjectModel[]> {
  return loadRecordsBy("projects", "facultyId", facultyId)
}
