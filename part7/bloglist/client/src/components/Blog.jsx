import { useNavigate } from "react-router-dom"
import Comments from "./Comments"
import { useBlogActions } from "../stores/blogStore"
import { useNotificationActions } from "../stores/notificationStore"
import { useUser } from "../stores/userStore"

const Blog = ({ blog }) => {
  const user = useUser()
  const { like, remove } = useBlogActions()
  const { notify } = useNotificationActions()
  const navigate = useNavigate()

  if (!blog) {
    return null
  }

  const handleRemove = async () => {
    if (!window.confirm(`Remove blog ${blog.title} by ${blog.author}`)) {
      return
    }

    try {
      await remove(blog.id)
      notify(`blog ${blog.title} by ${blog.author} removed`)
      navigate("/")
    } catch (error) {
      notify(
        error.response?.data?.error ?? "removing a blog failed",
        "error",
      )
    }
  }

  return (
    <div>
      <h2>
        {blog.title} by {blog.author}
      </h2>
      <div>
        <a href={blog.url}>{blog.url}</a>
      </div>
      <div>
        likes {blog.likes}{" "}
        {user && <button onClick={() => like(blog)}>like</button>}
      </div>
      <div>added by {blog.user.name}</div>
      {user && blog.user.username === user.username && (
        <button onClick={handleRemove}>remove</button>
      )}
      <Comments blog={blog} />
    </div>
  )
}

export default Blog
