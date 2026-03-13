# Ticket Management Page

这是一个基于 Vue 3 + Less + Ant Design Vue + ECharts 的工单管理与图表展示页面项目。

## 功能特性

- **登录权限控制**：用户登录认证，基于角色的权限管理
- **工单管理**：完整的工单表格展示，支持增删改查操作
- **图表联动**：使用 ECharts 实现数据可视化，支持图表与表格的联动交互
- **响应式设计**：适配不同屏幕尺寸

## 技术栈

- **Vue 3**：渐进式 JavaScript 框架，使用 Composition API
- **Vue Router**：前端路由管理
- **Pinia**：状态管理
- **Ant Design Vue**：UI 组件库
- **ECharts**：数据可视化图表库
- **Less**：CSS 预处理器
- **Axios**：HTTP 客户端

## 项目结构

```
ticket-management/
├── public/                 # 静态资源
├── src/
│   ├── api/               # API 接口
│   ├── assets/            # 静态资源
│   ├── components/        # 公共组件
│   ├── layouts/           # 布局组件
│   ├── router/            # 路由配置
│   ├── stores/            # Pinia 状态管理
│   ├── styles/            # 全局样式
│   ├── utils/             # 工具函数
│   ├── views/             # 页面视图
│   │   ├── login/         # 登录页
│   │   ├── dashboard/     # 仪表盘（图表展示）
│   │   └── ticket/        # 工单管理页
│   ├── App.vue            # 根组件
│   └── main.js            # 入口文件
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

### 构建生产环境

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## 核心功能说明

### 1. 登录权限控制

- 用户登录表单验证
- JWT Token 存储与验证
- 路由守卫实现权限拦截
- 登出功能

### 2. 工单表格

- 工单数据列表展示
- 支持分页、排序、筛选
- 删除工单功能（带确认弹窗）
- 工单状态管理

### 3. 图表联动

- 工单状态分布饼图
- 工单趋势折线图
- 图表与表格数据联动
- 点击图表筛选表格数据

## 开发规范

- 使用 Vue 3 Composition API
- 组件命名采用 PascalCase
- 使用 Less 进行样式编写
- 遵循 ESLint 代码规范

## License

MIT
