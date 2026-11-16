import type { ProjectView } from "../types"

interface ProjectCardProps {
  project: ProjectView
  selected: boolean
  onSelect: (id: string) => void
  isSaved?: boolean
  onToggleSaved?: () => void
}

// First letters of the first two words, e.g. "Computer Science" -> "CS".
export function departmentInitials(department: string) {
  return department
    .split(" ")
    .filter((word) => /^[A-Za-z]/.test(word))
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
}

// One project in the Discover list.
export function ProjectCard({
  project,
  selected,
  onSelect,
  isSaved,
  onToggleSaved,
}: ProjectCardProps) {
  return (
    <article
      className={`project-card ${selected ? "selected" : ""}`}
      onClick={() => onSelect(project.id)}
    >
      <div className={`project-art ${project.tone}`}>
        <span>{departmentInitials(project.department)}</span>
      </div>
      <div className="project-content">
        <div className="project-topline">
          <span>{project.department}</span>
          {onToggleSaved && (
            <button
              type="button"
              className={isSaved ? "saved" : ""}
              aria-pressed={Boolean(isSaved)}
              onClick={(event) => {
                event.stopPropagation()
                onToggleSaved()
              }}
            >
              {isSaved ? "Saved" : "Save"}
            </button>
          )}
        </div>
        <h3>{project.title}</h3>
        <p className="professor">{project.professor}</p>
        <p>{project.description}</p>
        <div className="tag-row">
          {project.requiredSkills.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
    </article>
  )
}
