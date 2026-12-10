import type { User } from "firebase/auth"
import { onAuthStateChanged } from "firebase/auth"
import { useEffect, useMemo, useState } from "react"
import { Mark } from "../components/Mark"
import { auth } from "../firebase"
import { loadProject } from "../data/projectRecords"
import { loadSavedProjects, removeSavedProject } from "../data/savedProjects"
import { loadApplicationsByStudent, splitApplications } from "../data/applications"
import type { Application } from "../models"
import type { ProjectView } from "../types"

type Tab = "saved" | "progress" | "submitted"

type TrackedApplication = { application: Application; project: ProjectView | null }

const statusLabels: Record<Application["status"], string> = {
  draft: "Draft",
  in_progress: "In progress",
  submitted: "Submitted",
  reviewing: "Under review",
  selected: "Selected",
  rejected: "Not selected",
  withdrawn: "Withdrawn",
}

const tabs: [Tab, string][] = [
  ["saved", "Saved"],
  ["progress", "In progress"],
  ["submitted", "Submitted"],
]

function toView(project: any): ProjectView | null {
  if (!project || !project.id) return null
  return {
    ...project,
    tone: project.tone ?? "emerald",
  }
}

export function Applications({ user }: { user: User | null }) {
  const [active, setActive] = useState<Tab>("saved")
  const [savedProjects, setSavedProjects] = useState<ProjectView[]>([])
  const [selectedSavedId, setSelectedSavedId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [applications, setApplications] = useState<TrackedApplication[]>([])

  useEffect(() => {
    if (!user) return
    let activeRequest = true

    loadApplicationsByStudent(user.uid)
      .then((records) =>
        Promise.all(
          records.map(async (application) => ({
            application,
            project: toView(await loadProject(application.projectId)),
          })),
        ),
      )
      .then((loaded) => {
        if (activeRequest) setApplications(loaded)
      })
      .catch(() => {
        if (activeRequest) setError("Could not load your applications.")
      })

    return () => {
      activeRequest = false
    }
  }, [user])

  const grouped = useMemo(() => {
    const byId = new Map(applications.map((t) => [t.application.id, t]))
    const split = splitApplications(applications.map((t) => t.application))
    return {
      progress: split.progress.map((a) => byId.get(a.id)!),
      submitted: split.submitted.map((a) => byId.get(a.id)!),
    }
  }, [applications])

  useEffect(() => {
    let activeRequest = true

    if (!user) {
      setSavedProjects([])
      setLoading(false)
      setError("")
      return
    }

    setLoading(true)
    setError("")

    loadSavedProjects(user.uid)
      .then(async (records) => {
        if (!activeRequest) return

        const loaded = await Promise.all(
          records.map(async (record) => {
            const project = await loadProject(record.projectId)
            return toView(project)
          }),
        )

        if (activeRequest) {
          const nextSavedProjects = loaded.filter(Boolean) as ProjectView[]
          setSavedProjects(nextSavedProjects)
          setSelectedSavedId((current) =>
            nextSavedProjects.some((project) => project.id === current)
              ? current
              : nextSavedProjects[0]?.id ?? null,
          )
        }
      })
      .catch(() => {
        if (activeRequest) setError("Could not load saved projects.")
      })
      .finally(() => {
        if (activeRequest) setLoading(false)
      })

    return () => {
      activeRequest = false
    }
  }, [user])

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      if (nextUser && !user) {
        setLoading(false)
      }
    })

    return () => unsubscribe()
  }, [user])

  const counts = useMemo(
    () => ({
      saved: savedProjects.length,
      progress: grouped.progress.length,
      submitted: grouped.submitted.length,
    }),
    [savedProjects, grouped],
  )

  const currentTabLabel = tabs.find(([id]) => id === active)?.[1] ?? "Saved"
  const selectedSavedProject =
    savedProjects.find((project) => project.id === selectedSavedId) ?? savedProjects[0] ?? null

  async function handleRemoveSaved(projectId: string) {
    if (!user) return

    try {
      await removeSavedProject(user.uid, projectId)
      setSavedProjects((current) =>
        current.filter((project) => project.id !== projectId),
      )
    } catch {
      setError("Could not remove this saved project.")
    }
  }

  return (
    <main className="page narrow-page">
      <div className="page-title">
        <div>
          <p className="eyebrow">Stay organized</p>
          <h1>My applications</h1>
          <p className="muted">
            Save promising projects, finish drafts, and track submissions.
          </p>
        </div>
      </div>
      <div className="status-tabs" role="tablist">
        {tabs.map(([id, label]) => (
          <button
            role="tab"
            aria-selected={active === id}
            className={active === id ? "active" : ""}
            key={id}
            onClick={() => setActive(id)}
          >
            <span>{label}</span>
            <strong>{counts[id]}</strong>
          </button>
        ))}
      </div>
      <section className="application-list">
        {active === "saved" && (
          <>
            {loading ? (
              <div className="empty-state">
                <Mark />
                <h3>Loading saved projects...</h3>
              </div>
            ) : error ? (
              <div className="empty-state">
                <Mark />
                <h3>Saved projects unavailable</h3>
                <p className="muted">{error}</p>
              </div>
            ) : savedProjects.length === 0 ? (
              <div className="empty-state">
                <Mark />
                <h3>No saved projects yet</h3>
                <p className="muted">
                  Explore opportunities on the Discover page to get started.
                </p>
              </div>
            ) : (
              <>
                {savedProjects.map((project) => (
                  <div
                    className="application-row"
                    key={project.id}
                    style={
                      project.id === selectedSavedId
                        ? { borderColor: "#94b5a6", boxShadow: "0 0 0 2px rgba(23,100,73,.08)" }
                        : undefined
                    }
                  >
                    <div className={`mini-art ${project.tone}`}>
                      {project.department.slice(0, 2).toUpperCase()}
                    </div>
                    <div className="application-info">
                      <p>{project.department}</p>
                      <h3>{project.title}</h3>
                      <span>Led by {project.professor}</span>
                    </div>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button
                        type="button"
                        className="secondary-button"
                        onClick={() => setSelectedSavedId(project.id)}
                      >
                        View
                      </button>
                      <button
                        type="button"
                        className="secondary-button"
                        onClick={() => void handleRemoveSaved(project.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
                {selectedSavedProject && (
                  <div className="content-card" style={{ marginTop: 12 }}>
                    <div className="card-heading">
                      <div>
                        <p className="eyebrow">Saved project</p>
                        <h3>{selectedSavedProject.title}</h3>
                      </div>
                    </div>
                    <p className="muted">{selectedSavedProject.description}</p>
                    <div className="detail-facts">
                      <div>
                        <span>Term</span>
                        <strong>{selectedSavedProject.term}</strong>
                      </div>
                      <div>
                        <span>Hours</span>
                        <strong>{selectedSavedProject.hours}</strong>
                      </div>
                      <div>
                        <span>Open</span>
                        <strong>{selectedSavedProject.openPositions}</strong>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </>
        )}

        {active !== "saved" && grouped[active].length > 0 &&
          grouped[active].map(({ application, project }) => (
            <div className="application-row" key={application.id}>
              <div className={`mini-art ${project?.tone ?? "emerald"}`}>
                {(project?.department ?? "RC").slice(0, 2).toUpperCase()}
              </div>
              <div className="application-info">
                <p>{project?.department ?? "Research project"}</p>
                <h3>{project?.title ?? "Project no longer available"}</h3>
                <span>
                  {active === "progress"
                    ? `${application.completedSteps.length} of 4 steps done · next: ${application.currentStep}`
                    : application.submittedAt
                      ? `Submitted ${application.submittedAt.toDate().toLocaleDateString()}`
                      : "Submitted"}
                </span>
              </div>
              <strong>{statusLabels[application.status]}</strong>
            </div>
          ))}

        {active !== "saved" && grouped[active].length === 0 && (
          <div className="empty-state">
            <Mark />
            <h3>No {currentTabLabel.toLowerCase()} items yet</h3>
            <p className="muted">Explore opportunities on the Discover page to get started.</p>
          </div>
        )}
      </section>
    </main>
  )
}
