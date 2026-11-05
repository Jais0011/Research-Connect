// Shared data types for Research Connect.

export type PositionType = "Paid" | "For credit" | "Volunteer"
export type ProjectStatus = "open" | "closed"
export type StudentLevel = "undergraduate" | "graduate" | "both"
export type Tone = "emerald" | "gold" | "blue"

export interface Project {
  id: number
  title: string
  department: string
  professor: string
  professorEmail?: string
  description: string
  tags: string[]
  hours: string
  term: string
  type: PositionType
  status: ProjectStatus
  studentLevel: StudentLevel
  /** Minimum GPA, or undefined when the project has no GPA requirement. */
  gpaMin?: number
  openPositions?: number
  howToApply?: string
  tone: Tone
}

export type StudentView = "discover" | "applications" | "profile"
