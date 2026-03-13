<template>
  <div class="ticket-page">
    <h2>工单管理</h2>
    
    <!-- 筛选和操作栏 -->
    <a-card class="filter-card">
      <a-space>
        <a-select
          v-model:value="ticketStore.filterStatus"
          placeholder="筛选状态"
          style="width: 120px"
          allowClear
          @change="handleFilterChange"
        >
          <a-select-option value="">全部</a-select-option>
          <a-select-option value="pending">待处理</a-select-option>
          <a-select-option value="processing">处理中</a-select-option>
          <a-select-option value="completed">已完成</a-select-option>
        </a-select>
        
        <a-input-search
          v-model:value="searchText"
          placeholder="搜索工单标题"
          style="width: 250px"
          @search="handleSearch"
        />
        
        <a-button @click="refreshData">
          <ReloadOutlined />
          刷新
        </a-button>
      </a-space>
    </a-card>
    
    <!-- 工单表格 -->
    <a-card class="table-card">
      <a-table
        :columns="columns"
        :data-source="filteredData"
        :pagination="pagination"
        :loading="loading"
        row-key="id"
        @change="handleTableChange"
      >
        <!-- 状态列 -->
        <template #bodyCell="{ column, record, text }">
          <template v-if="column.key === 'status'">
            <a-tag :color="getStatusColor(text)">
              {{ getStatusText(text) }}
            </a-tag>
          </template>
          
          <template v-if="column.key === 'priority'">
            <a-tag :color="getPriorityColor(text)">
              {{ getPriorityText(text) }}
            </a-tag>
          </template>
          
          <template v-if="column.key === 'action'">
            <a-space>
              <a-button type="link" size="small" @click="viewDetail(record)">
                查看
              </a-button>
              <a-popconfirm
                title="确定要删除该工单吗？"
                ok-text="确定"
                cancel-text="取消"
                @confirm="handleDelete(record)"
              >
                <a-button type="link" danger size="small">
                  删除
                </a-button>
              </a-popconfirm>
            </a-space>
          </template>
        </template>
      </a-table>
    </a-card>
    
    <!-- 详情弹窗 -->
    <a-modal
      v-model:open="detailModalVisible"
      title="工单详情"
      :footer="null"
      width="600px"
    >
      <a-descriptions :column="1" bordered v-if="currentTicket">
        <a-descriptions-item label="工单编号">#{{ currentTicket.id }}</a-descriptions-item>
        <a-descriptions-item label="标题">{{ currentTicket.title }}</a-descriptions-item>
        <a-descriptions-item label="状态">
          <a-tag :color="getStatusColor(currentTicket.status)">
            {{ getStatusText(currentTicket.status) }}
          </a-tag>
        </a-descriptions-item>
        <a-descriptions-item label="优先级">
          <a-tag :color="getPriorityColor(currentTicket.priority)">
            {{ getPriorityText(currentTicket.priority) }}
          </a-tag>
        </a-descriptions-item>
        <a-descriptions-item label="创建人">{{ currentTicket.creator }}</a-descriptions-item>
        <a-descriptions-item label="创建时间">{{ currentTicket.createTime }}</a-descriptions-item>
        <a-descriptions-item label="问题描述">{{ currentTicket.description }}</a-descriptions-item>
      </a-descriptions>
    </a-modal>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { message } from 'ant-design-vue'
import { useTicketStore } from '@/stores/ticket'

const ticketStore = useTicketStore()
const loading = ref(false)
const searchText = ref('')
const detailModalVisible = ref(false)
const currentTicket = ref(null)

const pagination = ref({
  current: 1,
  pageSize: 10,
  total: 0,
  showSizeChanger: true,
  showTotal: (total) => `共 ${total} 条`
})

const columns = [
  {
    title: '工单编号',
    dataIndex: 'id',
    key: 'id',
    width: 100
  },
  {
    title: '标题',
    dataIndex: 'title',
    key: 'title',
    ellipsis: true
  },
  {
    title: '状态',
    dataIndex: 'status',
    key: 'status',
    width: 100
  },
  {
    title: '优先级',
    dataIndex: 'priority',
    key: 'priority',
    width: 100
  },
  {
    title: '创建人',
    dataIndex: 'creator',
    key: 'creator',
    width: 100
  },
  {
    title: '创建时间',
    dataIndex: 'createTime',
    key: 'createTime',
    width: 180
  },
  {
    title: '操作',
    key: 'action',
    width: 150,
    fixed: 'right'
  }
]

const filteredData = computed(() => {
  let data = ticketStore.filteredTickets
  
  if (searchText.value) {
    const keyword = searchText.value.toLowerCase()
    data = data.filter(item => 
      item.title.toLowerCase().includes(keyword) ||
      item.creator.toLowerCase().includes(keyword)
    )
  }
  
  pagination.value.total = data.length
  return data
})

const getStatusColor = (status) => {
  const colorMap = {
    pending: 'warning',
    processing: 'processing',
    completed: 'success'
  }
  return colorMap[status] || 'default'
}

const getStatusText = (status) => {
  const textMap = {
    pending: '待处理',
    processing: '处理中',
    completed: '已完成'
  }
  return textMap[status] || status
}

const getPriorityColor = (priority) => {
  const colorMap = {
    high: 'red',
    medium: 'blue',
    low: 'green'
  }
  return colorMap[priority] || 'default'
}

const getPriorityText = (priority) => {
  const textMap = {
    high: '高',
    medium: '中',
    low: '低'
  }
  return textMap[priority] || priority
}

const handleFilterChange = (value) => {
  ticketStore.setFilterStatus(value || '')
}

const handleSearch = () => {
  pagination.value.current = 1
}

const refreshData = () => {
  loading.value = true
  setTimeout(() => {
    loading.value = false
    message.success('数据已刷新')
  }, 500)
}

const handleTableChange = (pag) => {
  pagination.value.current = pag.current
  pagination.value.pageSize = pag.pageSize
}

const viewDetail = (record) => {
  currentTicket.value = record
  detailModalVisible.value = true
}

const handleDelete = (record) => {
  ticketStore.deleteTicket(record.id)
  message.success('删除成功')
}

onMounted(() => {
  loading.value = true
  setTimeout(() => {
    loading.value = false
  }, 300)
})
</script>

<style lang="less" scoped>
.ticket-page {
  h2 {
    margin-bottom: 24px;
    font-size: 20px;
    font-weight: 500;
  }
}

.filter-card {
  margin-bottom: 24px;
}

.table-card {
  .ant-table-wrapper {
    margin-top: 16px;
  }
}
</style>
