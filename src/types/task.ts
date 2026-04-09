/** 每日拍照任务 */
export interface DailyTask {
  id: string;
  date: string;           // YYYY-MM-DD
  taskName: string;       // 如 "白色的猫"
  description: string;    // 任务描述
  category: TaskCategory; // 分类
  difficulty: 'easy' | 'medium' | 'hard'; // 难度
  inspiration?: string;   // 灵感提示
}

export type TaskCategory =
  | 'animal'      // 动物
  | 'nature'      // 自然
  | 'object'      // 物品
  | 'scene'       // 场景
  | 'color'       // 颜色主题
  | 'texture'     // 纹理
  | 'light'       // 光影
  | 'emotion';    // 情绪

/** 任务分类的中文映射 */
export const CATEGORY_LABELS: Record<TaskCategory, string> = {
  animal: '动物',
  nature: '自然',
  object: '物品',
  scene: '场景',
  color: '颜色',
  texture: '纹理',
  light: '光影',
  emotion: '情绪',
};

/** 任务分类的图标 */
export const CATEGORY_ICONS: Record<TaskCategory, string> = {
  animal: '🐾',
  nature: '🌿',
  object: '📦',
  scene: '🏙️',
  color: '🎨',
  texture: '✨',
  light: '💡',
  emotion: '💭',
};
