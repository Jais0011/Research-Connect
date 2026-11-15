import {
  collection,
  deleteDoc,
  doc,
  type DocumentData,
  getDoc,
  getDocs,
  query,
  setDoc,
  Timestamp,
  where,
} from "firebase/firestore"
import { db } from "../firebase"
import type { BaseModel } from "../models"

export type CollectionName =
  | "accounts"
  | "studentProfiles"
  | "facultyProfiles"
  | "projects"
  | "savedProjects"
  | "applications"
  | "documents"

export async function saveRecord<T extends BaseModel>(
  collectionName: CollectionName,
  record: T,
): Promise<T> {
  const now = Timestamp.now()
  const reference = doc(db, collectionName, record.id)
  const savedRecord = {
    ...record,
    createdAt: record.createdAt ?? now,
    updatedAt: now,
  } as T
  const recordData: DocumentData = Object.fromEntries(
    Object.entries(savedRecord).filter(([, value]) => value !== undefined),
  )
  await setDoc(reference, recordData)
  return savedRecord
}

export async function loadRecord<T extends BaseModel>(
  collectionName: CollectionName,
  id: string,
): Promise<T | null> {
  const snapshot = await getDoc(doc(db, collectionName, id))
  if (!snapshot.exists()) {
    return null
  }
  return { ...snapshot.data(), id: snapshot.id } as T
}

export async function loadRecordsBy<T extends BaseModel>(
  collectionName: CollectionName,
  field: string,
  value: string,
): Promise<T[]> {
  const records = await getDocs(
    query(collection(db, collectionName), where(field, "==", value)),
  )
  return records.docs.map(
    (snapshot) => ({ ...snapshot.data(), id: snapshot.id }) as T,
  )
}

export async function removeRecord(
  collectionName: CollectionName,
  id: string,
): Promise<void> {
  await deleteDoc(doc(db, collectionName, id))
}
