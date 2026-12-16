import { Link, useNavigate } from "react-router-dom"
import { AppBar, Button, Toolbar, Typography } from "@mui/material"
import { useUser, useUserActions } from "../stores/userStore"

const Menu = () => {
  const user = useUser()
  const { logout } = useUserActions()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate("/")
  }

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Blog App
        </Typography>
        <Button color="inherit" component={Link} to="/">
          blogs
        </Button>
        <Button color="inherit" component={Link} to="/users">
          users
        </Button>
        {user ? (
          <>
            <Button color="inherit" component={Link} to="/create">
              new blog
            </Button>
            <Button color="inherit" onClick={handleLogout}>
              logout
            </Button>
          </>
        ) : (
          <Button color="inherit" component={Link} to="/login">
            login
          </Button>
        )}
      </Toolbar>
    </AppBar>
  )
}

export default Menu
