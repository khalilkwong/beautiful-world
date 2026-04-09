# Beautiful World - 开发任务清单

> 根据 project-specs/beautiful-world-setup.md 规格说明生成  
> 创建时间: 2026-04-08  
> 状态: Phase 1 (MVP) 开发中

---

## 技术栈决策

### 前端
- **框架**: React 18 + TypeScript
- **构建工具**: Vite
- **样式**: TailwindCSS
- **动画**: Framer Motion
- **状态管理**: Zustand
- **路由**: React Router v6
- **图片压缩**: browser-image-compression

### 架构模式
- **Phase 1 MVP**: 纯前端，使用 localStorage 本地存储
- **Phase 2**: 添加后端同步（预留接口设计）

---

## Phase 1: MVP 任务清单

### [ ] 任务 1: 项目初始化与基础架构

**规格引用**: 技术栈建议 - React 18 + TypeScript + Vite + TailwindCSS

**具体任务**:
1. 使用 Vite 创建 React + TypeScript 项目
2. 安装依赖: tailwindcss, framer-motion, zustand, react-router-dom, browser-image-compression
3. 配置 TailwindCSS（自定义主题色: 珊瑚橙 #FF6B6B, 米白 #FFF8F0 等）
4. 设置项目目录结构:
   ```
   src/
   ├── components/     # UI 组件
   ├── pages/          # 页面组件
   ├── store/          # Zustand 状态管理
   ├── hooks/          # 自定义 hooks
   ├── utils/          # 工具函数
   ├── types/          # TypeScript 类型定义
   ├── assets/         # 静态资源
   └── styles/         # 全局样式
   ```
5. 创建基础布局组件 (Layout, Header, BottomNav)
6. 配置路由 (/home, /camera, /gallery, /profile)

**验收标准**:
- [ ] 项目成功启动，无编译错误
- [ ] TailwindCSS 主题色生效
- [ ] 路由导航正常工作
- [ ] 移动端视口配置正确

---

### [ ] 任务 2: 每日任务系统

**规格引用**: 核心功能模块 1 - 每日任务系统

**具体任务**:
1. 创建任务数据模型 (types/task.ts):
   ```typescript
   interface DailyTask {
     id: string;
     date: string;           // YYYY-MM-DD
     title: string;          // 如"白色的猫"
     description: string;    // 描述文案
     colorTag: string;       // 颜色标签
     emotionTag: string;     // 情感标签
     inspiration: string;    // 灵感提示文案
   }
   ```
2. 创建任务生成器 (utils/taskGenerator.ts):
   - 预设任务池（至少 30 个任务）
   - 基于日期种子生成，确保同一天所有用户看到相同任务
   - 每日 0:00 自动切换
3. 创建今日任务展示组件 (components/TodayTask):
   - 卡片式设计展示当前任务
   - 显示任务标题、描述、灵感提示
   - 视觉化颜色标签
4. 创建任务历史记录组件 (components/TaskHistory):
   - 可滑动/分页查看历史任务

**验收标准**:
- [ ] 每天显示不同的任务
- [ ] 任务卡片视觉美观
- [ ] 支持查看历史任务
- [ ] 任务数据持久化到 localStorage

---

### [ ] 任务 3: 拍照上传功能

**规格引用**: 核心功能模块 2 - 拍照上传系统

**具体任务**:
1. 创建拍照页面 (pages/Camera):
   - 调用设备相机 (`<input type="file" accept="image/*" capture="environment">`)
   - 或从相册选择
2. 实现图片压缩 (utils/imageCompressor.ts):
   - 使用 browser-image-compression
   - 目标: 压缩到 < 500KB，保持清晰度
   - 转换为 base64 或 blob 存储
3. 图片预览与编辑:
   - 预览拍摄的照片
   - 支持重新拍摄
   - 简单的裁剪/旋转（可选）
4. 创建上传状态管理 (store/uploadStore.ts):
   - 管理图片数据
   - 关联当前任务 ID

**验收标准**:
- [ ] 移动端可正常调用相机
- [ ] 图片压缩后 < 500KB
- [ ] 预览功能正常
- [ ] 支持重新拍摄

---

### [ ] 任务 4: 心情记录系统

**规格引用**: 核心功能模块 3 - 心情记录系统

**具体任务**:
1. 创建心情选择器组件 (components/MoodSelector):
   - 5-7 个表情选项（😊 😍 🥰 😌 🤗 😎 🌟）
   - 颜色标签选择
   - 点击动画反馈
2. 创建心情记录表单 (pages/RecordMood):
   - 选择心情表情
   - 可选的文字输入框（最多 200 字）
   - 心情颜色标签
3. 创建记录数据模型 (types/record.ts):
   ```typescript
   interface MoodRecord {
     id: string;
     taskId: string;
     date: string;
     image: string;          // base64 或 URL
     mood: string;           // 心情表情
     moodColor: string;      // 心情颜色
     note?: string;          // 可选文字
     location?: string;      // 可选位置
   }
   ```
4. 实现记录保存 (store/recordStore.ts):
   - 保存到 localStorage
   - 关联任务和心情数据

**验收标准**:
- [ ] 心情选择器交互流畅
- [ ] 支持文字输入（可选）
- [ ] 记录成功保存到本地
- [ ] 表单验证完整

---

### [ ] 任务 5: 照片画廊与时间线

**规格引用**: 核心功能模块 4 - 照片画廊与回顾

**具体任务**:
1. 创建画廊页面 (pages/Gallery):
   - 网格/瀑布流布局展示所有记录
   - 按时间倒序排列
   - 无限滚动或分页
2. 创建记录卡片组件 (components/RecordCard):
   - 显示照片缩略图
   - 显示心情表情和日期
   - 点击进入详情页
3. 创建记录详情页 (pages/RecordDetail):
   - 完整照片展示
   - 关联的原始任务
   - 心情记录和文字描述
   - 拍摄时间和位置（如有）
4. 实现画廊筛选功能:
   - 按月份筛选
   - 按心情颜色筛选

**验收标准**:
- [ ] 画廊布局美观
- [ ] 加载性能良好（大量图片）
- [ ] 详情页信息完整
- [ ] 筛选功能正常

---

### [ ] 任务 6: 首页与用户引导

**规格引用**: 非功能性需求 - 用户体验要求

**具体任务**:
1. 创建首页 (pages/Home):
   - 今日任务展示（核心 CTA）
   - 最近完成的记录预览
   - 连续完成天数统计
   - 温暖的欢迎文案
2. 创建首次使用引导 (components/Onboarding):
   - 3 步引导页介绍玩法
   - 温暖友好的文案
   - 滑动/点击进入
3. 创建空状态设计:
   - 首次使用时的引导界面
   - 鼓励用户完成第一次记录
4. 实现底部导航栏 (components/BottomNav):
   - 首页 | 拍照 | 画廊 | 我的

**验收标准**:
- [ ] 首页信息层次清晰
- [ ] 引导页简洁友好
- [ ] 底部导航清晰易懂
- [ ] 空状态有明确引导

---

### [ ] 任务 7: 温暖治愈的视觉设计

**规格引用**: 设计风格建议 - 色彩体系、视觉风格、情绪传达

**具体任务**:
1. 完善 TailwindCSS 主题配置 (tailwind.config.js):
   ```javascript
   colors: {
     primary: '#FF6B6B',      // 珊瑚橙
     secondary: '#FFB6C1',    // 柔和粉
     sky: '#87CEEB',          // 天空蓝
     sun: '#FFD93D',          // 阳光黄
     grass: '#95E1D3',        // 草地绿
     warm: '#FFF8F0',         // 米白背景
     text: '#2D3436',         // 深灰文字
   }
   ```
2. 创建动画系统 (components/animations/):
   - 页面切换动画
   - 卡片入场动画
   - 完成任务庆祝动画（撒花/星星）
   - 按钮点击反馈
3. 创建图标和插图:
   - 使用 SVG 手绘风格图标
   - 空状态插图
   - 心情表情图标
4. 完善微交互:
   - 按钮悬停/点击状态
   - 加载动画
   - 成功/错误反馈

**验收标准**:
- [ ] 色彩体系一致
- [ ] 动画流畅（60fps）
- [ ] 整体风格温暖治愈
- [ ] 所有交互有视觉反馈

---

### [ ] 任务 8: 数据持久化与本地存储

**规格引用**: Phase 1 MVP 架构模式 - 纯前端本地存储

**具体任务**:
1. 创建存储服务 (utils/storage.ts):
   ```typescript
   // 封装 localStorage 操作
   - saveRecord(record: MoodRecord): void
   - getRecords(): MoodRecord[]
   - getRecordById(id: string): MoodRecord | null
   - deleteRecord(id: string): void
   - getTasks(): DailyTask[]
   - saveTask(task: DailyTask): void
   ```
2. 实现图片存储策略:
   - 压缩后的 base64 存储到 localStorage
   - 处理存储容量限制（~5-10MB）
   - 容量不足时的降级策略
3. 创建数据迁移/备份功能:
   - 导出记录为 JSON
   - 导入 JSON 备份
4. 实现 Zustand 状态持久化:
   - 使用 zustand/middleware 持久化插件
   - 页面刷新后恢复状态

**验收标准**:
- [ ] 数据刷新页面后不丢失
- [ ] localStorage 容量管理正常
- [ ] 导出/导入功能正常
- [ ] 状态持久化可靠

---

## Phase 2: 云端同步 (后续迭代)

### [ ] 任务 9: 用户登录系统
- 微信授权登录
- 用户资料管理

### [ ] 任务 10: 后端 API 服务
- Node.js + Express 后端
- PostgreSQL/MongoDB 数据库
- 图片上传到 OSS

### [ ] 任务 11: 云端数据同步
- 记录同步到云端
- 多设备数据一致

### [ ] 任务 12: 分享功能
- 生成分享卡片图片
- 分享到微信/朋友圈

---

## Phase 3: 增强体验 (后续迭代)

### [ ] 任务 13: 徽章与成就系统
### [ ] 任务 14: 每周美好瞬间回顾
### [ ] 任务 15: 社交功能（查看他人发现）
### [ ] 任务 16: 推送通知（提醒完成任务）

---

## 开发顺序建议

```
任务 1 (项目初始化)
    ↓
任务 2 (每日任务系统) ← 核心功能
    ↓
任务 3 (拍照上传) ← 核心功能
    ↓
任务 4 (心情记录) ← 核心功能
    ↓
任务 5 (画廊) ← 核心功能
    ↓
任务 6 (首页与引导)
    ↓
任务 7 (视觉设计) ← 贯穿全程
    ↓
任务 8 (数据持久化) ← 贯穿全程
```

---

## 关键决策记录

| 决策项 | 选择 | 理由 |
|--------|------|------|
| Phase 1 架构 | 纯前端本地存储 | 快速验证 MVP，降低复杂度 |
| 任务生成逻辑 | 统一任务（基于日期种子） | 所有用户共同体验，便于社区运营 |
| 图片存储 | localStorage (base64) | Phase 1 简化方案，Phase 2 迁移云端 |
| 登录方式 | Phase 1 不登录，Phase 2 微信登录 | MVP 先验证核心价值 |

---

**总任务数**: 8 (Phase 1) + 4 (Phase 2) + 4 (Phase 3) = 16  
**MVP 核心任务**: 8 个  
**预计开发时间**: Phase 1 约 1-2 周

**生成者**: project-manager-senior  
**生成时间**: 2026-04-08
