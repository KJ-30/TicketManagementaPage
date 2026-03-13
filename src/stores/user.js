import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore('user', () => {
  const token = ref(localStorage.getItem('token') || '')
  const userInfo = ref(JSON.parse(localStorage.getItem('userInfo') || '{}'))

  const login = async (username, password) => {
    // 模拟登录
    if (username === 'admin' && password === '123456') {
      const mockToken = 'mock-jwt-token-' + Date.now()
      const mockUserInfo = {
        id: 1,
        username: 'admin',
        nickname: '管理员',
        role: 'admin'
      }
      
      token.value = mockToken
      userInfo.value = mockUserInfo
      
      localStorage.setItem('token', mockToken)
      localStorage.setItem('userInfo', JSON.stringify(mockUserInfo))
      
      return { success: true }
    }
    return { success: false, message: '用户名或密码错误' }
  }

  const logout = () => {
    token.value = ''
    userInfo.value = {}
    localStorage.removeItem('token')
    localStorage.removeItem('userInfo')
  }

  return {
    token,
    userInfo,
    login,
    logout
  }
})
