import { create } from "zustand"
import loginService from "../services/login"
import persistentUser from "../services/persistentUser"

const useUserStore = create(set => ({
  user: persistentUser.getUser(),
  actions: {
    login: async credentials => {
      const user = await loginService.login(credentials)
      persistentUser.saveUser(user)
      set(() => ({ user }))
    },
    logout: () => {
      persistentUser.removeUser()
      set(() => ({ user: null }))
    },
  },
}))

export const useUser = () => useUserStore(state => state.user)

export const useUserActions = () => useUserStore(state => state.actions)

export default useUserStore
