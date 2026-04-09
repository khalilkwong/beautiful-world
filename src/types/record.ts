/** 心情记录 */
export interface MoodRecord {
  id: string;
  taskId: string;         // 关联的任务ID
  taskName: string;       // 任务名称（冗余存储，方便显示）
  photo: string;          // Base64图片
  mood: string;           // 心情emoji
  moodLabel: string;      // 心情文字标签
  moodColor: string;      // 心情对应的颜色
  note?: string;          // 文字记录(可选)
  createdAt: string;      // 创建时间 ISO字符串
  updatedAt?: string;     // 更新时间
}

/** 心情选项 */
export interface MoodOption {
  emoji: string;
  label: string;
  color: string;
}

export const MOOD_OPTIONS: MoodOption[] = [
  { emoji: '😊', label: '开心', color: '#FFD93D' },
  { emoji: '😍', label: '喜爱', color: '#FF6B6B' },
  { emoji: '🥰', label: '幸福', color: '#FFB6C1' },
  { emoji: '😌', label: '平静', color: '#87CEEB' },
  { emoji: '🤗', label: '温暖', color: '#95E1D3' },
  { emoji: '😎', label: '酷', color: '#636E72' },
  { emoji: '🌟', label: '兴奋', color: '#FFD93D' },
];

/** 用户信息 */
export interface UserProfile {
  id: string;
  nickname: string;
  avatar?: string;
  joinDate: string;       // 加入日期
  totalRecords: number;   // 总记录数
  streakDays: number;     // 连续打卡天数
  longestStreak: number;  // 最长连续打卡
}

/** 引导页步骤 */
export interface OnboardingStep {
  title: string;
  description: string;
  emoji: string;
  bgColor: string;
}

export const ONBOARDING_STEPS: OnboardingStep[] = [
  {
    title: '每天发现美好',
    description: '每天系统会为你指定一个有趣的拍照任务，去现实中寻找美好吧！',
    emoji: '📸',
    bgColor: 'bg-coral-50',
  },
  {
    title: '记录你的心情',
    description: '拍照的同时，别忘了记录当下的心情，让每张照片都有温度。',
    emoji: '💝',
    bgColor: 'bg-pink-50',
  },
  {
    title: '建立你的画廊',
    description: '所有记录都会保存在你的专属画廊中，随时回顾美好瞬间。',
    emoji: '🖼️',
    bgColor: 'bg-sky-50',
  },
  {
    title: '坚持就是力量',
    description: '连续打卡可以获得成就，看看你能坚持多少天！',
    emoji: '🔥',
    bgColor: 'bg-sun-50',
  },
];
