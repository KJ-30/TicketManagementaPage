import { defineStore } from 'pinia'

export interface UserInfo {
  username: string
  avatar?: string
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    userInfo: null as UserInfo | null,
    isAuthenticated: false,
  }),
  actions: {
    login(username: string, password: string) {
      if (username === 'admin' && password === '123456') {
        this.userInfo = { username }
        this.isAuthenticated = true
        localStorage.setItem('isAuthenticated', 'true')
        localStorage.setItem('userInfo', JSON.stringify(this.userInfo))
        return true
      }
      return false
    },
    logout() {
      this.userInfo = null
      this.isAuthenticated = false
      localStorage.removeItem('isAuthenticated')
      localStorage.removeItem('userInfo')
    },
    initAuth() {
      const isAuth = localStorage.getItem('isAuthenticated')
      const userInfoStr = localStorage.getItem('userInfo')
      if (isAuth === 'true' && userInfoStr) {
        this.isAuthenticated = true
        this.userInfo = JSON.parse(userInfoStr)
      }
    },
  },
})
