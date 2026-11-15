import type { StudentProfile } from "../models"
import { assertValidGpa } from "../models/validation"
import { loadRecord, saveRecord } from "./firestore"

export function saveStudentProfile(
  profile: StudentProfile,
): Promise<StudentProfile> {
  assertValidGpa(profile.gpa)
  return saveRecord("studentProfiles", profile)
}

export function loadStudentProfile(
  accountId: string,
): Promise<StudentProfile | null> {
  return loadRecord("studentProfiles", accountId)
}
