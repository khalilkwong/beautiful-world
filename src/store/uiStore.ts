import { create } from 'zustand';

interface UIState {
  /** 是否显示底部导航 */
  showBottomNav: boolean;
  /** 是否显示加载指示器 */
  isLoading: boolean;
  /** 全局提示消息 */
  toast: { message: string; type: 'success' | 'error' | 'info' } | null;

  /** 设置底部导航显示状态 */
  setShowBottomNav: (show: boolean) => void;
  /** 设置加载状态 */
  setLoading: (loading: boolean) => void;
  /** 显示提示 */
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  /** 清除提示 */
  clearToast: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  showBottomNav: true,
  isLoading: false,
  toast: null,

  setShowBottomNav: (show) => set({ showBottomNav: show }),

  setLoading: (loading) => set({ isLoading: loading }),

  showToast: (message, type = 'info') => {
    set({ toast: { message, type } });
    // 3秒后自动清除
    setTimeout(() => {
      set({ toast: null });
    }, 3000);
  },

  clearToast: () => set({ toast: null }),
}));
