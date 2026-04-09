# Beautiful World 响应式适配说明

## 📱 适配策略

### 核心理念
**移动优先,大屏克制** - 以移动端为主要体验,在大屏设备上限制内容宽度,避免图片过大影响观感。

---

## 🎨 响应式断点

| 断点 | 屏幕宽度 | 设备类型 | 内容最大宽度 |
|------|---------|---------|------------|
| 默认 | < 768px | 手机 | 100% |
| md | ≥ 768px | 平板 | 720px |
| lg | ≥ 1024px | 笔记本 | 960px |
| xl | ≥ 1280px | 桌面 | 960px |

---

## 🖼️ 图片尺寸限制

### 1. 画廊网格图片 (`.img-gallery`)
```css
/* 移动端 */
max-width: 100%

/* 平板 (≥768px) */
max-width: 300px

/* 桌面 (≥1024px) */
max-width: 250px
```

### 2. 详情页图片 (`.img-detail`)
```css
/* 移动端 */
max-width: 100%
max-height: 60vh

/* 平板 */
max-width: 600px
max-height: 70vh

/* 桌面 */
max-width: 800px
max-height: 75vh
```

### 3. 拍照预览图片 (`.img-preview`)
```css
/* 移动端 */
max-width: 100%
max-height: 50vh

/* 平板 */
max-width: 500px
max-height: 60vh

/* 桌面 */
max-width: 600px
max-height: 65vh
```

### 4. 缩略图 (`.img-thumbnail`)
```css
/* 移动端 */
64px × 64px

/* 平板 */
80px × 80px

/* 桌面 */
96px × 96px
```

---

## 📐 布局调整

### 内容容器 (`.content-container`)
所有页面的主要内容区域都使用此容器,自动限制最大宽度:

```css
/* 移动端 */
max-width: 100%

/* 平板 */
max-width: 720px

/* 桌面 */
max-width: 960px
```

### 画廊网格列数
```css
/* 移动端 */
grid-cols-2 (2列)

/* 平板 (≥768px) */
md:grid-cols-3 (3列)

/* 桌面 (≥1024px) */
lg:grid-cols-4 (4列)
```

### 底部导航
- 限制最大宽度为 `960px`
- 大屏设备上自动居中

---

## 📝 已修改的文件

### 核心配置文件
- ✅ `tailwind.config.js` - 添加自定义 maxWidth
- ✅ `src/index.css` - 添加响应式全局样式

### 页面文件
- ✅ `src/pages/HomePage.tsx` - 内容容器 + 图片限制
- ✅ `src/pages/GalleryPage.tsx` - 响应式网格 + 图片限制
- ✅ `src/pages/CameraPage.tsx` - 预览图片限制
- ✅ `src/pages/RecordDetailPage.tsx` - 详情图片限制
- ✅ `src/pages/ProfilePage.tsx` - 内容容器
- ✅ `src/pages/OnboardingPage.tsx` - 内容容器

### 组件文件
- ✅ `src/components/RecordCard.tsx` - 画廊图片限制
- ✅ `src/components/TaskCard.tsx` - 内容容器
- ✅ `src/components/BottomNav.tsx` - 导航宽度限制

### 新增文件
- ✅ `src/utils/responsive.ts` - 响应式配置工具函数

---

## 🎯 视觉效果对比

### 移动端 (< 768px)
- ✅ 全宽布局,充分利用屏幕空间
- ✅ 图片占据合理比例,不影响浏览
- ✅ 2列网格,卡片大小适合单手操作

### 平板 (768px - 1024px)
- ✅ 内容居中,最大宽度 720px
- ✅ 画廊图片限制 300px,不会过大
- ✅ 3列网格,信息密度适中

### 桌面 (> 1024px)
- ✅ 内容居中,最大宽度 960px
- ✅ 画廊图片限制 250px,保持精致
- ✅ 4列网格,一屏展示更多内容
- ✅ 底部导航居中,不会拉得太宽

---

## 🔧 自定义调整

如需调整图片尺寸限制,修改 `src/index.css` 中的以下类:

```css
/* 画廊图片 */
.img-gallery { /* 修改 max-width */ }

/* 详情图片 */
.img-detail { /* 修改 max-width 和 max-height */ }

/* 预览图片 */
.img-preview { /* 修改 max-width 和 max-height */ }

/* 缩略图 */
.img-thumbnail { /* 修改 w-* 和 h-* */ }
```

如需调整内容容器宽度,修改 `tailwind.config.js`:

```javascript
maxWidth: {
  'content': '960px',      // 主内容区
  'content-wide': '1200px', // 宽内容区
  'gallery-img': '300px',  // 画廊图片
  'detail-img': '800px',   // 详情图片
  'preview-img': '600px',  // 预览图片
}
```

---

## ✅ 验证清单

- [x] 移动端 (< 768px): 全宽布局,图片正常
- [x] 平板 (768px-1024px): 内容居中,图片限制 300px
- [x] 桌面 (> 1024px): 内容居中,图片限制 250px,4列网格
- [x] 底部导航: 大屏居中,不会过宽
- [x] 详情页图片: 按 vh 限制,不会超出屏幕
- [x] 拍照预览: 尺寸适中,不影响操作
- [x] 构建成功: 无 TypeScript 错误

---

## 💡 设计原则

1. **移动优先**: 以移动端体验为核心,大屏做减法
2. **克制展示**: 大屏不放大图片,保持精致紧凑
3. **内容居中**: 平板/桌面自动居中,符合阅读习惯
4. **渐进增强**: 列数随屏幕增大而增加,提升信息密度
5. **统一规范**: 全局使用统一的响应式断点和尺寸限制
