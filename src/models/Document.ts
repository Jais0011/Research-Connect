import type { BaseModel } from "./BaseModel"

export type DocumentKind = "resume" | "transcript"

export interface Document extends BaseModel {
  ownerId: string
  fileName: string
  link: string
  kind: DocumentKind
  applicationId?: string
}
