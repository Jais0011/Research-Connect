import type { User } from "firebase/auth"
import { useEffect, useMemo, useState } from "react"
import { Mark } from "../components/Mark"
import { loadProjectsByFaculty, saveProject } from "../data/projectRecords"
import type { Project } from "../models"

const defaultDraft: Project = {
  id: "",
  facultyId: "",
  title: "",
  department: "",
  professor: "",
  description: "",
  requiredSkills: [],
  preferredMajors: [],
  helpfulCoursework: [],
  hours: "",
  term: "",
  type: "Paid",
  status: "draft",
  studentLevel: "undergraduate",
  openPositions: 1,
  gpaMin: 0,
}

const statusLabels: Record<Project["status"], string> = {
  draft: "Draft",
  open: "Open",
  closed: "Closed",
  archived: "Archived",
}

export function FacultyDashboard({ user }: { user: User | null }) {
  const [projects, setProjects] = useState<Project[]>([])
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null)
  const [formValues, setFormValues] = useState<Partial<Project>>(defaultDraft)
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    let active = true

    if (!user) {
      setProjects([])
      setLoading(false)
      return
    }

    setLoading(true)
    setError("")

    loadProjectsByFaculty(user.uid)
      .then((records) => {
        if (!active) return
        setProjects(
          [...records].sort((left, right) => {
            const leftValue = left.updatedAt?.toMillis?.() ?? 0
            const rightValue = right.updatedAt?.toMillis?.() ?? 0
            return rightValue - leftValue
          }),
        )
      })
      .catch(() => {
        if (active) setError("Could not load your research opportunities.")
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [user])

  const activeProjects = useMemo(
    () => projects.filter((project) => project.status !== "archived"),
    [projects],
  )
  const archivedProjects = useMemo(
    () => projects.filter((project) => project.status === "archived"),
    [projects],
  )

  function openEditor(project: Project) {
    setEditingProjectId(project.id)
    setFormValues({
      ...project,
      requiredSkills: [...project.requiredSkills],
      preferredMajors: [...project.preferredMajors],
      helpfulCoursework: [...project.helpfulCoursework],
    })
    setError("")
  }

  function closeEditor() {
    setEditingProjectId(null)
    setFormValues(defaultDraft)
    setError("")
  }

  function handleFieldChange(field: keyof Project, value: string | number | string[]) {
    setFormValues((current) => ({
      ...current,
      [field]: value,
    }))
  }

  async function handleSaveProject() {
    if (!user || !editingProjectId) return

    const currentProject = projects.find((project) => project.id === editingProjectId)
    if (!currentProject) {
      setError("Please select a project to edit.")
      return
    }

    const nextProject: Project = {
      ...currentProject,
      ...formValues,
      title: String(formValues.title ?? currentProject.title).trim(),
      department: String(formValues.department ?? currentProject.department).trim(),
      professor: String(formValues.professor ?? currentProject.professor).trim(),
      description: String(formValues.description ?? currentProject.description).trim(),
      hours: String(formValues.hours ?? currentProject.hours).trim(),
      term: String(formValues.term ?? currentProject.term).trim(),
      facultyId: currentProject.facultyId,
      requiredSkills: Array.isArray(formValues.requiredSkills)
        ? formValues.requiredSkills.filter(Boolean)
        : currentProject.requiredSkills,
      preferredMajors: Array.isArray(formValues.preferredMajors)
        ? formValues.preferredMajors.filter(Boolean)
        : currentProject.preferredMajors,
      helpfulCoursework: Array.isArray(formValues.helpfulCoursework)
        ? formValues.helpfulCoursework.filter(Boolean)
        : currentProject.helpfulCoursework,
      openPositions: Number(formValues.openPositions ?? currentProject.openPositions),
      gpaMin: typeof formValues.gpaMin === "number" ? formValues.gpaMin : currentProject.gpaMin,
    }

    try {
      setBusy(true)
      setError("")
      await saveProject(nextProject)
      const refreshed = await loadProjectsByFaculty(user.uid)
      setProjects(
        [...refreshed].sort((left, right) => {
          const leftValue = left.updatedAt?.toMillis?.() ?? 0
          const rightValue = right.updatedAt?.toMillis?.() ?? 0
          return rightValue - leftValue
        }),
      )
      closeEditor()
    } catch (saveError) {
      const message =
        saveError instanceof Error ? saveError.message : "Could not update the opportunity."
      setError(message)
    } finally {
      setBusy(false)
    }
  }

  async function handleArchiveToggle(project: Project) {
    if (!user) return

    try {
      setBusy(true)
      setError("")
      const nextStatus: Project["status"] =
        project.status === "archived" ? (project.openPositions > 0 ? "open" : "closed") : "archived"
      const updatedProject = {
        ...project,
        status: nextStatus,
      }
      await saveProject(updatedProject)
      const refreshed = await loadProjectsByFaculty(user.uid)
      setProjects(
        [...refreshed].sort((left, right) => {
          const leftValue = left.updatedAt?.toMillis?.() ?? 0
          const rightValue = right.updatedAt?.toMillis?.() ?? 0
          return rightValue - leftValue
        }),
      )
    } catch (saveError) {
      const message =
        saveError instanceof Error ? saveError.message : "Could not change the project status."
      setError(message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="page narrow-page">
      <div className="page-title centered-title">
        <div>
          <p className="eyebrow">Faculty workspace</p>
          <h1>Manage your research opportunities</h1>
          <p className="muted">
            Review your active projects, update details, and archive work you no longer accept.
          </p>
        </div>
      </div>

      {error && <p role="alert" className="error-banner">{error}</p>}

      {editingProjectId && (
        <section className="faculty-editor panel-card">
          <div className="card-heading">
            <div>
              <p className="eyebrow">Edit opportunity</p>
              <h3>Update research project</h3>
            </div>
          </div>
          <div className="form-grid">
            <label>
              Title
              <input
                value={formValues.title ?? ""}
                onChange={(event) => handleFieldChange("title", event.target.value)}
              />
            </label>
            <label>
              Department
              <input
                value={formValues.department ?? ""}
                onChange={(event) => handleFieldChange("department", event.target.value)}
              />
            </label>
            <label>
              Professor
              <input
                value={formValues.professor ?? ""}
                onChange={(event) => handleFieldChange("professor", event.target.value)}
              />
            </label>
            <label>
              Status
              <select
                value={formValues.status ?? "draft"}
                onChange={(event) => handleFieldChange("status", event.target.value as Project["status"])}
              >
                {Object.entries(statusLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Term
              <input
                value={formValues.term ?? ""}
                onChange={(event) => handleFieldChange("term", event.target.value)}
              />
            </label>
            <label>
              Weekly hours
              <input
                value={formValues.hours ?? ""}
                onChange={(event) => handleFieldChange("hours", event.target.value)}
              />
            </label>
            <label>
              Open positions
              <input
                type="number"
                min={0}
                value={formValues.openPositions ?? 0}
                onChange={(event) => handleFieldChange("openPositions", Number(event.target.value))}
              />
            </label>
            <label>
              Position type
              <select
                value={formValues.type ?? "Paid"}
                onChange={(event) => handleFieldChange("type", event.target.value as Project["type"])}
              >
                <option value="Paid">Paid</option>
                <option value="For credit">For credit</option>
                <option value="Volunteer">Volunteer</option>
              </select>
            </label>
            <label className="full-width">
              Description
              <textarea
                value={formValues.description ?? ""}
                onChange={(event) => handleFieldChange("description", event.target.value)}
              />
            </label>
            <label className="full-width">
              Required skills
              <input
                value={(formValues.requiredSkills ?? []).join(", ")}
                onChange={(event) =>
                  handleFieldChange("requiredSkills", event.target.value.split(",").map((skill) => skill.trim()).filter(Boolean))
                }
              />
            </label>
            <label className="full-width">
              Preferred majors
              <input
                value={(formValues.preferredMajors ?? []).join(", ")}
                onChange={(event) =>
                  handleFieldChange("preferredMajors", event.target.value.split(",").map((value) => value.trim()).filter(Boolean))
                }
              />
            </label>
          </div>
          <div className="faculty-actions">
            <button type="button" className="primary-button" disabled={busy} onClick={() => void handleSaveProject()}>
              {busy ? "Saving..." : "Save changes"}
            </button>
            <button type="button" className="secondary-button" onClick={closeEditor}>
              Cancel
            </button>
          </div>
        </section>
      )}

      <section className="faculty-panel">
        <div className="faculty-section-header">
          <h2>Active opportunities</h2>
          <span>{activeProjects.length} open</span>
        </div>

        {loading ? (
          <div className="empty-state"><Mark /><h3>Loading your projects...</h3></div>
        ) : activeProjects.length === 0 ? (
          <div className="empty-state"><Mark /><h3>No active opportunities</h3><p className="muted">Create or restore a project to make it visible to students.</p></div>
        ) : (
          <div className="faculty-grid">
            {activeProjects.map((project) => (
              <article key={project.id} className="faculty-card">
                <div className="faculty-card-header">
                  <span className={`status-badge ${project.status}`}>{statusLabels[project.status]}</span>
                </div>
                <h3>{project.title}</h3>
                <p className="muted">{project.department}</p>
                <p>{project.description}</p>
                <div className="tag-row">
                  {(project.requiredSkills ?? []).slice(0, 4).map((skill) => (
                    <span key={`${project.id}-${skill}`}>{skill}</span>
                  ))}
                </div>
                <dl className="project-stats">
                  <div>
                    <dt>Term</dt>
                    <dd>{project.term}</dd>
                  </div>
                  <div>
                    <dt>Hours</dt>
                    <dd>{project.hours}</dd>
                  </div>
                  <div>
                    <dt>Open</dt>
                    <dd>{project.openPositions}</dd>
                  </div>
                </dl>
                <div className="faculty-actions">
                  <button type="button" className="secondary-button" onClick={() => openEditor(project)}>
                    Edit
                  </button>
                  <button type="button" className="primary-button" onClick={() => void handleArchiveToggle(project)}>
                    {project.status === "archived" ? "Restore" : "Archive"}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="faculty-panel archived-panel">
        <div className="faculty-section-header">
          <h2>Archived opportunities</h2>
          <span>{archivedProjects.length} archived</span>
        </div>

        {archivedProjects.length === 0 ? (
          <p className="muted">No archived opportunities.</p>
        ) : (
          <div className="faculty-grid compact-grid">
            {archivedProjects.map((project) => (
              <article key={project.id} className="faculty-card archived-card">
                <h3>{project.title}</h3>
                <p>{project.department}</p>
                <div className="faculty-actions">
                  <button type="button" className="secondary-button" onClick={() => openEditor(project)}>
                    Edit
                  </button>
                  <button type="button" className="primary-button" onClick={() => void handleArchiveToggle(project)}>
                    Restore
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}
