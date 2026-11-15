import type { ProjectView } from "../types"

// Side panel with details for the selected project.
// Issue #4 (View project details) adds GPA, open positions, how to apply,
// contact email, and "Not specified" handling for empty fields.
export function ProjectDetail({ project }: { project: ProjectView }) {
  return (
    <aside className="project-detail" aria-label="Project details">
      <div className={`detail-banner ${project.tone}`}>
        <small>{project.term}</small>
      </div>
      <p className="eyebrow">{project.department}</p>
      <h2>{project.title}</h2>
      <p className="muted">Led by {project.professor}</p>
      <div className="detail-facts">
        <div>
          <span>Commitment</span>
          <strong>{project.hours}</strong>
        </div>
        <div>
          <span>Term</span>
          <strong>{project.term}</strong>
        </div>
        <div>
          <span>Position</span>
          <strong>{project.type}</strong>
        </div>
      </div>
      <h4>About this research</h4>
      <p>{project.description}</p>
      <h4>Skills you will build</h4>
      <div className="tag-row">
        {project.requiredSkills.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
      {/* Issue #1 (Save projects for later): add the Save button here too. */}
    </aside>
  )
}
