export function isValidGpa(gpa: number | undefined): boolean {
  return (
    gpa === undefined ||
    (Number.isFinite(gpa) && gpa >= 0 && gpa <= 4)
  )
}

export function assertValidGpa(
  gpa: number | undefined,
  fieldName = "GPA",
): void {
  if (!isValidGpa(gpa)) {
    throw new RangeError(`${fieldName} must be between 0.0 and 4.0.`)
  }
}
