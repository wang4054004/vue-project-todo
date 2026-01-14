# Vue项目笔记应用

一个基于Vue 3 + TypeScript开发的现代化笔记管理应用，支持笔记的增删改查、搜索、双列布局等功能。

## 📋 项目概述

本项目是一个功能完整的笔记管理应用，采用现代化前端技术栈开发，具有以下特点：

- 响应式双列布局，自动平衡左右列高度
- 支持笔记的添加、编辑、删除、搜索功能
- 本地数据存储，使用JSON Server模拟REST API
- 现代化UI设计，采用Vant组件库
- 完整的TypeScript类型支持
- 代码规范和格式化工具集成

## 🛠 技术栈

- **前端框架**: Vue 3.5.26 (Composition API)
- **构建工具**: Vite 7.3.0
- **路由管理**: Vue Router 4.6.4
- **状态管理**: Pinia 3.0.4
- **HTTP客户端**: Axios 1.13.2
- **UI组件库**: Vant 4.9.22
- **CSS预处理器**: Sass
- **类型检查**: TypeScript 5.9.3
- **代码质量**: ESLint + Prettier
- **数据模拟**: JSON Server 1.0.0-beta.3

## 🚀 快速开始

### 环境要求

- Node.js: ^20.19.0 || >=22.12.0
- npm 或 yarn 或 pnpm

### 安装步骤

1. **克隆项目**

```bash
git clone <项目地址>
cd vue-project-todo
```

2. **安装依赖**

```bash
npm install
```

3. **启动开发服务器**

```bash
npm run dev
```

应用将在 `http://localhost:5173` 启动

4. **启动JSON Server**

```bash
npx json-server --watch db.json --port 3000
```

API服务将在 `http://localhost:3000` 启动

## 📁 项目结构

```
src/
├── api/              # API请求封装
│   ├── index.ts      # API配置
│   └── note.ts       # 笔记相关API
├── assets/           # 静态资源
│   ├── base.css      # 基础样式
│   ├── logo.svg      # 项目Logo
│   └── main.css      # 主样式
├── components/       # 通用组件
│   └── icons/        # 图标组件
├── router/           # 路由配置
│   └── index.ts      # 路由定义
├── stores/           # 状态管理
│   ├── counter.ts    # 计数器示例
│   └── node.ts       # 笔记状态管理
├── types/            # TypeScript类型定义
│   └── Node.ts       # 笔记相关类型
├── views/            # 页面视图
│   ├── AddView.vue   # 添加笔记页面
│   ├── ListView.vue  # 笔记列表页面
│   └── UpdateView.vue # 更新笔记页面
├── App.vue           # 根组件
└── main.ts           # 入口文件
```

## 🎯 功能特性

### 1. 笔记列表

- 双列布局展示所有笔记
- 自动平衡左右列高度
- 支持点击笔记进入编辑页面
- 响应式设计，适配不同屏幕尺寸

### 2. 添加笔记

- 提供表单用于创建新笔记
- 支持标题和内容输入
- 自动记录创建时间

### 3. 编辑笔记

- 加载现有笔记内容
- 支持修改标题和内容
- 保存修改到数据源

### 4. 搜索功能

- 支持按标题搜索笔记
- 实时过滤搜索结果
- 提供清空搜索功能

### 5. 数据管理

- 使用JSON Server模拟REST API
- 支持笔记的CRUD操作
- 本地数据持久化存储

## 🔌 API接口

### 笔记相关接口

| 方法   | URL          | 描述         |
| ------ | ------------ | ------------ |
| GET    | `/notes`     | 获取所有笔记 |
| GET    | `/notes/:id` | 获取单个笔记 |
| POST   | `/notes`     | 创建新笔记   |
| PUT    | `/notes/:id` | 更新笔记     |
| DELETE | `/notes/:id` | 删除笔记     |

### 数据格式

```json
{
  "id": "1",
  "title": "Vue.js基础",
  "content": "Vue.js是一套用于构建用户界面的渐进式框架。",
  "dates": "2023-01-01"
}
```

## 📝 开发说明

### 代码规范

- 使用ESLint进行代码检查
- 使用Prettier进行代码格式化
- 遵循TypeScript类型规范

### 脚本命令

```bash
# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 类型检查
npm run type-check

# 代码检查和修复
npm run lint

# 格式化代码
npm run format

# 预览生产版本
npm run preview
```

### 开发流程

1. 创建或修改组件
2. 编写TypeScript类型定义
3. 实现API接口调用
4. 使用Pinia管理状态
5. 编写单元测试（可选）
6. 提交代码前运行lint和type-check

## 📦 构建和部署

### 构建生产版本

```bash
npm run build
```

构建后的文件将输出到 `dist` 目录

### 部署

1. 将 `dist` 目录上传到服务器
2. 配置Web服务器（如Nginx、Apache）
3. 确保服务器支持SPA路由（需配置fallback规则）

## 🤝 贡献

1. Fork 项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📄 许可证

本项目采用MIT许可证

## 📞 联系方式

如有问题或建议，请联系：

- 项目地址：<项目仓库地址>
- 开发者：<开发者信息>

## 📊 项目状态

- ✅ 基础功能完成
- ✅ 双列布局实现
- ✅ 搜索功能实现
- ✅ 响应式设计
- ✅ TypeScript支持
- ✅ 代码规范集成

---

**感谢使用Vue项目笔记应用！** 🎉
