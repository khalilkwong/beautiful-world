import { create } from 'zustand';
import { MoodRecord } from '@/types/record';
import { v4 as uuidv4 } from 'uuid';
import { recordStorage } from '@/utils/storage';
import { format, parseISO } from 'date-fns';

interface RecordState {
  /** 所有记录列表 */
  records: MoodRecord[];
  /** 是否正在加载 */
  isLoading: boolean;

  /** 初始化加载记录 */
  loadRecords: () => void;
  /** 添加新记录 */
  addRecord: (record: Omit<MoodRecord, 'id' | 'createdAt'>) => void;
  /** 删除记录 */
  deleteRecord: (id: string) => void;
  /** 更新记录 */
  updateRecord: (id: string, updates: Partial<MoodRecord>) => void;
  /** 按日期获取记录 */
  getRecordsByDate: (date: string) => MoodRecord[];
  /** 获取记录总数 */
  getTotalRecords: () => number;
}

export const useRecordStore = create<RecordState>((set, get) => ({
  records: [],
  isLoading: false,

  loadRecords: () => {
    set({ isLoading: true });
    const stored = recordStorage.get<MoodRecord[]>([]);
    // 按创建时间倒序排列
    const sorted = stored.sort((a, b) =>
      parseISO(b.createdAt).getTime() - parseISO(a.createdAt).getTime()
    );
    set({ records: sorted, isLoading: false });
  },

  addRecord: (record) => {
    const newRecord: MoodRecord = {
      ...record,
      id: uuidv4(),
      createdAt: new Date().toISOString(),
    };

    set((state) => {
      const updated = [newRecord, ...state.records];
      // 持久化
      recordStorage.set(updated);
      return { records: updated };
    });
  },

  deleteRecord: (id) => {
    set((state) => {
      const updated = state.records.filter(r => r.id !== id);
      recordStorage.set(updated);
      return { records: updated };
    });
  },

  updateRecord: (id, updates) => {
    set((state) => {
      const updated = state.records.map(r =>
        r.id === id ? { ...r, ...updates, updatedAt: new Date().toISOString() } : r
      );
      recordStorage.set(updated);
      return { records: updated };
    });
  },

  getRecordsByDate: (date) => {
    const { records } = get();
    return records.filter(r => format(parseISO(r.createdAt), 'yyyy-MM-dd') === date);
  },

  getTotalRecords: () => {
    return get().records.length;
  },
}));
