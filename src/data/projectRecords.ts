import type { Project as ProjectModel } from "../models"
import type { ProjectView } from "../types"
import { assertValidGpa } from "../models/validation"
import { loadRecord, loadRecordsBy, saveRecord } from "./firestore"

export function saveProject(
  project: ProjectModel | ProjectView,
): Promise<ProjectModel> {
  assertValidGpa(project.gpaMin, "Minimum GPA")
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
