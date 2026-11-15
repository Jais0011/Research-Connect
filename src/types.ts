import type { Project as ProjectModel } from "./models"

export type {
  PositionType,
  Project,
  ProjectStatus,
  StudentLevel,
} from "./models"
export type Tone = "emerald" | "gold" | "blue"

export type ProjectView = ProjectModel & { tone: Tone }

export type StudentView = "discover" | "applications" | "profile"
