# Ticket Management Page

工单管理与图表展示页面，基于 Vue 3 + TypeScript + Ant Design Vue + ECharts 开发。

## 功能特性

### 1. 登录权限控制

- 账号密码登录验证
- 路由权限拦截（未登录自动跳转登录页）
- 登录状态持久化（localStorage存储）
- 测试账号：admin / 123456

### 2. 工单表格管理

- 工单列表展示（ID、标题、状态、优先级、创建时间、创建人）
- 状态标签：待处理(蓝)、处理中(橙)、已完成(绿)、已关闭(灰)
- 优先级标签：低(绿)、中(橙)、高(红)
- 操作功能：查看详情、删除工单
- 新增工单：支持创建新工单

### 3. 图表展示与联动

- **饼图**：工单状态分布统计
- **柱状图**：工单优先级分布统计
- **折线图**：创建人工单数量统计
- **图表联动**：点击图表区域，下方展示对应筛选结果

## 技术栈

- Vue 3 (Composition API)
- TypeScript
- Vite
- Pinia (状态管理)
- Vue Router
- Ant Design Vue 4.x
- ECharts 5.x
- Less

## 安装运行

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

## 项目结构

```
src/
├── main.ts                 # 项目入口
├── App.vue                 # 根组件
├── router/
│   └── index.ts            # 路由配置
├── stores/
│   ├── auth.ts             # 认证状态管理
│   ├── ticket.ts           # 工单状态管理
│   └── index.ts
└── views/
    ├── LoginView.vue       # 登录页面
    ├── LayoutView.vue      # 主布局
    ├── TicketView.vue      # 工单管理
    └── ChartView.vue       # 图表展示
```
