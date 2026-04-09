// 每日任务数据类型
export interface DailyTask {
  id: string;
  date: string;           // YYYY-MM-DD
  title: string;          // 如"白色的猫"
  description: string;    // 描述文案
  colorTag: string;       // 颜色标签
  emotionTag: string;     // 情感标签
  inspiration: string;    // 灵感提示文案
}

// 心情记录数据类型
export interface MoodRecord {
  id: string;
  taskId: string;
  date: string;           // YYYY-MM-DD
  timestamp: number;      // 完整时间戳
  image: string;          // base64 图片数据
  mood: string;           // 心情表情
  moodColor: string;      // 心情颜色
  note?: string;          // 可选文字描述
  location?: string;      // 可选位置
}

// 心情选项
export interface MoodOption {
  emoji: string;
  label: string;
  color: string;
}

// 用户状态
export interface UserState {
  hasOnboarded: boolean;
  streakDays: number;
  totalRecords: number;
  lastRecordDate: string | null;
}
