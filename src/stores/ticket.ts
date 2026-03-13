import { defineStore } from 'pinia'

export interface Ticket {
  id: number
  title: string
  content: string
  status: '待处理' | '处理中' | '已完成' | '已关闭'
  priority: '低' | '中' | '高'
  createTime: string
  creator: string
}

const mockTickets: Ticket[] = [
  { id: 1, title: '系统登录问题', content: '无法登录系统', status: '待处理', priority: '高', createTime: '2024-01-15 10:30:00', creator: '张三' },
  { id: 2, title: '数据导出功能异常', content: '导出Excel失败', status: '处理中', priority: '中', createTime: '2024-01-16 14:20:00', creator: '李四' },
  { id: 3, title: '页面样式调整', content: '首页按钮样式不统一', status: '已完成', priority: '低', createTime: '2024-01-17 09:15:00', creator: '王五' },
  { id: 4, title: '用户权限设置', content: '需要添加新角色权限', status: '已关闭', priority: '中', createTime: '2024-01-18 16:45:00', creator: '赵六' },
  { id: 5, title: '接口调用超时', content: '部分接口响应时间过长', status: '待处理', priority: '高', createTime: '2024-01-19 11:00:00', creator: '张三' },
]

export const useTicketStore = defineStore('ticket', {
  state: () => ({
    tickets: [...mockTickets],
  }),
  getters: {
    ticketStats: (state) => {
      const statusMap: Record<string, number> = {}
      const priorityMap: Record<string, number> = {}
      const creatorMap: Record<string, number> = {}

      state.tickets.forEach(ticket => {
        statusMap[ticket.status] = (statusMap[ticket.status] || 0) + 1
        priorityMap[ticket.priority] = (priorityMap[ticket.priority] || 0) + 1
        creatorMap[ticket.creator] = (creatorMap[ticket.creator] || 0) + 1
      })

      return {
        byStatus: statusMap,
        byPriority: priorityMap,
        byCreator: creatorMap,
        total: state.tickets.length,
      }
    },
  },
  actions: {
    deleteTicket(id: number) {
      const index = this.tickets.findIndex(t => t.id === id)
      if (index > -1) {
        this.tickets.splice(index, 1)
      }
    },
    addTicket(ticket: Omit<Ticket, 'id'>) {
      const maxId = this.tickets.length > 0 ? Math.max(...this.tickets.map(t => t.id)) : 0
      this.tickets.push({
        ...ticket,
        id: maxId + 1,
      })
    },
  },
})
