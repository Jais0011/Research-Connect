import { describe, expect, it } from "vitest"
import type { Application } from "../models"
import { splitApplications } from "./applications"

const app = (id: string, status: Application["status"]) => ({ id, status }) as Application

describe("splitApplications", () => {
  it("puts drafts in progress, decisions in submitted, and hides withdrawn", () => {
    const { progress, submitted } = splitApplications([
      app("a", "draft"),
      app("b", "in_progress"),
      app("c", "submitted"),
      app("d", "selected"),
      app("e", "withdrawn"),
    ])
    expect(progress.map((a) => a.id)).toEqual(["a", "b"])
    expect(submitted.map((a) => a.id)).toEqual(["c", "d"])
  })
})
