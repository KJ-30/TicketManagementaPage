# 工单管理系统 (Ticket Management System)

一个基于 Vue 3 的工单管理与数据可视化系统，支持登录权限控制、工单表格管理和图表联动展示。

## 技术栈

- **Vue 3** - 渐进式 JavaScript 框架
- **Vue Router 4** - 官方路由管理器
- **Pinia** - 新一代状态管理工具
- **Ant Design Vue 4** - 企业级 UI 组件库
- **ECharts 5** - 数据可视化图表库
- **Less** - CSS 预处理器
- **Vite 5** - 下一代前端构建工具

## 功能特性

### 1. 登录权限控制

- 用户登录认证
- 路由守卫保护页面
- Token 持久化存储
- 自动登录状态检测

### 2. 工单表格管理

- 工单列表展示（支持分页）
- 工单删除功能（带二次确认）
- 优先级/状态标签可视化
- 分类筛选功能

### 3. 图表联动展示

- **分类统计饼图** - 点击可筛选对应分类的工单
- **状态分布柱状图** - 展示各状态工单数量
- **优先级分布饼图** - 展示各优先级工单占比
- 数据实时更新（删除工单后图表自动刷新）

## 项目结构

```
TicketManagementaPage-glm/
├── public/
│   └── index.html              # HTML 入口文件
├── src/
│   ├── components/
│   │   ├── ChartPanel.vue      # 图表面板组件
│   │   ├── LoginForm.vue       # 登录表单组件
│   │   └── TicketTable.vue     # 工单表格组件
│   ├── router/
│   │   └── index.js            # 路由配置
│   ├── store/
│   │   └── index.js            # Pinia 状态管理
│   ├── styles/
│   │   └── global.less         # 全局样式
│   ├── utils/
│   │   └── auth.js             # 认证工具函数
│   ├── views/
│   │   └── Dashboard.vue       # 主页面
│   ├── App.vue                 # 根组件
│   └── main.js                 # 入口文件
├── package.json                # 项目配置
└── vite.config.js              # Vite 配置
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

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 使用说明

1. **登录**：访问 `http://localhost:5173`，输入任意用户名和密码即可登录
2. **查看工单**：登录后可查看工单列表和统计图表
3. **筛选数据**：点击"分类统计"饼图的某个分类，表格会自动筛选显示该分类的工单
4. **删除工单**：点击表格中的"删除"按钮，确认后删除工单，图表数据实时更新
5. **退出登录**：点击右上角"退出登录"按钮

## 默认工单数据

系统预置了 8 条模拟工单数据，包含以下字段：

| 字段       | 说明                         |
| ---------- | ---------------------------- |
| id         | 工单编号                     |
| title      | 工单标题                     |
| category   | 分类（技术支持/账户管理）    |
| priority   | 优先级（高/中/低）           |
| status     | 状态（待处理/处理中/已解决） |
| assignee   | 负责人                       |
| createTime | 创建时间                     |

## 浏览器支持

- Chrome >= 87
- Firefox >= 78
- Safari >= 14
- Edge >= 88

## 许可证

MIT License
