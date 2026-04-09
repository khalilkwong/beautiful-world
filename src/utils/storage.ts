/** localStorage 键名常量 */
const STORAGE_KEYS = {
  TASKS: 'beautiful_world_tasks',
  RECORDS: 'beautiful_world_records',
  USER: 'beautiful_world_user',
  ONBOARDING_COMPLETE: 'beautiful_world_onboarding_done',
  LAST_TASK_DATE: 'beautiful_world_last_task_date',
} as const;

/**
 * 从 localStorage 读取数据
 * @param key - 存储键名
 * @param defaultValue - 默认值
 * @returns 解析后的数据或默认值
 */
export function getItem<T>(key: string, defaultValue: T): T {
  try {
    const item = localStorage.getItem(key);
    if (item === null) return defaultValue;
    return JSON.parse(item) as T;
  } catch (error) {
    console.error(`读取 localStorage 失败 [${key}]:`, error);
    return defaultValue;
  }
}

/**
 * 保存数据到 localStorage
 * @param key - 存储键名
 * @param value - 要保存的数据
 */
export function setItem<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`写入 localStorage 失败 [${key}]:`, error);
  }
}

/**
 * 从 localStorage 删除数据
 * @param key - 存储键名
 */
export function removeItem(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error(`删除 localStorage 失败 [${key}]:`, error);
  }
}

/**
 * 清空所有 Beautiful World 相关数据
 */
export function clearAll(): void {
  Object.values(STORAGE_KEYS).forEach(key => removeItem(key));
}

// 便捷方法 - 任务相关
export const taskStorage = {
  get: <T>(defaultValue: T) => getItem(STORAGE_KEYS.TASKS, defaultValue),
  set: <T>(value: T) => setItem(STORAGE_KEYS.TASKS, value),
};

// 便捷方法 - 记录相关
export const recordStorage = {
  get: <T>(defaultValue: T) => getItem(STORAGE_KEYS.RECORDS, defaultValue),
  set: <T>(value: T) => setItem(STORAGE_KEYS.RECORDS, value),
};

// 便捷方法 - 用户相关
export const userStorage = {
  get: <T>(defaultValue: T) => getItem(STORAGE_KEYS.USER, defaultValue),
  set: <T>(value: T) => setItem(STORAGE_KEYS.USER, value),
};

// 便捷方法 - 引导页状态
export const onboardingStorage = {
  get: () => getItem(STORAGE_KEYS.ONBOARDING_COMPLETE, false),
  set: (value: boolean) => setItem(STORAGE_KEYS.ONBOARDING_COMPLETE, value),
};

// 便捷方法 - 上次任务日期
export const lastTaskDateStorage = {
  get: () => getItem(STORAGE_KEYS.LAST_TASK_DATE, ''),
  set: (value: string) => setItem(STORAGE_KEYS.LAST_TASK_DATE, value),
};
