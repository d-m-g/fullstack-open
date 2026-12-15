import { Button, Input } from "./styles"

const LoginForm = ({
  handleSubmit,
  handleUsernameChange,
  handlePasswordChange,
  username,
  password,
}) => (
  <div>
    <h2>Log in to application</h2>
    <form onSubmit={handleSubmit}>
      <div>
        <label>
          username
          <Input
            type="text"
            value={username}
            onChange={handleUsernameChange}
          />
        </label>
      </div>
      <div>
        <label>
          password
          <Input
            type="password"
            value={password}
            onChange={handlePasswordChange}
          />
        </label>
      </div>
      <Button type="submit">login</Button>
    </form>
  </div>
)

export default LoginForm
