<template>
  <div class="dashboard">
    <h2>数据看板</h2>
    
    <!-- 统计卡片 -->
    <a-row :gutter="16" class="stat-row">
      <a-col :span="6">
        <a-card class="stat-card" @click="handleCardClick('')">
          <Statistic
            title="总工单数"
            :value="statistics.total"
            :value-style="{ color: '#1890ff' }"
          >
            <template #prefix>
              <FileTextOutlined />
            </template>
          </Statistic>
        </a-card>
      </a-col>
      <a-col :span="6">
        <a-card class="stat-card pending" @click="handleCardClick('pending')">
          <Statistic
            title="待处理"
            :value="statistics.pending"
            :value-style="{ color: '#faad14' }"
          >
            <template #prefix>
              <ClockCircleOutlined />
            </template>
          </Statistic>
        </a-card>
      </a-col>
      <a-col :span="6">
        <a-card class="stat-card processing" @click="handleCardClick('processing')">
          <Statistic
            title="处理中"
            :value="statistics.processing"
            :value-style="{ color: '#1890ff' }"
          >
            <template #prefix>
              <SyncOutlined spin />
            </template>
          </Statistic>
        </a-card>
      </a-col>
      <a-col :span="6">
        <a-card class="stat-card completed" @click="handleCardClick('completed')">
          <Statistic
            title="已完成"
            :value="statistics.completed"
            :value-style="{ color: '#52c41a' }"
          >
            <template #prefix>
              <CheckCircleOutlined />
            </template>
          </Statistic>
        </a-card>
      </a-col>
    </a-row>
    
    <!-- 图表区域 -->
    <a-row :gutter="16" class="chart-row">
      <a-col :span="12">
        <a-card title="工单状态分布" class="chart-card">
          <v-chart
            class="chart"
            :option="pieOption"
            autoresize
            @click="handleChartClick"
          />
        </a-card>
      </a-col>
      <a-col :span="12">
        <a-card title="工单趋势（近7天）" class="chart-card">
          <v-chart
            class="chart"
            :option="lineOption"
            autoresize
          />
        </a-card>
      </a-col>
    </a-row>
    
    <!-- 快捷操作 -->
    <a-card title="快捷操作" class="action-card">
      <a-space>
        <a-button type="primary" @click="goToTickets">
          <FileTextOutlined />
          查看工单列表
        </a-button>
        <a-button @click="clearFilter">
          <ReloadOutlined />
          清除筛选
        </a-button>
      </a-space>
    </a-card>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { PieChart, LineChart } from 'echarts/charts'
import {
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent
} from 'echarts/components'
import VChart from 'vue-echarts'
import { useTicketStore } from '@/stores/ticket'
import { Statistic } from 'ant-design-vue'

use([
  CanvasRenderer,
  PieChart,
  LineChart,
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent
])

const router = useRouter()
const ticketStore = useTicketStore()

const statistics = computed(() => ticketStore.statistics)

// 饼图配置
const pieOption = computed(() => ({
  tooltip: {
    trigger: 'item',
    formatter: '{b}: {c} ({d}%)'
  },
  legend: {
    orient: 'vertical',
    left: 'left'
  },
  series: [
    {
      name: '工单状态',
      type: 'pie',
      radius: ['40%', '70%'],
      avoidLabelOverlap: false,
      itemStyle: {
        borderRadius: 10,
        borderColor: '#fff',
        borderWidth: 2
      },
      label: {
        show: true,
        formatter: '{b}: {c}'
      },
      data: [
        { 
          value: statistics.value.pending, 
          name: '待处理',
          itemStyle: { color: '#faad14' },
          status: 'pending'
        },
        { 
          value: statistics.value.processing, 
          name: '处理中',
          itemStyle: { color: '#1890ff' },
          status: 'processing'
        },
        { 
          value: statistics.value.completed, 
          name: '已完成',
          itemStyle: { color: '#52c41a' },
          status: 'completed'
        }
      ]
    }
  ]
}))

// 折线图配置
const lineOption = computed(() => {
  const days = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
  const pendingData = [3, 4, 5, 4, 6, 3, statistics.value.pending]
  const processingData = [2, 3, 2, 4, 3, 2, statistics.value.processing]
  const completedData = [5, 4, 6, 5, 4, 3, statistics.value.completed]
  
  return {
    tooltip: {
      trigger: 'axis'
    },
    legend: {
      data: ['待处理', '处理中', '已完成']
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: days
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        name: '待处理',
        type: 'line',
        smooth: true,
        data: pendingData,
        itemStyle: { color: '#faad14' },
        areaStyle: {
          color: 'rgba(250, 173, 20, 0.1)'
        }
      },
      {
        name: '处理中',
        type: 'line',
        smooth: true,
        data: processingData,
        itemStyle: { color: '#1890ff' },
        areaStyle: {
          color: 'rgba(24, 144, 255, 0.1)'
        }
      },
      {
        name: '已完成',
        type: 'line',
        smooth: true,
        data: completedData,
        itemStyle: { color: '#52c41a' },
        areaStyle: {
          color: 'rgba(82, 196, 26, 0.1)'
        }
      }
    ]
  }
})

const handleCardClick = (status) => {
  ticketStore.setFilterStatus(status)
  router.push('/tickets')
}

const handleChartClick = (params) => {
  if (params.data && params.data.status) {
    ticketStore.setFilterStatus(params.data.status)
    router.push('/tickets')
  }
}

const goToTickets = () => {
  router.push('/tickets')
}

const clearFilter = () => {
  ticketStore.setFilterStatus('')
}
</script>

<style lang="less" scoped>
.dashboard {
  h2 {
    margin-bottom: 24px;
    font-size: 20px;
    font-weight: 500;
  }
}

.stat-row {
  margin-bottom: 24px;
}

.stat-card {
  cursor: pointer;
  transition: all 0.3s;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }
  
  &.pending:hover {
    border-color: #faad14;
  }
  
  &.processing:hover {
    border-color: #1890ff;
  }
  
  &.completed:hover {
    border-color: #52c41a;
  }
}

.chart-row {
  margin-bottom: 24px;
}

.chart-card {
  .chart {
    height: 300px;
  }
}

.action-card {
  margin-top: 24px;
}
</style>
