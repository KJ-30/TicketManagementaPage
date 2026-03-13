import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useTicketStore = defineStore('ticket', () => {
  const tickets = ref([
    { id: 1, title: '系统登录异常', status: 'pending', priority: 'high', creator: '张三', createTime: '2026-03-10 10:00:00', description: '用户反馈登录时出现500错误' },
    { id: 2, title: '数据报表导出失败', status: 'processing', priority: 'medium', creator: '李四', createTime: '2026-03-11 14:30:00', description: '导出Excel文件时出现超时' },
    { id: 3, title: '页面样式错位', status: 'completed', priority: 'low', creator: '王五', createTime: '2026-03-09 09:15:00', description: '移动端导航栏显示异常' },
    { id: 4, title: '数据库连接池耗尽', status: 'pending', priority: 'high', creator: '赵六', createTime: '2026-03-12 16:45:00', description: '高峰期出现连接超时' },
    { id: 5, title: '新增用户权限配置', status: 'processing', priority: 'medium', creator: '孙七', createTime: '2026-03-12 11:20:00', description: '需要为新角色配置菜单权限' },
    { id: 6, title: '修复搜索功能Bug', status: 'completed', priority: 'medium', creator: '周八', createTime: '2026-03-08 15:00:00', description: '关键字搜索返回空结果' },
    { id: 7, title: '接口性能优化', status: 'pending', priority: 'high', creator: '吴九', createTime: '2026-03-13 08:30:00', description: '某些接口响应时间过长' },
    { id: 8, title: '更新用户文档', status: 'completed', priority: 'low', creator: '郑十', createTime: '2026-03-07 13:00:00', description: '补充新功能使用说明' },
    { id: 9, title: '支付回调异常', status: 'processing', priority: 'high', creator: '陈十一', createTime: '2026-03-13 09:45:00', description: '支付成功但状态未更新' },
    { id: 10, title: '图片上传限制调整', status: 'pending', priority: 'low', creator: '刘十二', createTime: '2026-03-12 17:30:00', description: '将上传限制从2MB提升至5MB' }
  ])

  const filterStatus = ref('')

  const filteredTickets = computed(() => {
    if (!filterStatus.value) return tickets.value
    return tickets.value.filter(t => t.status === filterStatus.value)
  })

  const statistics = computed(() => {
    const stats = {
      pending: 0,
      processing: 0,
      completed: 0,
      total: tickets.value.length
    }
    tickets.value.forEach(t => {
      if (stats[t.status] !== undefined) {
        stats[t.status]++
      }
    })
    return stats
  })

  const deleteTicket = (id) => {
    const index = tickets.value.findIndex(t => t.id === id)
    if (index > -1) {
      tickets.value.splice(index, 1)
    }
  }

  const setFilterStatus = (status) => {
    filterStatus.value = status
  }

  return {
    tickets,
    filterStatus,
    filteredTickets,
    statistics,
    deleteTicket,
    setFilterStatus
  }
})
