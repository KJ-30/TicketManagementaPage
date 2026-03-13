<template>
  <a-layout class="layout">
    <a-layout-header class="header">
      <div class="logo">工单管理系统</div>
      <a-menu
        v-model:selectedKeys="selectedKeys"
        theme="dark"
        mode="horizontal"
        @click="handleMenuClick"
      >
        <a-menu-item key="ticket">
          <template #icon><FileTextOutlined /></template>
          工单管理
        </a-menu-item>
        <a-menu-item key="chart">
          <template #icon><BarChartOutlined /></template>
          图表展示
        </a-menu-item>
      </a-menu>
      <div class="user-info">
        <span class="username">{{ authStore.userInfo?.username }}</span>
        <a-button type="text" class="logout-btn" @click="handleLogout">
          <LogoutOutlined /> 退出
        </a-button>
      </div>
    </a-layout-header>
    <a-layout-content class="content">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </a-layout-content>
  </a-layout>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { FileTextOutlined, BarChartOutlined, LogoutOutlined } from '@ant-design/icons-vue'
import { useAuthStore } from '@/stores'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const selectedKeys = ref<string[]>(['ticket'])

onMounted(() => {
  selectedKeys.value = [route.name as string]
  authStore.initAuth()
})

const handleMenuClick = ({ key }: { key: string }) => {
  router.push(`/${key}`)
}

const handleLogout = () => {
  authStore.logout()
  router.push('/login')
}
</script>

<style lang="less" scoped>
.layout {
  min-height: 100vh;
}

.header {
  display: flex;
  align-items: center;
  padding: 0 24px;
  background: #001529;

  .logo {
    color: white;
    font-size: 20px;
    font-weight: 600;
    margin-right: 40px;
  }

  :deep(.ant-menu) {
    flex: 1;
    background: transparent;
    border-bottom: none;
  }

  .user-info {
    display: flex;
    align-items: center;
    color: white;

    .username {
      margin-right: 16px;
    }

    .logout-btn {
      color: white;
    }
  }
}

.content {
  padding: 24px;
  background: #f0f2f5;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(10px);
}

.fade-enter-active,
.fade-leave-active {
  transition: all 0.3s ease;
}
</style>
