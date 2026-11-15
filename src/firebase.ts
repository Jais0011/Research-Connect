import { getApp, getApps, initializeApp } from "firebase/app"
import {
  connectAuthEmulator,
  getAuth,
  GoogleAuthProvider,
} from "firebase/auth"
import {
  connectFirestoreEmulator,
  getFirestore,
} from "firebase/firestore"

const runtimeEnvironment = globalThis as typeof globalThis & {
  __FIREBASE_ENV__?: Record<string, string | undefined>
}
const env = import.meta.env ?? runtimeEnvironment.__FIREBASE_ENV__ ?? {}

function requiredFirebaseEnv(value: string | undefined, name: string): string {
  if (!value) {
    throw new Error(`Missing Firebase configuration: ${name}`)
  }
  return value
}

const firebaseConfig = {
  apiKey: requiredFirebaseEnv(
    env.VITE_FIREBASE_API_KEY,
    "VITE_FIREBASE_API_KEY",
  ),
  authDomain: requiredFirebaseEnv(
    env.VITE_FIREBASE_AUTH_DOMAIN,
    "VITE_FIREBASE_AUTH_DOMAIN",
  ),
  projectId: requiredFirebaseEnv(
    env.VITE_FIREBASE_PROJECT_ID,
    "VITE_FIREBASE_PROJECT_ID",
  ),
  storageBucket: requiredFirebaseEnv(
    env.VITE_FIREBASE_STORAGE_BUCKET,
    "VITE_FIREBASE_STORAGE_BUCKET",
  ),
  messagingSenderId: requiredFirebaseEnv(
    env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    "VITE_FIREBASE_MESSAGING_SENDER_ID",
  ),
  appId: requiredFirebaseEnv(
    env.VITE_FIREBASE_APP_ID,
    "VITE_FIREBASE_APP_ID",
  ),
  measurementId: requiredFirebaseEnv(
    env.VITE_FIREBASE_MEASUREMENT_ID,
    "VITE_FIREBASE_MEASUREMENT_ID",
  ),
}

export const firebaseApp =
  getApps().length === 0 ? initializeApp(firebaseConfig) : getApp()
export const db = getFirestore(firebaseApp)
export const auth = getAuth(firebaseApp)
export const googleProvider = new GoogleAuthProvider()

if (env.VITE_USE_EMULATORS === "true") {
  connectAuthEmulator(auth, "http://127.0.0.1:9099", {
    disableWarnings: true,
  })
  connectFirestoreEmulator(db, "127.0.0.1", 8080)
}
