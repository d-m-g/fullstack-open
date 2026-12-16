import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { MemoryRouter } from "react-router-dom"
import BlogForm from "./BlogForm"

test("<BlogForm /> calls createBlog with the right details", async () => {
  const createBlog = vi.fn()
  const user = userEvent.setup()

  render(
    <MemoryRouter>
      <BlogForm createBlog={createBlog} />
    </MemoryRouter>,
  )

  await user.type(screen.getByLabelText("title"), "Type wars")
  await user.type(screen.getByLabelText("author"), "Robert C. Martin")
  await user.type(
    screen.getByLabelText("url"),
    "http://blog.cleancoder.com/uncle-bob/2016/05/01/TypeWars.html",
  )
  await user.click(screen.getByText("create"))

  expect(createBlog.mock.calls).toHaveLength(1)
  expect(createBlog.mock.calls[0][0]).toEqual({
    title: "Type wars",
    author: "Robert C. Martin",
    url: "http://blog.cleancoder.com/uncle-bob/2016/05/01/TypeWars.html",
  })
})
