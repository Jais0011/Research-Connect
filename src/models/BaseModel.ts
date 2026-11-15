import type { Timestamp } from "firebase/firestore"

export interface BaseModel {
  id: string
  createdAt?: Timestamp
  updatedAt?: Timestamp
}
