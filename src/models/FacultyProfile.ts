import type { BaseModel } from "./BaseModel"

export type MentoredStudentLevel = "undergraduate" | "graduate"

export interface FacultyProfile extends BaseModel {
  accountId: string
  fullName: string
  title: string
  department: string
  office?: string
  preferredContact: string
  interests: string[]
  biography?: string
  mentoringPreferences: string[]
  studentLevels: MentoredStudentLevel[]
  typicalHoursPerWeek?: string
  acceptingStudents: boolean
}
