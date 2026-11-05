import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import App from "./App"

describe("App", () => {
  it("opens on the Discover page with the project list", () => {
    render(<App />)
    expect(
      screen.getByRole("heading", { name: "Research projects" }),
    ).toBeInTheDocument()
    expect(
      screen.getAllByText("Machine Learning for Healthcare").length,
    ).toBeGreaterThan(0)
  })

  it("shows a project's details when its card is clicked", async () => {
    render(<App />)
    await userEvent.click(screen.getByRole("heading", { name: "Urban Heat Mapping", level: 3 }))
    const details = screen.getByRole("complementary", { name: "Project details" })
    expect(details).toHaveTextContent("Urban Heat Mapping")
    expect(details).toHaveTextContent("Dr. Alex Rivera")
  })

  it("switches pages from the navigation", async () => {
    render(<App />)
    await userEvent.click(screen.getAllByRole("button", { name: "My applications" })[0])
    expect(
      screen.getByRole("heading", { name: "My applications" }),
    ).toBeInTheDocument()

    await userEvent.click(screen.getAllByRole("button", { name: "Profile" })[0])
    expect(screen.getByRole("heading", { name: "Profile" })).toBeInTheDocument()
  })
})
