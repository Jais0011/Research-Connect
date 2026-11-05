import { projects } from "./projects"
import { departmentInitials } from "../components/ProjectCard"

describe("sample project data", () => {
  it("gives every project a unique id", () => {
    const ids = projects.map((project) => project.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it("only uses GPA minimums between 0.0 and 4.0", () => {
    for (const project of projects) {
      if (project.gpaMin !== undefined) {
        expect(project.gpaMin).toBeGreaterThanOrEqual(0)
        expect(project.gpaMin).toBeLessThanOrEqual(4)
      }
    }
  })

  it("includes at least one open and one closed project", () => {
    expect(projects.some((project) => project.status === "open")).toBe(true)
    expect(projects.some((project) => project.status === "closed")).toBe(true)
  })
})

describe("departmentInitials", () => {
  it("uses the first letter of the first two words", () => {
    expect(departmentInitials("Computer Science")).toBe("CS")
  })

  it("skips symbols like &", () => {
    expect(departmentInitials("Geography & Earth Sciences")).toBe("GE")
  })
})
