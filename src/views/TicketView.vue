<template>
  <div class="ticket-container">
    <a-card title="工单列表" class="ticket-card">
      <template #extra>
        <a-button type="primary" @click="showAddModal">
          <PlusOutlined /> 新增工单
        </a-button>
      </template>
      <a-table
        :columns="columns"
        :data-source="ticketStore.tickets"
        :row-key="(record) => record.id"
        bordered
      >
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'status'">
            <a-tag :color="getStatusColor(record.status)">
              {{ record.status }}
            </a-tag>
          </template>
          <template v-else-if="column.key === 'priority'">
            <a-tag :color="getPriorityColor(record.priority)">
              {{ record.priority }}
            </a-tag>
          </template>
          <template v-else-if="column.key === 'action'">
            <a-button type="primary" size="small" @click="handleView(record)">
              查看
            </a-button>
            <a-popconfirm
              title="确定删除该工单吗?"
              @confirm="handleDelete(record.id)"
            >
              <a-button type="primary" danger size="small" style="margin-left: 8px">
                删除
              </a-button>
            </a-popconfirm>
          </template>
        </template>
      </a-table>
    </a-card>

    <a-modal
      v-model:open="addModalVisible"
      title="新增工单"
      @ok="handleAdd"
      @cancel="addModalVisible = false"
    >
      <a-form :model="newTicket" layout="vertical">
        <a-form-item label="标题" required>
          <a-input v-model:value="newTicket.title" placeholder="请输入工单标题" />
        </a-form-item>
        <a-form-item label="内容" required>
          <a-textarea v-model:value="newTicket.content" placeholder="请输入工单内容" :rows="4" />
        </a-form-item>
        <a-row :gutter="16">
          <a-col :span="12">
            <a-form-item label="状态" required>
              <a-select v-model:value="newTicket.status" placeholder="请选择状态" style="width: 100%">
                <a-select-option value="待处理">待处理</a-select-option>
                <a-select-option value="处理中">处理中</a-select-option>
                <a-select-option value="已完成">已完成</a-select-option>
                <a-select-option value="已关闭">已关闭</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item label="优先级" required>
              <a-select v-model:value="newTicket.priority" placeholder="请选择优先级" style="width: 100%">
                <a-select-option value="低">低</a-select-option>
                <a-select-option value="中">中</a-select-option>
                <a-select-option value="高">高</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>
    </a-modal>

    <a-modal v-model:open="viewModalVisible" title="工单详情" :footer="null">
      <a-descriptions :column="2" bordered>
        <a-descriptions-item label="ID">{{ currentTicket.id }}</a-descriptions-item>
        <a-descriptions-item label="标题">{{ currentTicket.title }}</a-descriptions-item>
        <a-descriptions-item label="状态">
          <a-tag :color="getStatusColor(currentTicket.status)">
            {{ currentTicket.status }}
          </a-tag>
        </a-descriptions-item>
        <a-descriptions-item label="优先级">
          <a-tag :color="getPriorityColor(currentTicket.priority)">
            {{ currentTicket.priority }}
          </a-tag>
        </a-descriptions-item>
        <a-descriptions-item label="创建时间">{{ currentTicket.createTime }}</a-descriptions-item>
        <a-descriptions-item label="创建人">{{ currentTicket.creator }}</a-descriptions-item>
        <a-descriptions-item label="内容" :span="2">{{ currentTicket.content }}</a-descriptions-item>
      </a-descriptions>
    </a-modal>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { PlusOutlined } from '@ant-design/icons-vue'
import { useTicketStore, type Ticket } from '@/stores'
import { message } from 'ant-design-vue'

const ticketStore = useTicketStore()

const addModalVisible = ref(false)
const viewModalVisible = ref(false)
const currentTicket = ref<Ticket>({} as Ticket)

const newTicket = reactive<Omit<Ticket, 'id'>>({
  title: '',
  content: '',
  status: '待处理',
  priority: '中',
  createTime: new Date().toLocaleString(),
  creator: 'admin',
})

const columns = [
  { title: 'ID', dataIndex: 'id', key: 'id', width: 80 },
  { title: '标题', dataIndex: 'title', key: 'title' },
  { title: '状态', dataIndex: 'status', key: 'status', width: 120 },
  { title: '优先级', dataIndex: 'priority', key: 'priority', width: 120 },
  { title: '创建时间', dataIndex: 'createTime', key: 'createTime', width: 180 },
  { title: '创建人', dataIndex: 'creator', key: 'creator', width: 100 },
  { title: '操作', key: 'action', width: 180, fixed: 'right' },
]

const getStatusColor = (status: string) => {
  const colors: Record<string, string> = {
    '待处理': 'blue',
    '处理中': 'orange',
    '已完成': 'green',
    '已关闭': 'default',
  }
  return colors[status] || 'default'
}

const getPriorityColor = (priority: string) => {
  const colors: Record<string, string> = {
    '低': 'green',
    '中': 'orange',
    '高': 'red',
  }
  return colors[priority] || 'default'
}

const showAddModal = () => {
  newTicket.title = ''
  newTicket.content = ''
  newTicket.createTime = new Date().toLocaleString()
  addModalVisible.value = true
}

const handleAdd = () => {
  if (!newTicket.title || !newTicket.content) {
    message.warning('请填写完整信息')
    return
  }
  ticketStore.addTicket({ ...newTicket })
  message.success('新增成功')
  addModalVisible.value = false
}

const handleView = (ticket: Ticket) => {
  currentTicket.value = { ...ticket }
  viewModalVisible.value = true
}

const handleDelete = (id: number) => {
  ticketStore.deleteTicket(id)
  message.success('删除成功')
}
</script>

<style lang="less" scoped>
.ticket-container {
  .ticket-card {
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }
}
</style>
