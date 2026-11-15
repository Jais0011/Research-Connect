import type { Application } from "../models"
import { loadRecord, loadRecordsBy, saveRecord } from "./firestore"

export function saveApplication(application: Application): Promise<Application> {
  return saveRecord("applications", application)
}

export function loadApplication(
  applicationId: string,
): Promise<Application | null> {
  return loadRecord("applications", applicationId)
}

export function loadApplicationsByStudent(
  studentId: string,
): Promise<Application[]> {
  return loadRecordsBy("applications", "studentId", studentId)
}

export function loadApplicationsByProject(
  projectId: string,
): Promise<Application[]> {
  return loadRecordsBy("applications", "projectId", projectId)
}
