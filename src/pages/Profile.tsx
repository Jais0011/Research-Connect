// Student profile page. Read-only sample data for now.
// Editing and saving the profile is a future backlog issue.
const student = {
  name: "Omar Mayorga",
  initials: "OM",
  major: "Computer Science",
  graduationYear: "2026",
  gpa: "3.5",
  skills: ["Machine Learning", "Data Analysis", "Cybersecurity"],
}

export function Profile() {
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
          <div className="large-avatar">{student.initials}</div>
          <h2>{student.name}</h2>
          <p>
            {student.major} · Class of {student.graduationYear}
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
                <input disabled value={student.name} readOnly />
              </label>
              <label>
                Major
                <input disabled value={student.major} readOnly />
              </label>
              <label>
                Graduation year
                <input disabled value={student.graduationYear} readOnly />
              </label>
              <label>
                GPA
                <input disabled value={student.gpa} readOnly />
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
              {student.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
