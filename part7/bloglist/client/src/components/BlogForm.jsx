import { useNavigate } from "react-router-dom"
import { useField } from "../hooks"

const BlogForm = ({ createBlog }) => {
  const { reset: resetTitle, ...title } = useField("text")
  const { reset: resetAuthor, ...author } = useField("text")
  const { reset: resetUrl, ...url } = useField("text")
  const navigate = useNavigate()

  const addBlog = event => {
    event.preventDefault()
    createBlog({
      title: title.value,
      author: author.value,
      url: url.value,
    })

    resetTitle()
    resetAuthor()
    resetUrl()
    navigate("/")
  }

  return (
    <div>
      <h2>create new</h2>
      <form onSubmit={addBlog}>
        <div>
          <label>
            title
            <input {...title} />
          </label>
        </div>
        <div>
          <label>
            author
            <input {...author} />
          </label>
        </div>
        <div>
          <label>
            url
            <input {...url} />
          </label>
        </div>
        <button type="submit">create</button>
      </form>
    </div>
  )
}

export default BlogForm
