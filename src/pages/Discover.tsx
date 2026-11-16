import { useEffect, useState, type FormEvent } from "react"
import type { User } from "firebase/auth"
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth"
import { ProjectCard } from "../components/ProjectCard"
import { ProjectDetail } from "../components/ProjectDetail"
import { saveAccount } from "../data/accounts"
import { loadRecord } from "../data/firestore"
import { loadOpenProjects } from "../data/projectRecords"
import { projects as fallbackProjects } from "../data/projects"
import {
  loadSavedProjects,
  removeSavedProject,
  saveSavedProject,
} from "../data/savedProjects"
import { auth, googleProvider } from "../firebase"
import type { Account } from "../models"
import type { ProjectView } from "../types"

const tonePalette: ProjectView["tone"][] = ["emerald", "gold", "blue"]
const emulatorEmails = [
  "maya.chen@research-connect.test",
  "alex.rivera@research-connect.test",
  "omar.mayorga@research-connect.test",
  "sophia.martinez@research-connect.test",
]

function toProjectView(project: any, index: number): ProjectView {
  return {
    ...project,
    tone: project.tone ?? tonePalette[index % tonePalette.length],
  }
}

export function Discover({ user }: { user: User | null }) {
  const [selectedId, setSelectedId] = useState(fallbackProjects[0].id)
  const [userId, setUserId] = useState<string | null>(null)
  const [userEmail, setUserEmail] = useState<string | null>(null)
  const [savedIds, setSavedIds] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  const [visibleProjects, setVisibleProjects] = useState<ProjectView[]>(() =>
    fallbackProjects.map((project, index) => toProjectView(project, index)),
  )
  const [emulatorEmail, setEmulatorEmail] = useState(emulatorEmails[0])
  const [emulatorPassword, setEmulatorPassword] = useState("")
  const [signInError, setSignInError] = useState("")
  const [isSigningIn, setIsSigningIn] = useState(false)

  useEffect(() => {
    let active = true

    loadOpenProjects()
      .then((records) => {
        if (!active) return
        const nextProjects = records.length
          ? records.map((record, index) => toProjectView(record, index))
          : fallbackProjects.map((project, index) => toProjectView(project, index))

        setVisibleProjects(nextProjects)
        if (!nextProjects.some((project) => project.id === selectedId)) {
          setSelectedId(nextProjects[0]?.id ?? fallbackProjects[0].id)
        }
      })
      .catch(() => {
        if (active) {
          setVisibleProjects(
            fallbackProjects.map((project, index) => toProjectView(project, index)),
          )
        }
      })

    return () => {
      active = false
    }
  }, [selectedId])

  useEffect(() => {
    let active = true

    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      const nextUserId = nextUser?.uid ?? null
      const nextUserEmail = nextUser?.email ?? null

      setUserId(nextUserId)
      setUserEmail(nextUserEmail)
      setSavedIds([])
      setError("")

      if (!nextUser) {
        setLoading(false)
        return
      }

      setLoading(true)

      loadSavedProjects(nextUser.uid)
        .then((records) => {
          if (active) {
            setSavedIds(records.map((record) => record.projectId))
          }
        })
        .catch(() => {
          if (active) setError("Could not load saved projects.")
        })
        .finally(() => {
          if (active) setLoading(false)
        })
    })

    return () => {
      active = false
      unsubscribe()
    }
  }, [])

  const selectedProject =
    visibleProjects.find((project) => project.id === selectedId) ?? visibleProjects[0]

  async function handleGoogleSignIn() {
    try {
      setError("")
      setSignInError("")
      const result = await signInWithPopup(auth, googleProvider)
      const account = await loadRecord<Account>("accounts", result.user.uid)
      if (!account) {
        await saveAccount({
          id: result.user.uid,
          email: result.user.email ?? result.user.uid,
          displayName: result.user.displayName ?? result.user.email ?? "Student",
          role: "student",
          authProvider: "google",
        })
      }
    } catch (signInError) {
      setSignInError(
        signInError instanceof Error ? signInError.message : "Google sign-in failed. Please try again.",
      )
    }
  }

  async function handleEmulatorSignIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSigningIn(true)
    setSignInError("")

    try {
      await signInWithEmailAndPassword(auth, emulatorEmail, emulatorPassword)
    } catch (signInError) {
      setSignInError(
        signInError instanceof Error ? signInError.message : "Emulator sign-in failed. Check the email and password.",
      )
    } finally {
      setIsSigningIn(false)
    }
  }

  async function handleSaveProject() {
    if (busy || loading) return

    setBusy(true)
    setError("")

    try {
      let currentUser = user ?? auth.currentUser

      if (!currentUser) {
        const result = await signInWithPopup(auth, googleProvider)
        currentUser = result.user
      }

      const studentId = currentUser.uid
      const projectId = selectedProject.id

      if (!studentId || !projectId) {
        throw new Error("Missing student or project information.")
      }

      const account = await loadRecord<Account>("accounts", studentId)

      if (!account) {
        if (!currentUser.email) {
          throw new Error("A valid email is required.")
        }

        await saveAccount({
          id: studentId,
          email: currentUser.email,
          displayName: currentUser.displayName || currentUser.email,
          role: "student",
          authProvider: "google",
        })
      } else if (account.role !== "student") {
        throw new Error("Only students can save research projects.")
      }

      const existing = await loadSavedProjects(studentId)
      const alreadySaved = existing.some((record) => record.projectId === projectId)

      if (alreadySaved) {
        await removeSavedProject(studentId, projectId)
      } else {
        await saveSavedProject(studentId, projectId)
      }

      const updated = await loadSavedProjects(studentId)
      setSavedIds(updated.map((record) => record.projectId))
    } catch (err) {
      console.error("Saving project failed:", err)
      setError(
        "Could not update saved projects. Check your sign-in and Firebase connection.",
      )
    } finally {
      setBusy(false)
    }
  }

  const isSaved = selectedProject ? savedIds.includes(selectedProject.id) : false
  const emulatorsEnabled = import.meta.env.VITE_USE_EMULATORS === "true"

  return (
    <main className="page">
      {!userId && (
        <div className="content-card sign-in-card" style={{ marginBottom: "20px" }}>
          <button type="button" className="primary-button" onClick={() => void handleGoogleSignIn()}>
            Continue with Google
          </button>

          {emulatorsEnabled && (
            <form onSubmit={(event) => void handleEmulatorSignIn(event)} className="emulator-signin">
              <label>
                Test account
                <select value={emulatorEmail} onChange={(event) => setEmulatorEmail(event.target.value)}>
                  {emulatorEmails.map((email) => (
                    <option key={email} value={email}>
                      {email}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Password
                <input
                  type="password"
                  value={emulatorPassword}
                  onChange={(event) => setEmulatorPassword(event.target.value)}
                  placeholder="Enter the local emulator password"
                />
              </label>
              <button type="submit" className="secondary-button" disabled={isSigningIn}>
                {isSigningIn ? "Signing in..." : "Sign in with emulator account"}
              </button>
            </form>
          )}

          {signInError && <p role="alert" className="error-banner">{signInError}</p>}
        </div>
      )}

      <div className="welcome-row">
        <div>
          <p className="eyebrow">Student workspace</p>
          <h1>Welcome back, {user?.displayName?.split(" ")[0] ?? "student"}.</h1>
          <p className="muted">Your next research experience could start here.</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card accent">
          <span>Open projects</span>
          <strong>{visibleProjects.filter((project) => project.status === "open").length}</strong>
          <small>Ready for your next step</small>
        </div>

        <div className="stat-card">
          <span>Saved projects</span>
          <strong>{loading ? "..." : userId ? savedIds.length : "—"}</strong>
          <small>{userId ? "Stored in Firestore" : "Sign in to view"}</small>
        </div>

        <div className="stat-card">
          <span>Active applications</span>
          <strong>0</strong>
          <small>Updated today</small>
        </div>
      </div>

      <section className="section-heading">
        <div>
          <p className="eyebrow">Browse opportunities</p>
          <h2>Research projects</h2>
        </div>

        <div className="search-box">
          <input
            aria-label="Search projects"
            placeholder="Search projects, skills, or departments"
          />
        </div>
      </section>

      <div className="project-layout">
        <div className="project-list">
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              selected={project.id === selectedId}
              onSelect={setSelectedId}
              isSaved={savedIds.includes(project.id)}
              onToggleSaved={() => {
                const nextId = project.id
                if (!userId) {
                  void signInWithPopup(auth, googleProvider)
                  return
                }
                const current = savedIds.includes(nextId)
                void (async () => {
                  setBusy(true)
                  setError("")
                  try {
                    if (current) {
                      await removeSavedProject(userId, nextId)
                    } else {
                      await saveSavedProject(userId, nextId)
                    }
                    const updated = await loadSavedProjects(userId)
                    setSavedIds(updated.map((record) => record.projectId))
                  } catch (err) {
                    console.error("Saving project failed:", err)
                    setError("Could not update saved projects. Check your sign-in and Firebase connection.")
                  } finally {
                    setBusy(false)
                  }
                })()
              }}
            />
          ))}
        </div>

        <div>
          {selectedProject && <ProjectDetail project={selectedProject} />}

          <button
            type="button"
            onClick={handleSaveProject}
            disabled={busy || loading || !selectedProject}
            aria-pressed={isSaved}
            style={{
              marginTop: "12px",
              width: "100%",
              padding: "12px",
              borderRadius: "10px",
              cursor: busy || loading ? "wait" : "pointer",
            }}
          >
            {busy
              ? "Updating..."
              : !userId
                ? "Sign in & Save Project"
                : isSaved
                  ? "Remove Saved Project"
                  : "Save Project"}
          </button>

          {userEmail && <p className="muted">Signed in as {userEmail}</p>}
          {error && <p role="alert">{error}</p>}
        </div>
      </div>
    </main>
  )
}
