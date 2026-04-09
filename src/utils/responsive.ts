/**
 * 响应式断点和布局配置
 * 用于统一管理不同屏幕尺寸下的样式规则
 */

// 断点定义 (与 TailwindCSS 默认断点一致)
export const BREAKPOINTS = {
  sm: '640px',    // 小屏手机 (横屏)
  md: '768px',    // 平板
  lg: '1024px',   // 小屏笔记本
  xl: '1280px',   // 桌面端
  '2xl': '1536px', // 大屏桌面
} as const;

// 图片尺寸限制配置
export const IMAGE_SIZE_RULES = {
  // 画廊网格中的图片
  galleryGrid: {
    mobile: { maxWidth: '100%', aspectRatio: '1/1' },
    tablet: { maxWidth: '300px', aspectRatio: '1/1' },
    desktop: { maxWidth: '250px', aspectRatio: '1/1' },
  },
  // 详情中的图片
  detail: {
    mobile: { maxWidth: '100%', maxHeight: '60vh' },
    tablet: { maxWidth: '600px', maxHeight: '70vh' },
    desktop: { maxWidth: '800px', maxHeight: '75vh' },
  },
  // 相机预览
  cameraPreview: {
    mobile: { maxWidth: '100%', maxHeight: '50vh' },
    tablet: { maxWidth: '500px', maxHeight: '60vh' },
    desktop: { maxWidth: '600px', maxHeight: '65vh' },
  },
  // 缩略
  thumbnail: {
    mobile: { width: '64px', height: '64px' },
    tablet: { width: '80px', height: '80px' },
    desktop: { width: '96px', height: '96px' },
  },
} as const;

// 内容宽度限制
export const CONTENT_MAX_WIDTHS = {
  mobile: '100%',
  tablet: '720px',
  desktop: '960px',
  wide: '1200px',
} as const;

// 卡片尺寸配置
export const CARD_LAYOUT = {
  grid: {
    cols: { mobile: 2, tablet: 3, desktop: 4 },
    gap: { mobile: '12px', tablet: '16px', desktop: '20px' },
  },
  list: {
    gap: { mobile: '12px', tablet: '16px', desktop: '20px' },
    imageWidth: { mobile: '96px', tablet: '120px', desktop: '140px' },
  },
} as const;
