import styled from "styled-components"

const Message = styled.div`
  padding: 1em;
  margin-bottom: 1em;
  border-radius: 4px;
  color: ${props => (props.$type === "error" ? "#c62828" : "#2e7d32")};
  background: ${props => (props.$type === "error" ? "#fdecea" : "#edf7ed")};
`

const Notification = ({ notification }) => {
  if (notification === null) {
    return null
  }

  return (
    <Message $type={notification.type}>{notification.message}</Message>
  )
}

export default Notification
