import { getApp, getApps, initializeApp } from "firebase/app"
import { getAuth, GoogleAuthProvider } from "firebase/auth"
import { getFirestore } from "firebase/firestore"

function requiredFirebaseEnv(value: string | undefined, name: string): string {
  if (!value) {
    throw new Error(`Missing Firebase configuration: ${name}`)
  }
  return value
}

const firebaseConfig = {
  apiKey: requiredFirebaseEnv(
    import.meta.env.VITE_FIREBASE_API_KEY,
    "VITE_FIREBASE_API_KEY",
  ),
  authDomain: requiredFirebaseEnv(
    import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    "VITE_FIREBASE_AUTH_DOMAIN",
  ),
  projectId: requiredFirebaseEnv(
    import.meta.env.VITE_FIREBASE_PROJECT_ID,
    "VITE_FIREBASE_PROJECT_ID",
  ),
  storageBucket: requiredFirebaseEnv(
    import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    "VITE_FIREBASE_STORAGE_BUCKET",
  ),
  messagingSenderId: requiredFirebaseEnv(
    import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    "VITE_FIREBASE_MESSAGING_SENDER_ID",
  ),
  appId: requiredFirebaseEnv(
    import.meta.env.VITE_FIREBASE_APP_ID,
    "VITE_FIREBASE_APP_ID",
  ),
  measurementId: requiredFirebaseEnv(
    import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
    "VITE_FIREBASE_MEASUREMENT_ID",
  ),
}

export const firebaseApp =
  getApps().length === 0 ? initializeApp(firebaseConfig) : getApp()
export const db = getFirestore(firebaseApp)
export const auth = getAuth(firebaseApp)
export const googleProvider = new GoogleAuthProvider()
