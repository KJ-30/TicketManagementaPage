<template>
  <div class="table-section">
    <div class="section-header">
      <h3 class="section-title">工单列表</h3>
      <div class="filter-info" v-if="selectedCategory">
        <a-tag color="blue" closable @close="handleClearFilter">
          分类: {{ selectedCategory }}
        </a-tag>
      </div>
    </div>
    <a-table
      :columns="columns"
      :data-source="tickets"
      :row-key="record => record.id"
      :pagination="{ pageSize: 5 }"
    >
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'priority'">
          <a-tag :color="getPriorityColor(record.priority)">
            {{ record.priority }}
          </a-tag>
        </template>
        <template v-else-if="column.key === 'status'">
          <a-tag :color="getStatusColor(record.status)">
            {{ record.status }}
          </a-tag>
        </template>
        <template v-else-if="column.key === 'action'">
          <a-popconfirm
            title="确定要删除此工单吗？"
            @confirm="handleDelete(record.id)"
          >
            <a-button type="link" danger size="small">
              删除
            </a-button>
          </a-popconfirm>
        </template>
      </template>
    </a-table>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { message } from 'ant-design-vue'
import { useTicketStore } from '../store'

const ticketStore = useTicketStore()

const tickets = computed(() => ticketStore.filteredTickets)
const selectedCategory = computed(() => ticketStore.selectedCategory)

const columns = [
  { title: 'ID', dataIndex: 'id', key: 'id', width: 60 },
  { title: '工单标题', dataIndex: 'title', key: 'title' },
  { title: '分类', dataIndex: 'category', key: 'category', width: 100 },
  { title: '优先级', dataIndex: 'priority', key: 'priority', width: 80 },
  { title: '状态', dataIndex: 'status', key: 'status', width: 90 },
  { title: '负责人', dataIndex: 'assignee', key: 'assignee', width: 80 },
  { title: '创建时间', dataIndex: 'createTime', key: 'createTime', width: 150 },
  { title: '操作', key: 'action', width: 80 }
]

const getPriorityColor = (priority) => {
  const colors = {
    '高': 'red',
    '中': 'orange',
    '低': 'green'
  }
  return colors[priority] || 'default'
}

const getStatusColor = (status) => {
  const colors = {
    '待处理': 'default',
    '处理中': 'processing',
    '已解决': 'success'
  }
  return colors[status] || 'default'
}

const handleDelete = (id) => {
  ticketStore.deleteTicket(id)
  message.success('工单已删除')
}

const handleClearFilter = () => {
  ticketStore.clearFilter()
}
</script>

<style lang="less" scoped>
.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.section-title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.filter-info {
  display: flex;
  align-items: center;
}
</style>
