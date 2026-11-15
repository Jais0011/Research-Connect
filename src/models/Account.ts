import type { BaseModel } from "./BaseModel"

export type AccountRole = "student" | "faculty"

export interface Account extends BaseModel {
  email: string
  displayName: string
  photoUrl?: string
  role: AccountRole
  authProvider: "google"
}
