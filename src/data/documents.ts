import type { Document as ResearchDocument } from "../models"
import { loadRecord, loadRecordsBy, saveRecord } from "./firestore"

export function saveDocument(
  document: ResearchDocument,
): Promise<ResearchDocument> {
  return saveRecord("documents", document)
}

export function loadDocument(
  documentId: string,
): Promise<ResearchDocument | null> {
  return loadRecord("documents", documentId)
}

export function loadDocumentsByOwner(
  ownerId: string,
): Promise<ResearchDocument[]> {
  return loadRecordsBy("documents", "ownerId", ownerId)
}
