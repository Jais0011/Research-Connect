import type { FacultyProfile } from "../models"
import { loadRecord, saveRecord } from "./firestore"

export function saveFacultyProfile(
  profile: FacultyProfile,
): Promise<FacultyProfile> {
  return saveRecord("facultyProfiles", profile)
}

export function loadFacultyProfile(
  accountId: string,
): Promise<FacultyProfile | null> {
  return loadRecord("facultyProfiles", accountId)
}
