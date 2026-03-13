<template>
  <div class="dashboard-container">
    <header class="dashboard-header">
      <h1 class="header-title">工单管理系统</h1>
      <div class="header-right">
        <span class="user-info">
          <UserOutlined />
          {{ authStore.user?.username }}
        </span>
        <a-button type="link" @click="handleLogout">
          <LogoutOutlined />
          退出登录
        </a-button>
      </div>
    </header>
    <main class="dashboard-content">
      <ChartPanel />
      <TicketTable />
    </main>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { message } from 'ant-design-vue'
import { UserOutlined, LogoutOutlined } from '@ant-design/icons-vue'
import { useAuthStore } from '../store'
import ChartPanel from '../components/ChartPanel.vue'
import TicketTable from '../components/TicketTable.vue'

const router = useRouter()
const authStore = useAuthStore()

const handleLogout = () => {
  authStore.logout()
  message.success('已退出登录')
  router.push('/login')
}
</script>

<style lang="less" scoped>
.dashboard-container {
  min-height: 100vh;
  background: #f0f2f5;
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 24px;
  height: 64px;
  background: #fff;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-title {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  color: #1890ff;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #666;
}

.dashboard-content {
  padding: 24px;
  max-width: 1400px;
  margin: 0 auto;
}
</style>
