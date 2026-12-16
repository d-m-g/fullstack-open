import { Button, TextField } from "@mui/material"
import { useField } from "../hooks"
import { useBlogActions } from "../stores/blogStore"

const Comments = ({ blog }) => {
  const { reset: resetComment, ...comment } = useField("text")
  const { addComment } = useBlogActions()

  const handleSubmit = async event => {
    event.preventDefault()
    await addComment(blog.id, comment.value)
    resetComment()
  }

  return (
    <div>
      <h3>comments</h3>
      <form onSubmit={handleSubmit}>
        <TextField size="small" label="comment" {...comment} />
        <Button type="submit" variant="contained" sx={{ ml: 1 }}>
          add comment
        </Button>
      </form>
      <ul>
        {blog.comments.map((comment, index) => (
          <li key={index}>{comment}</li>
        ))}
      </ul>
    </div>
  )
}

export default Comments
