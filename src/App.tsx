import { useEffect, useState } from "react"
import type { User } from "firebase/auth"
import { onAuthStateChanged, signOut } from "firebase/auth"
import { Shell } from "./components/Shell"
import { loadAccount } from "./data/accounts"
import { auth } from "./firebase"
import { Applications } from "./pages/Applications"
import { Discover } from "./pages/Discover"
import { FacultyDashboard } from "./pages/FacultyDashboard"
import { Profile } from "./pages/Profile"
import type { AccountRole } from "./models"
import type { StudentView } from "./types"

export default function App() {
  const [view, setView] = useState<StudentView>("discover")
  const [user, setUser] = useState<User | null>(null)
  const [role, setRole] = useState<AccountRole | null>(null)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser)
      if (!nextUser) {
        setRole(null)
        return
      }

      try {
        const account = await loadAccount(nextUser.uid)
        setRole(account?.role ?? null)
      } catch {
        setRole(null)
      }
    })

    return () => unsubscribe()
  }, [])

  async function handleSignOut() {
    await signOut(auth)
    setRole(null)
  }

  if (user && role === "faculty") {
    return (
      <Shell active={"discover" as StudentView} onNavigate={setView} user={user} onSignOut={handleSignOut} showNavigation={false}>
        <FacultyDashboard user={user} />
      </Shell>
    )
  }

  if (user && role === "student") {
    return (
      <Shell active={view} onNavigate={setView} user={user} onSignOut={handleSignOut}>
        {view === "discover" && <Discover user={user} />}
        {view === "applications" && <Applications user={user} />}
        {view === "profile" && <Profile user={user} />}
      </Shell>
    )
  }

  return (
    <Shell active={view} onNavigate={setView} user={null}>
      {view === "discover" && <Discover user={null} />}
      {view === "applications" && <Applications user={null} />}
      {view === "profile" && <Profile user={null} />}
    </Shell>
  )
}
