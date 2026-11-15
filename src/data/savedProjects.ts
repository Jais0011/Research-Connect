import type { SavedProject } from "../models"
import { savedProjectId } from "../models"
import { loadRecordsBy, removeRecord, saveRecord } from "./firestore"

export async function saveSavedProject(
  studentId: string,
  projectId: string,
): Promise<SavedProject> {
  const id = savedProjectId(studentId, projectId)
  const existing = (await loadSavedProjects(studentId)).find(
    (record) => record.id === id,
  )
  if (existing) {
    return existing
  }

  return saveRecord("savedProjects", {
    id,
    studentId,
    projectId,
  })
}

export function loadSavedProjects(
  studentId: string,
): Promise<SavedProject[]> {
  return loadRecordsBy("savedProjects", "studentId", studentId)
}

export function removeSavedProject(
  studentId: string,
  projectId: string,
): Promise<void> {
  return removeRecord("savedProjects", savedProjectId(studentId, projectId))
}
