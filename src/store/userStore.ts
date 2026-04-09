import { create } from 'zustand';
import { UserProfile } from '@/types/record';
import { v4 as uuidv4 } from 'uuid';
import { userStorage } from '@/utils/storage';
import { format, parseISO, differenceInDays } from 'date-fns';

interface UserState {
  profile: UserProfile | null;
  isInitialized: boolean;

  /** 初始化用户信息 */
  initUser: () => void;
  /** 更新昵称 */
  updateNickname: (name: string) => void;
  /** 更新头像 */
  updateAvatar: (avatar: string) => void;
  /** 记录打卡（每次创建记录时调用） */
  recordCheckIn: () => void;
  /** 计算连续打卡天数 */
  calculateStreak: (recordDates: string[]) => number;
}

export const useUserStore = create<UserState>((set, get) => ({
  profile: null,
  isInitialized: false,

  initUser: () => {
    const stored = userStorage.get<UserProfile | null>(null);
    if (stored) {
      set({ profile: stored, isInitialized: true });
    } else {
      // 创建新用户
      const newUser: UserProfile = {
        id: uuidv4(),
        nickname: '世界探索者',
        joinDate: new Date().toISOString(),
        totalRecords: 0,
        streakDays: 0,
        longestStreak: 0,
      };
      userStorage.set(newUser);
      set({ profile: newUser, isInitialized: true });
    }
  },

  updateNickname: (name) => {
    set((state) => {
      if (!state.profile) return state;
      const updated = { ...state.profile, nickname: name };
      userStorage.set(updated);
      return { profile: updated };
    });
  },

  updateAvatar: (avatar) => {
    set((state) => {
      if (!state.profile) return state;
      const updated = { ...state.profile, avatar };
      userStorage.set(updated);
      return { profile: updated };
    });
  },

  recordCheckIn: () => {
    set((state) => {
      if (!state.profile) return state;
      const updated = {
        ...state.profile,
        totalRecords: state.profile.totalRecords + 1,
      };
      userStorage.set(updated);
      return { profile: updated };
    });
  },

  calculateStreak: (recordDates) => {
    if (recordDates.length === 0) return 0;

    // 去重并排序日期
    const uniqueDates = [...new Set(recordDates)].sort((a, b) =>
      parseISO(b).getTime() - parseISO(a).getTime()
    );

    const today = format(new Date(), 'yyyy-MM-dd');
    let streak = 0;
    let expectedDate = today;

    for (const date of uniqueDates) {
      const recordDate = format(parseISO(date), 'yyyy-MM-dd');
      if (recordDate === expectedDate) {
        streak++;
        // 计算前一天
        expectedDate = format(
          new Date(parseISO(expectedDate).getTime() - 86400000),
          'yyyy-MM-dd'
        );
      } else if (recordDate < expectedDate) {
        // 断了，停止计算
        break;
      }
    }

    return streak;
  },
}));
