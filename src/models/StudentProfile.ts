import type { BaseModel } from "./BaseModel"

export interface StudentProfile extends BaseModel {
  accountId: string
  fullName: string
  majors: string[]
  graduationYear?: number
  gpa?: number
  skills: string[]
  interests: string[]
  coursework: string[]
  availability: string[]
  biography?: string
  portfolioUrl?: string
  resumeDocumentId?: string
}
