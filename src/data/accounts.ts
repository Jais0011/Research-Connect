import { signInWithPopup } from "firebase/auth"
import { Timestamp } from "firebase/firestore"
import { auth, googleProvider } from "../firebase"
import type { Account } from "../models"
import { loadRecord, saveRecord } from "./firestore"

export function saveAccount(account: Account): Promise<Account> {
  return saveRecord("accounts", account)
}

export function loadAccount(accountId: string): Promise<Account | null> {
  return loadRecord("accounts", accountId)
}

export async function signInWithGoogle(): Promise<Account> {
  const credential = await signInWithPopup(auth, googleProvider)
  const user = credential.user
  const existingAccount = await loadAccount(user.uid)
  if (existingAccount) {
    return existingAccount
  }

  const now = Timestamp.now()
  if (!user.email) {
    throw new Error("Google sign-in did not provide an email address.")
  }

  const account: Account = {
    id: user.uid,
    email: user.email,
    displayName: user.displayName ?? "",
    ...(user.photoURL ? { photoUrl: user.photoURL } : {}),
    role: "student",
    authProvider: "google",
    createdAt: now,
    updatedAt: now,
  }
  return saveAccount(account)
}
