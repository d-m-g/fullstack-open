import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import Blog from "./Blog"

describe("<Blog />", () => {
  const blog = {
    id: "5a422a851b54a676234d17f7",
    title: "Component testing is done with react-testing-library",
    author: "Kent C. Dodds",
    url: "https://testing-library.com/",
    likes: 5,
    user: {
      id: "5a43e6b6c37f3d065eaaa581",
      username: "mluukkai",
      name: "Matti Luukkainen",
    },
  }

  const creator = { username: "mluukkai", name: "Matti Luukkainen" }
  const otherUser = { username: "hellas", name: "Arto Hellas" }

  test("shows blog info and likes but no buttons to unauthenticated users", () => {
    render(<Blog blog={blog} user={null} />)

    expect(
      screen.getByText(
        "Component testing is done with react-testing-library by Kent C. Dodds",
      ),
    ).toBeVisible()
    expect(screen.getByText("https://testing-library.com/")).toBeVisible()
    expect(screen.getByText("likes 5")).toBeVisible()
    expect(screen.queryByRole("button", { name: "like" })).toBeNull()
    expect(screen.queryByRole("button", { name: "remove" })).toBeNull()
  })

  test("shows only the like button to a user who is not the creator", () => {
    render(<Blog blog={blog} user={otherUser} />)

    expect(screen.getByRole("button", { name: "like" })).toBeVisible()
    expect(screen.queryByRole("button", { name: "remove" })).toBeNull()
  })

  test("shows also the remove button to the creator", () => {
    render(<Blog blog={blog} user={creator} />)

    expect(screen.getByRole("button", { name: "like" })).toBeVisible()
    expect(screen.getByRole("button", { name: "remove" })).toBeVisible()
  })

  test("clicking the like button twice calls the event handler twice", async () => {
    const mockHandler = vi.fn()

    render(<Blog blog={blog} user={otherUser} handleLike={mockHandler} />)

    const user = userEvent.setup()
    const likeButton = screen.getByRole("button", { name: "like" })
    await user.click(likeButton)
    await user.click(likeButton)

    expect(mockHandler.mock.calls).toHaveLength(2)
  })
})
