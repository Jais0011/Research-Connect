import type { User } from "firebase/auth"

const fallbackProfile = {
  name: "Student profile",
  initials: "ST",
  major: "Not available",
  graduationYear: "—",
  gpa: "—",
  skills: ["Sign in to load your details"],
}

export function Profile({ user }: { user: User | null }) {
  const profile = user
    ? {
        name: user.displayName || user.email || fallbackProfile.name,
        initials:
          (user.displayName || user.email || "Student")
            .split(/\s+/)
            .filter(Boolean)
            .map((part) => part[0])
            .slice(0, 2)
            .join("")
            .toUpperCase() || fallbackProfile.initials,
        major: "Computer Science",
        graduationYear: "2026",
        gpa: "3.5",
        skills: ["Machine Learning", "Data Analysis", "Cybersecurity"],
      }
    : fallbackProfile

  return (
    <main className="page">
      <div className="page-title">
        <div>
          <p className="eyebrow">Your research identity</p>
          <h1>Profile</h1>
          <p className="muted">
            Help faculty understand what you bring to their team.
          </p>
        </div>
      </div>
      <div className="profile-layout">
        <aside className="profile-summary">
          <div className="large-avatar">{profile.initials}</div>
          <h2>{profile.name}</h2>
          <p>
            {profile.major} · Class of {profile.graduationYear}
          </p>
        </aside>
        <div className="profile-content">
          <section className="content-card">
            <div className="card-heading">
              <div>
                <p className="eyebrow">About you</p>
                <h3>Academic details</h3>
              </div>
            </div>
            <div className="form-grid">
              <label>
                Full name
                <input disabled value={profile.name} readOnly />
              </label>
              <label>
                Major
                <input disabled value={profile.major} readOnly />
              </label>
              <label>
                Graduation year
                <input disabled value={profile.graduationYear} readOnly />
              </label>
              <label>
                GPA
                <input disabled value={profile.gpa} readOnly />
              </label>
            </div>
          </section>
          <section className="content-card">
            <div className="card-heading">
              <div>
                <p className="eyebrow">What you bring</p>
                <h3>Skills & interests</h3>
              </div>
            </div>
            <div className="tag-row large">
              {profile.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
