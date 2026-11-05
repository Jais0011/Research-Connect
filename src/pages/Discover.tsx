import { useState } from "react"
import { ProjectCard } from "../components/ProjectCard"
import { ProjectDetail } from "../components/ProjectDetail"
import { projects } from "../data/projects"

// Discover page: welcome row, stats, project list, and details panel.
export function Discover() {
  const [selectedId, setSelectedId] = useState(projects[0].id)
  // Issue #3 (Search for research projects): filter this list by the search text.
  const visibleProjects = projects
  const selectedProject =
    projects.find((project) => project.id === selectedId) ?? projects[0]

  return (
    <main className="page">
      <div className="welcome-row">
        <div>
          <p className="eyebrow">Student workspace</p>
          <h1>Welcome back, Omar.</h1>
          <p className="muted">Your next research experience could start here.</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card accent">
          <span>Open projects</span>
          <strong>{projects.filter((p) => p.status === "open").length}</strong>
          <small>Ready for your next step</small>
        </div>
        <div className="stat-card">
          <span>Saved projects</span>
          {/* Issue #1: replace 0 with the real saved count. */}
          <strong>0</strong>
          <small>Updated today</small>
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
            />
          ))}
        </div>
        <ProjectDetail project={selectedProject} />
      </div>
    </main>
  )
}
