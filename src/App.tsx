import { useState } from "react"
import { Shell } from "./components/Shell"
import { Applications } from "./pages/Applications"
import { Discover } from "./pages/Discover"
import { Profile } from "./pages/Profile"
import type { StudentView } from "./types"

export default function App() {
  const [view, setView] = useState<StudentView>("discover")

  return (
    <Shell active={view} onNavigate={setView}>
      {view === "discover" && <Discover />}
      {view === "applications" && <Applications />}
      {view === "profile" && <Profile />}
    </Shell>
  )
}
