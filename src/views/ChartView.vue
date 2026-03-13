<template>
  <div class="chart-container">
    <a-row :gutter="[16, 16]">
      <a-col :span="12">
        <a-card title="工单状态分布" class="chart-card">
          <v-chart class="chart" :option="statusChartOption" @click="handleChartClick" />
        </a-card>
      </a-col>
      <a-col :span="12">
        <a-card title="工单优先级分布" class="chart-card">
          <v-chart class="chart" :option="priorityChartOption" @click="handleChartClick" />
        </a-card>
      </a-col>
      <a-col :span="24">
        <a-card title="创建人工单数量" class="chart-card">
          <v-chart class="chart" :option="creatorChartOption" @click="handleChartClick" />
        </a-card>
      </a-col>
    </a-row>
    <a-card v-if="filteredTickets.length > 0" title="筛选结果" class="filter-card" style="margin-top: 16px">
      <a-table :columns="columns" :data-source="filteredTickets" :row-key="(record) => record.id" size="small" bordered>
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
        </template>
      </a-table>
    </a-card>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useTicketStore, type Ticket } from '@/stores';

const ticketStore = useTicketStore();
const filterType = ref('');
const filterValue = ref('');

const columns = [
  { title: 'ID', dataIndex: 'id', key: 'id', width: 80 },
  { title: '标题', dataIndex: 'title', key: 'title' },
  { title: '状态', dataIndex: 'status', key: 'status', width: 120 },
  { title: '优先级', dataIndex: 'priority', key: 'priority', width: 120 },
  { title: '创建时间', dataIndex: 'createTime', key: 'createTime', width: 180 },
  { title: '创建人', dataIndex: 'creator', key: 'creator', width: 100 },
];

const getStatusColor = (status: string) => {
  const colors: Record<string, string> = {
    待处理: 'blue',
    处理中: 'orange',
    已完成: 'green',
    已关闭: 'default',
  };
  return colors[status] || 'default';
};

const getPriorityColor = (priority: string) => {
  const colors: Record<string, string> = {
    低: 'green',
    中: 'orange',
    高: 'red',
  };
  return colors[priority] || 'default';
};

const filteredTickets = computed(() => {
  if (!filterType.value || !filterValue.value) {
    return [];
  }
  return ticketStore.tickets.filter((ticket) => {
    const value = ticket[filterType.value as keyof Ticket];
    return String(value) === filterValue.value;
  });
});

const handleChartClick = (params: any) => {
  if (params.seriesName === '工单状态') {
    filterType.value = 'status';
    filterValue.value = params.name;
  } else if (params.seriesName === '工单优先级') {
    filterType.value = 'priority';
    filterValue.value = params.name;
  } else if (params.seriesName === '创建人') {
    filterType.value = 'creator';
    filterValue.value = params.name;
  }
};

const statusChartOption = computed(() => {
  const stats = ticketStore.ticketStats.byStatus;
  return {
    title: { text: '按状态统计', left: 'center' },
    tooltip: { trigger: 'item' },
    legend: { orient: 'vertical', left: 'left' },
    series: [
      {
        name: '工单状态',
        type: 'pie',
        radius: '60%',
        data: Object.keys(stats).map((key) => ({ value: stats[key], name: key })),
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)',
          },
        },
      },
    ],
    color: ['#1890ff', '#faad14', '#52c41a', '#d9d9d9'],
  };
});

const priorityChartOption = computed(() => {
  const stats = ticketStore.ticketStats.byPriority;
  return {
    title: { text: '按优先级统计', left: 'center' },
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    xAxis: { type: 'category', data: Object.keys(stats) },
    yAxis: { type: 'value' },
    series: [
      {
        name: '工单优先级',
        type: 'bar',
        data: Object.keys(stats).map((key) => stats[key]),
        itemStyle: {
          color: function (params: any) {
            const colors = ['#52c41a', '#faad14', '#ff4d4f'];
            return colors[params.dataIndex] || '#1890ff';
          },
        },
      },
    ],
  };
});

const creatorChartOption = computed(() => {
  const stats = ticketStore.ticketStats.byCreator;
  return {
    title: { text: '按创建人统计', left: 'center' },
    tooltip: { trigger: 'axis' },
    xAxis: { type: 'category', data: Object.keys(stats) },
    yAxis: { type: 'value' },
    series: [
      {
        name: '创建人',
        type: 'line',
        data: Object.keys(stats).map((key) => stats[key]),
        smooth: true,
        itemStyle: { color: '#722ed1' },
        lineStyle: { width: 3 },
      },
    ],
  };
});
</script>

<style lang="less" scoped>
.chart-container {
  .chart-card {
    height: 400px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }

  .chart {
    height: 300px;
    width: 100%;
  }

  .filter-card {
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }
}
</style>
