import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { getToken, setToken, getUser, setUser, logout as authLogout, isAuthenticated } from '../utils/auth'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(getToken())
  const user = ref(getUser())

  const isLoggedIn = computed(() => !!token.value && isAuthenticated())

  function login(loginData) {
    const mockToken = 'mock_token_' + Date.now()
    const mockUser = {
      username: loginData.username,
      role: 'admin'
    }
    
    token.value = mockToken
    user.value = mockUser
    setToken(mockToken)
    setUser(mockUser)
    
    return { success: true }
  }

  function logout() {
    token.value = null
    user.value = null
    authLogout()
  }

  return {
    token,
    user,
    isLoggedIn,
    login,
    logout
  }
})

export const useTicketStore = defineStore('ticket', () => {
  const tickets = ref([
    { id: 1, title: '系统登录问题', category: '技术支持', priority: '高', status: '处理中', createTime: '2024-01-15 09:30', assignee: '张三' },
    { id: 2, title: '密码重置申请', category: '账户管理', priority: '中', status: '待处理', createTime: '2024-01-15 10:15', assignee: '李四' },
    { id: 3, title: '报表导出失败', category: '技术支持', priority: '高', status: '已解决', createTime: '2024-01-14 14:20', assignee: '王五' },
    { id: 4, title: '权限申请', category: '账户管理', priority: '低', status: '待处理', createTime: '2024-01-14 16:45', assignee: '张三' },
    { id: 5, title: '数据同步异常', category: '技术支持', priority: '高', status: '处理中', createTime: '2024-01-13 11:00', assignee: '李四' },
    { id: 6, title: '界面显示问题', category: '技术支持', priority: '中', status: '已解决', createTime: '2024-01-13 15:30', assignee: '王五' },
    { id: 7, title: '新员工账号开通', category: '账户管理', priority: '中', status: '已解决', createTime: '2024-01-12 09:00', assignee: '张三' },
    { id: 8, title: 'API接口超时', category: '技术支持', priority: '高', status: '待处理', createTime: '2024-01-12 14:00', assignee: '李四' },
  ])

  const selectedCategory = ref(null)

  const filteredTickets = computed(() => {
    if (!selectedCategory.value) {
      return tickets.value
    }
    return tickets.value.filter(t => t.category === selectedCategory.value)
  })

  const categoryStats = computed(() => {
    const stats = {}
    tickets.value.forEach(t => {
      stats[t.category] = (stats[t.category] || 0) + 1
    })
    return stats
  })

  const statusStats = computed(() => {
    const stats = {}
    tickets.value.forEach(t => {
      stats[t.status] = (stats[t.status] || 0) + 1
    })
    return stats
  })

  const priorityStats = computed(() => {
    const stats = {}
    tickets.value.forEach(t => {
      stats[t.priority] = (stats[t.priority] || 0) + 1
    })
    return stats
  })

  function deleteTicket(id) {
    const index = tickets.value.findIndex(t => t.id === id)
    if (index > -1) {
      tickets.value.splice(index, 1)
    }
  }

  function filterByCategory(category) {
    selectedCategory.value = category
  }

  function clearFilter() {
    selectedCategory.value = null
  }

  return {
    tickets,
    filteredTickets,
    selectedCategory,
    categoryStats,
    statusStats,
    priorityStats,
    deleteTicket,
    filterByCategory,
    clearFilter
  }
})
