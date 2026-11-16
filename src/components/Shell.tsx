import type { User } from "firebase/auth"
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
  user?: User | null
  onSignOut?: () => Promise<void> | void
  showNavigation?: boolean
}

function initialsForUser(user?: User | null) {
  const preferredName = user?.displayName?.trim() || user?.email || "Student"
  const words = preferredName.split(/\s+/).filter(Boolean)
  if (words.length === 0) {
    return "ST"
  }

  if (words.length === 1) {
    return words[0].slice(0, 2).toUpperCase()
  }

  return `${words[0][0]}${words[1][0]}`.toUpperCase()
}

// Header, navigation, and footer shared by every student page.
export function Shell({ active, onNavigate, children, user, onSignOut, showNavigation = true }: ShellProps) {
  const navButtons = navItems.map(([id, label]) => (
    <button
      className={active === id ? "active" : ""}
      key={id}
      onClick={() => onNavigate(id)}
    >
      {label}
    </button>
  ))

  const profileLabel = user ? user.displayName || user.email || "Profile" : "Profile"

  return (
    <div className="app-shell">
      <header className="app-header">
        <button className="brand" onClick={() => onNavigate("discover")}>
          <Mark />
          <span>Research Connect</span>
        </button>
        {showNavigation && (
          <nav className="desktop-nav" aria-label="Main">
            {navButtons}
          </nav>
        )}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {user && onSignOut && (
            <button
              type="button"
              className="secondary-button"
              onClick={() => void onSignOut()}
            >
              Sign out
            </button>
          )}
          <button
            className="avatar-button"
            onClick={() => onNavigate("profile")}
            aria-label={profileLabel}
            title={profileLabel}
          >
            {initialsForUser(user)}
          </button>
        </div>
      </header>
      {showNavigation && (
        <nav className="mobile-nav" aria-label="Main (mobile)">
          {navButtons}
        </nav>
      )}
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
