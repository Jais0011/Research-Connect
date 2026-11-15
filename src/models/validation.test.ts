import { assertValidGpa, isValidGpa } from "./validation"

describe("GPA validation", () => {
  it.each([undefined, 0, 2.5, 4])("accepts %s", (gpa) => {
    expect(isValidGpa(gpa)).toBe(true)
    expect(() => assertValidGpa(gpa)).not.toThrow()
  })

  it.each([-0.01, 4.01, Number.NaN, Number.POSITIVE_INFINITY])(
    "rejects %s",
    (gpa) => {
      expect(isValidGpa(gpa)).toBe(false)
      expect(() => assertValidGpa(gpa)).toThrow(RangeError)
    },
  )
})
