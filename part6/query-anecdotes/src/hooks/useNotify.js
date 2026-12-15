import { useContext } from "react"
import NotificationContext from "../NotificationContext"

let timeoutId

const useNotify = () => {
  const { setNotification } = useContext(NotificationContext)

  return message => {
    clearTimeout(timeoutId)
    setNotification(message)
    timeoutId = setTimeout(() => setNotification(null), 5000)
  }
}

export default useNotify
