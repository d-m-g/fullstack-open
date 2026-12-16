import { useParams } from "react-router-dom"
import { List, ListItem, Typography } from "@mui/material"
import { useUsers } from "../hooks"

const User = () => {
  const id = useParams().id
  const user = useUsers().find(u => u.id === id)

  if (!user) {
    return null
  }

  return (
    <div>
      <Typography variant="h4" component="h2" sx={{ my: 2 }}>
        {user.name}
      </Typography>
      <Typography variant="h6" component="h3">
        added blogs
      </Typography>
      <List>
        {user.blogs.map(blog => (
          <ListItem key={blog.id}>{blog.title}</ListItem>
        ))}
      </List>
    </div>
  )
}

export default User
