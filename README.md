# Beautiful World

一个基于 React + TypeScript + Vite 的 Web 应用。

## 技术栈

- **React 18** - UI 框架
- **TypeScript** - 类型安全
- **Vite 5** - 构建工具
- **Tailwind CSS** - 样式框架
- **Zustand** - 状态管理
- **React Router** - 路由管理
- **Framer Motion** - 动画库

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

> **注意**: 开发服务器运行在 **http://localhost:3000**  
> 端口配置在 `vite.config.ts` 中,启动前请确认服务已正常运行。

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## 项目结构

```
beautiful-world/
├── src/
│   ├── components/     # 可复用组件
│   ├── pages/         # 页面组件
│   ├── store/         # Zustand 状态管理
│   ├── types/         # TypeScript 类型定义
│   ├── utils/         # 工具函数
│   └── App.tsx        # 应用入口
├── public/            # 静态资源
├── vite.config.ts     # Vite 配置
├── tailwind.config.js # Tailwind 配置
└── tsconfig.json      # TypeScript 配置
```

## 开发规范

- 使用路径别名 `@/` 指向 `src/` 目录
- 组件使用 `.tsx` 扩展名
- 遵循 TypeScript 严格模式
