// Research Connect logo mark, from the Figma prototype.
export function Mark({ small = false }: { small?: boolean }) {
  return (
    <svg
      className={`mark ${small ? "mark-small" : ""}`}
      viewBox="0 0 40 40"
      aria-hidden="true"
    >
      <path
        className="mark-tile"
        d="M10 1h20a9 9 0 0 1 9 9v20a9 9 0 0 1-9 9H10a9 9 0 0 1-9-9V10a9 9 0 0 1 9-9Z"
      />
      <path
        className="mark-r"
        d="M10 29V11h7.2c4.4 0 7 2.2 7 5.9 0 3-1.8 5-5 5.6L25 29"
      />
      <path className="mark-c" d="M31.5 14.1a8.5 8.5 0 1 0 0 11.8" />
      <path className="mark-pick" d="M7.5 33h25" />
    </svg>
  )
}
