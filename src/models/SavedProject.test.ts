import { savedProjectId } from "./SavedProject"

describe("savedProjectId", () => {
  it("uses the student and project IDs to create a stable document ID", () => {
    expect(savedProjectId("student-1", "project-2")).toBe(
      "student-1_project-2",
    )
  })

  it("rejects IDs that make the delimiter ambiguous", () => {
    expect(() => savedProjectId("student_1", "project-2")).toThrow()
    expect(() => savedProjectId("student-1", "project_2")).toThrow()
  })
})
