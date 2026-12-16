import { useNavigate } from "react-router-dom"
import { useField } from "../hooks"
import { useNotificationActions } from "../stores/notificationStore"
import { useUserActions } from "../stores/userStore"

const LoginForm = () => {
  const { reset: resetUsername, ...username } = useField("text")
  const { reset: resetPassword, ...password } = useField("password")
  const { login } = useUserActions()
  const { notify } = useNotificationActions()
  const navigate = useNavigate()

  const handleLogin = async event => {
    event.preventDefault()

    try {
      await login({ username: username.value, password: password.value })
      resetUsername()
      resetPassword()
      navigate("/")
    } catch {
      notify("wrong username or password", "error")
    }
  }

  return (
    <div>
      <h2>Log in to application</h2>
      <form onSubmit={handleLogin}>
        <div>
          <label>
            username
            <input {...username} />
          </label>
        </div>
        <div>
          <label>
            password
            <input {...password} />
          </label>
        </div>
        <button type="submit">login</button>
      </form>
    </div>
  )
}

export default LoginForm
