import type { BaseModel } from "./BaseModel"

export type PositionType = "Paid" | "For credit" | "Volunteer"
export type ProjectStatus = "draft" | "open" | "closed" | "archived"
export type StudentLevel = "undergraduate" | "graduate" | "both"

export interface Project extends BaseModel {
  facultyId: string
  title: string
  department: string
  professor: string
  professorEmail?: string
  description: string
  requiredSkills: string[]
  preferredMajors: string[]
  helpfulCoursework: string[]
  experienceLevel?: string
  hours: string
  term: string
  startDate?: string
  workArrangement?: string
  type: PositionType
  status: ProjectStatus
  studentLevel: StudentLevel
  gpaMin?: number
  openPositions: number
  howToApply?: string
}
