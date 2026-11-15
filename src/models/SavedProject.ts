import type { BaseModel } from "./BaseModel"

export interface SavedProject extends BaseModel {
  studentId: string
  projectId: string
}

export function savedProjectId(studentId: string, projectId: string): string {
  if (
    !studentId ||
    !projectId ||
    studentId.includes("_") ||
    projectId.includes("_") ||
    studentId.includes("/") ||
    projectId.includes("/")
  ) {
    throw new Error(
      "Saved project IDs must be non-empty and cannot contain '_' or '/'.",
    )
  }
  return `${studentId}_${projectId}`
}
