import styled from "styled-components"
import { Button } from "./styles"

const Card = styled.div`
  padding: 1em 1.5em;
  border-radius: 4px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.3);

  h2 {
    margin-top: 0;
  }

  div {
    margin: 0.5em 0;
  }
`

const Blog = ({ blog, user, handleLike, handleRemove }) => {
  if (!blog) {
    return null
  }

  const isOwner = blog.user && user && blog.user.username === user.username

  return (
    <Card>
      <h2>
        {blog.title} by {blog.author}
      </h2>
      <a href={blog.url}>{blog.url}</a>
      <div>
        likes {blog.likes}{" "}
        {user && <Button onClick={() => handleLike(blog)}>like</Button>}
      </div>
      <div>added by {blog.user && blog.user.name}</div>
      {isOwner && (
        <Button onClick={() => handleRemove(blog)}>remove</Button>
      )}
    </Card>
  )
}

export default Blog
