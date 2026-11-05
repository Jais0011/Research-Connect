import { useState } from "react"
import { Mark } from "../components/Mark"

type Tab = "saved" | "progress" | "submitted"

const tabs: [Tab, string, string][] = [
  ["saved", "Saved", "No saved projects yet"],
  ["progress", "In progress", "No applications in progress"],
  ["submitted", "Submitted", "No submitted applications yet"],
]

// My applications page with Saved, In progress, and Submitted tabs.
// Issue #1 fills the Saved tab, issue #2 fills In progress, and
// issue #5 (Track my applications) wires up all three tabs and counts.
export function Applications() {
  const [active, setActive] = useState<Tab>("saved")
  const current = tabs.find(([id]) => id === active)!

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
            <strong>0</strong>
          </button>
        ))}
      </div>
      <section className="application-list">
        <div className="empty-state">
          <Mark />
          <h3>{current[2]}</h3>
          <p className="muted">
            Explore opportunities on the Discover page to get started.
          </p>
        </div>
      </section>
    </main>
  )
}
