import { useState, useEffect } from "react"
import {
  Routes,
  Route,
  Link,
  Navigate,
  useMatch,
  useNavigate,
} from "react-router-dom"
import Blog from "./components/Blog"
import BlogForm from "./components/BlogForm"
import LoginForm from "./components/LoginForm"
import Notification from "./components/Notification"
import { Button, Navigation, Page } from "./components/styles"
import blogService from "./services/blogs"
import loginService from "./services/login"

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [user, setUser] = useState(() => {
    const loggedUserJSON = window.localStorage.getItem("loggedBlogappUser")
    return loggedUserJSON ? JSON.parse(loggedUserJSON) : null
  })
  const [notification, setNotification] = useState(null)
  const navigate = useNavigate()
  const match = useMatch("/blogs/:id")

  useEffect(() => {
    blogService.getAll().then(blogs => setBlogs(blogs))
  }, [])

  useEffect(() => {
    if (user) {
      blogService.setToken(user.token)
    }
  }, [user])

  const notify = (message, type = "success") => {
    setNotification({ message, type })
    setTimeout(() => {
      setNotification(null)
    }, 5000)
  }

  const handleLogin = async event => {
    event.preventDefault()

    try {
      const user = await loginService.login({ username, password })
      window.localStorage.setItem(
        "loggedBlogappUser",
        JSON.stringify(user),
      )
      setUser(user)
      setUsername("")
      setPassword("")
      navigate("/")
    } catch {
      notify("wrong username or password", "error")
    }
  }

  const handleLogout = () => {
    window.localStorage.removeItem("loggedBlogappUser")
    setUser(null)
    navigate("/")
  }

  const handleCreate = async blogObject => {
    try {
      const returnedBlog = await blogService.create(blogObject)
      setBlogs(blogs.concat(returnedBlog))
      notify(
        `a new blog ${returnedBlog.title} by ${returnedBlog.author} added`,
      )
      navigate("/")
    } catch (error) {
      notify(
        error.response?.data?.error ?? "creating a blog failed",
        "error",
      )
    }
  }

  const handleLike = async blog => {
    const returnedBlog = await blogService.update(blog.id, {
      user: blog.user?.id,
      likes: blog.likes + 1,
      author: blog.author,
      title: blog.title,
      url: blog.url,
    })
    setBlogs(blogs.map(b => (b.id === blog.id ? returnedBlog : b)))
  }

  const handleRemove = async blog => {
    if (!window.confirm(`Remove blog ${blog.title} by ${blog.author}`)) {
      return
    }

    try {
      await blogService.remove(blog.id)
      setBlogs(blogs.filter(b => b.id !== blog.id))
      notify(`blog ${blog.title} by ${blog.author} removed`)
      navigate("/")
    } catch (error) {
      notify(
        error.response?.data?.error ?? "removing a blog failed",
        "error",
      )
    }
  }

  const blogsToShow = [...blogs].sort((a, b) => b.likes - a.likes)
  const blog = match ? blogs.find(b => b.id === match.params.id) : null

  return (
    <Page>
      <Navigation>
        <Link to="/">blogs</Link>
        {user ? (
          <>
            <Link to="/create">new blog</Link>
            <em>{user.name} logged in</em>
            <Button onClick={handleLogout}>logout</Button>
          </>
        ) : (
          <Link to="/login">login</Link>
        )}
      </Navigation>
      <Notification notification={notification} />
      <Routes>
        <Route
          path="/"
          element={
            <div>
              <h2>blogs</h2>
              <ul>
                {blogsToShow.map(blog => (
                  <li key={blog.id}>
                    <Link to={`/blogs/${blog.id}`}>
                      {blog.title} by {blog.author}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          }
        />
        <Route
          path="/blogs/:id"
          element={
            <Blog
              blog={blog}
              user={user}
              handleLike={handleLike}
              handleRemove={handleRemove}
            />
          }
        />
        <Route
          path="/create"
          element={
            user ? (
              <BlogForm createBlog={handleCreate} />
            ) : (
              <Navigate replace to="/login" />
            )
          }
        />
        <Route
          path="/login"
          element={
            <LoginForm
              username={username}
              password={password}
              handleUsernameChange={({ target }) =>
                setUsername(target.value)
              }
              handlePasswordChange={({ target }) =>
                setPassword(target.value)
              }
              handleSubmit={handleLogin}
            />
          }
        />
      </Routes>
    </Page>
  )
}

export default App
