import { render, screen } from "@testing-library/react"
import { MemoryRouter } from "react-router-dom"
import Blog from "./Blog"
import useUserStore from "../stores/userStore"

describe("<Blog />", () => {
  const blog = {
    id: "5a422a851b54a676234d17f7",
    title: "Component testing is done with react-testing-library",
    author: "Kent C. Dodds",
    url: "https://testing-library.com/",
    likes: 5,
    comments: [],
    user: {
      id: "5a43e6b6c37f3d065eaaa581",
      username: "mluukkai",
      name: "Matti Luukkainen",
    },
  }

  const renderBlog = user => {
    useUserStore.setState({ user })
    render(
      <MemoryRouter>
        <Blog blog={blog} />
      </MemoryRouter>,
    )
  }

  test("shows blog info and likes but no buttons to unauthenticated users", () => {
    renderBlog(null)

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
    renderBlog({ username: "hellas", name: "Arto Hellas" })

    expect(screen.getByRole("button", { name: "like" })).toBeVisible()
    expect(screen.queryByRole("button", { name: "remove" })).toBeNull()
  })

  test("shows also the remove button to the creator", () => {
    renderBlog({ username: "mluukkai", name: "Matti Luukkainen" })

    expect(screen.getByRole("button", { name: "like" })).toBeVisible()
    expect(screen.getByRole("button", { name: "remove" })).toBeVisible()
  })
})
