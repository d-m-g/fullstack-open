import { useNotification } from "../stores/notificationStore"

const Notification = () => {
  const notification = useNotification()

  if (notification === null) {
    return null
  }

  return <div className={notification.type}>{notification.message}</div>
}

export default Notification
