import { create } from 'zustand';
import { DailyTask } from '@/types/task';
import { generateDailyTask } from '@/utils/taskGenerator';
import { taskStorage } from '@/utils/storage';
import { format } from 'date-fns';

interface TaskState {
  /** 今日任务 */
  todayTask: DailyTask | null;
  /** 历史任务缓存 */
  taskHistory: Record<string, DailyTask>;
  /** 是否已加载今日任务 */
  isLoaded: boolean;

  /** 初始化/获取今日任务 */
  initTodayTask: () => void;
  /** 完成任务（标记为已拍照） */
  completeTask: (taskId: string) => void;
}

export const useTaskStore = create<TaskState>((set, get) => ({
  todayTask: null,
  taskHistory: {},
  isLoaded: false,

  initTodayTask: () => {
    const state = get();
    const today = format(new Date(), 'yyyy-MM-dd');

    // 如果今天已经有任务且已加载，不重复生成
    if (state.isLoaded && state.todayTask?.date === today) {
      return;
    }

    // 从缓存中查找
    const cached = state.taskHistory[today];
    if (cached) {
      set({ todayTask: cached, isLoaded: true });
      return;
    }

    // 生成新任务
    const newTask = generateDailyTask();
    const updatedHistory = { ...state.taskHistory, [today]: newTask };

    // 持久化
    taskStorage.set(updatedHistory);

    set({
      todayTask: newTask,
      taskHistory: updatedHistory,
      isLoaded: true,
    });
  },

  completeTask: (_taskId: string) => {
    // 后续可以标记任务完成状态
    console.log('Task completed:', _taskId);
  },
}));
