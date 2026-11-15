import type { BaseModel } from "./BaseModel"
import type { Timestamp } from "firebase/firestore"

export type ApplicationStatus =
  | "draft"
  | "in_progress"
  | "submitted"
  | "reviewing"
  | "selected"
  | "rejected"
  | "withdrawn"

export type ApplicationStep = "profile" | "statement" | "documents" | "review"

export interface Application extends BaseModel {
  studentId: string
  projectId: string
  status: ApplicationStatus
  currentStep: ApplicationStep
  completedSteps: ApplicationStep[]
  statement?: string
  documentIds: string[]
  accuracyConfirmed: boolean
  submittedAt?: Timestamp
}
