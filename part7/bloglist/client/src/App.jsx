import { useEffect } from "react"
import { Routes, Route, useLocation, useMatch } from "react-router-dom"
import { Container } from "@mui/material"
import Blog from "./components/Blog"
import BlogForm from "./components/BlogForm"
import BlogList from "./components/BlogList"
import ErrorBoundary from "./components/ErrorBoundary"
import LoginForm from "./components/LoginForm"
import Menu from "./components/Menu"
import NotFound from "./components/NotFound"
import Notification from "./components/Notification"
import User from "./components/User"
import Users from "./components/Users"
import blogService from "./services/blogs"
import { useBlogs, useBlogActions } from "./stores/blogStore"
import { useNotificationActions } from "./stores/notificationStore"
import { useUser } from "./stores/userStore"

const App = () => {
  const blogs = useBlogs()
  const { initialize, add } = useBlogActions()
  const { notify } = useNotificationActions()
  const user = useUser()
  const match = useMatch("/blogs/:id")
  const location = useLocation()

  useEffect(() => {
    initialize()
  }, [initialize])

  useEffect(() => {
    if (user) {
      blogService.setToken(user.token)
    }
  }, [user])

  const handleCreate = async blogObject => {
    try {
      const returnedBlog = await add(blogObject)
      notify(
        `a new blog ${returnedBlog.title} by ${returnedBlog.author} added`,
      )
    } catch (error) {
      notify(
        error.response?.data?.error ?? "creating a blog failed",
        "error",
      )
    }
  }

  const blog = match ? blogs.find(b => b.id === match.params.id) : null

  return (
    <Container>
      <Menu />
      <Notification />
      <ErrorBoundary key={location.pathname}>
        <Routes>
          <Route path="/" element={<BlogList />} />
          <Route path="/blogs/:id" element={<Blog blog={blog} />} />
          <Route
            path="/create"
            element={<BlogForm createBlog={handleCreate} />}
          />
          <Route path="/login" element={<LoginForm />} />
          <Route path="/users" element={<Users />} />
          <Route path="/users/:id" element={<User />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </ErrorBoundary>
    </Container>
  )
}

export default App
