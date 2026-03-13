<template>
  <div class="chart-section">
    <h3 class="section-title">数据统计图表（点击图表可筛选表格数据）</h3>
    <div class="chart-container">
      <div class="chart-item">
        <div ref="categoryChartRef" style="width: 100%; height: 100%;"></div>
      </div>
      <div class="chart-item">
        <div ref="statusChartRef" style="width: 100%; height: 100%;"></div>
      </div>
      <div class="chart-item">
        <div ref="priorityChartRef" style="width: 100%; height: 100%;"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch, computed } from 'vue'
import * as echarts from 'echarts'
import { useTicketStore } from '../store'

const ticketStore = useTicketStore()

const categoryChartRef = ref(null)
const statusChartRef = ref(null)
const priorityChartRef = ref(null)

let categoryChart = null
let statusChart = null
let priorityChart = null

const categoryStats = computed(() => ticketStore.categoryStats)
const statusStats = computed(() => ticketStore.statusStats)
const priorityStats = computed(() => ticketStore.priorityStats)
const selectedCategory = computed(() => ticketStore.selectedCategory)

const initCategoryChart = () => {
  if (!categoryChartRef.value) return
  
  categoryChart = echarts.init(categoryChartRef.value)
  
  const data = Object.entries(categoryStats.value).map(([name, value]) => ({
    name,
    value
  }))

  const option = {
    title: {
      text: '工单分类统计',
      left: 'center',
      textStyle: { fontSize: 14 }
    },
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c} ({d}%)'
    },
    series: [{
      type: 'pie',
      radius: ['40%', '70%'],
      center: ['50%', '55%'],
      data,
      emphasis: {
        itemStyle: {
          shadowBlur: 10,
          shadowOffsetX: 0,
          shadowColor: 'rgba(0, 0, 0, 0.5)'
        }
      },
      label: {
        show: true,
        formatter: '{b}\n{c}个'
      }
    }]
  }

  categoryChart.setOption(option)

  categoryChart.on('click', (params) => {
    ticketStore.filterByCategory(params.name)
  })
}

const initStatusChart = () => {
  if (!statusChartRef.value) return
  
  statusChart = echarts.init(statusChartRef.value)
  
  const data = Object.entries(statusStats.value)
  const xData = data.map(item => item[0])
  const yData = data.map(item => item[1])

  const option = {
    title: {
      text: '工单状态分布',
      left: 'center',
      textStyle: { fontSize: 14 }
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: '20%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: xData,
      axisLabel: { interval: 0 }
    },
    yAxis: {
      type: 'value',
      minInterval: 1
    },
    series: [{
      type: 'bar',
      data: yData,
      itemStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: '#1890ff' },
          { offset: 1, color: '#69c0ff' }
        ])
      },
      barWidth: '50%'
    }]
  }

  statusChart.setOption(option)
}

const initPriorityChart = () => {
  if (!priorityChartRef.value) return
  
  priorityChart = echarts.init(priorityChartRef.value)
  
  const priorityOrder = ['高', '中', '低']
  const colors = {
    '高': '#ff4d4f',
    '中': '#faad14',
    '低': '#52c41a'
  }
  
  const data = priorityOrder.map(name => ({
    name,
    value: priorityStats.value[name] || 0
  }))

  const option = {
    title: {
      text: '优先级分布',
      left: 'center',
      textStyle: { fontSize: 14 }
    },
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c}个'
    },
    series: [{
      type: 'pie',
      radius: '65%',
      center: ['50%', '55%'],
      data,
      itemStyle: {
        color: (params) => colors[params.name]
      },
      label: {
        show: true,
        formatter: '{b}\n{c}个'
      },
      emphasis: {
        itemStyle: {
          shadowBlur: 10,
          shadowOffsetX: 0,
          shadowColor: 'rgba(0, 0, 0, 0.5)'
        }
      }
    }]
  }

  priorityChart.setOption(option)
}

const handleResize = () => {
  categoryChart?.resize()
  statusChart?.resize()
  priorityChart?.resize()
}

const updateCharts = () => {
  if (categoryChart) {
    const data = Object.entries(categoryStats.value).map(([name, value]) => ({
      name,
      value
    }))
    categoryChart.setOption({
      series: [{ data }]
    })
  }

  if (statusChart) {
    const data = Object.entries(statusStats.value)
    const xData = data.map(item => item[0])
    const yData = data.map(item => item[1])
    statusChart.setOption({
      xAxis: { data: xData },
      series: [{ data: yData }]
    })
  }

  if (priorityChart) {
    const priorityOrder = ['高', '中', '低']
    const colors = {
      '高': '#ff4d4f',
      '中': '#faad14',
      '低': '#52c41a'
    }
    const data = priorityOrder.map(name => ({
      name,
      value: priorityStats.value[name] || 0
    }))
    priorityChart.setOption({
      series: [{ data }]
    })
  }
}

watch([categoryStats, statusStats, priorityStats], updateCharts, { deep: true })

onMounted(() => {
  initCategoryChart()
  initStatusChart()
  initPriorityChart()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  categoryChart?.dispose()
  statusChart?.dispose()
  priorityChart?.dispose()
})
</script>

<style lang="less" scoped>
.section-title {
  margin: 0 0 16px 0;
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.chart-container {
  display: flex;
  gap: 24px;
  flex-wrap: wrap;

  .chart-item {
    flex: 1;
    min-width: 280px;
    height: 280px;
    border: 1px solid #f0f0f0;
    border-radius: 8px;
    padding: 12px;
  }
}
</style>
