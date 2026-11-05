import type { ReactNode } from "react"
import type { StudentView } from "../types"
import { Mark } from "./Mark"

const navItems: [StudentView, string][] = [
  ["discover", "Discover"],
  ["applications", "My applications"],
  ["profile", "Profile"],
]

interface ShellProps {
  active: StudentView
  onNavigate: (view: StudentView) => void
  children: ReactNode
}

// Header, navigation, and footer shared by every student page.
export function Shell({ active, onNavigate, children }: ShellProps) {
  const navButtons = navItems.map(([id, label]) => (
    <button
      className={active === id ? "active" : ""}
      key={id}
      onClick={() => onNavigate(id)}
    >
      {label}
    </button>
  ))

  return (
    <div className="app-shell">
      <header className="app-header">
        <button className="brand" onClick={() => onNavigate("discover")}>
          <Mark />
          <span>Research Connect</span>
        </button>
        <nav className="desktop-nav" aria-label="Main">
          {navButtons}
        </nav>
        <button
          className="avatar-button"
          onClick={() => onNavigate("profile")}
          aria-label="Open profile"
        >
          OM
        </button>
      </header>
      <nav className="mobile-nav" aria-label="Main (mobile)">
        {navButtons}
      </nav>
      {children}
      <footer>
        <div>
          <Mark small /> Research Connect
        </div>
        <span>Built for the UNC Charlotte research community</span>
      </footer>
    </div>
  )
}
