import { useState } from "react"
import { Button, Input } from "./styles"

const BlogForm = ({ createBlog }) => {
  const [title, setTitle] = useState("")
  const [author, setAuthor] = useState("")
  const [url, setUrl] = useState("")

  const addBlog = event => {
    event.preventDefault()
    createBlog({ title, author, url })

    setTitle("")
    setAuthor("")
    setUrl("")
  }

  return (
    <div>
      <h2>create new</h2>
      <form onSubmit={addBlog}>
        <div>
          <label>
            title
            <Input
              value={title}
              onChange={({ target }) => setTitle(target.value)}
            />
          </label>
        </div>
        <div>
          <label>
            author
            <Input
              value={author}
              onChange={({ target }) => setAuthor(target.value)}
            />
          </label>
        </div>
        <div>
          <label>
            url
            <Input
              value={url}
              onChange={({ target }) => setUrl(target.value)}
            />
          </label>
        </div>
        <Button type="submit">create</Button>
      </form>
    </div>
  )
}

export default BlogForm
