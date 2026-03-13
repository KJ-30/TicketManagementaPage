<template>
  <div class="login-container">
    <div class="login-card">
      <h2 class="login-title">工单管理系统</h2>
      <a-form ref="formRef" :model="formState" :rules="rules" @finish="handleLogin" class="login-form">
        <a-form-item name="username">
          <a-input v-model:value="formState.username" size="large" placeholder="请输入用户名" :prefix="userIcon" />
        </a-form-item>
        <a-form-item name="password">
          <a-input-password v-model:value="formState.password" size="large" placeholder="请输入密码" :prefix="lockIcon" />
        </a-form-item>
        <a-form-item>
          <a-button type="primary" html-type="submit" size="large" block class="login-btn"> 登录 </a-button>
        </a-form-item>
        <div class="login-tips">提示: 用户名 admin / 密码 123456</div>
      </a-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, h } from 'vue';
import { UserOutlined, LockOutlined } from '@ant-design/icons-vue';
import { useAuthStore } from '@/stores/auth';
import { useRouter } from 'vue-router';
import { message } from 'ant-design-vue';

const router = useRouter();
const authStore = useAuthStore();
const formRef = ref();
const userIcon = () => h(UserOutlined);
const lockIcon = () => h(LockOutlined);

const formState = reactive({
  username: '',
  password: '',
});

const rules = {
  username: [{ required: true, message: '请输入用户名' }],
  password: [{ required: true, message: '请输入密码' }],
};

const handleLogin = () => {
  const success = authStore.login(formState.username, formState.password);
  if (success) {
    message.success('登录成功');
    router.push('/ticket');
  } else {
    message.error('用户名或密码错误');
  }
};
</script>

<style lang="less" scoped>
.login-container {
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.login-card {
  width: 400px;
  padding: 40px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
}

.login-title {
  text-align: center;
  margin-bottom: 30px;
  color: #1890ff;
  font-size: 28px;
  font-weight: 600;
}

.login-form {
  width: 100%;
}

.login-btn {
  margin-top: 10px;
}

.login-tips {
  text-align: center;
  color: #999;
  font-size: 14px;
}
</style>
