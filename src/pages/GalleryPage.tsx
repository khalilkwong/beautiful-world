import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useRecordStore } from '@/store/recordStore';
import { RecordCard } from '@/components/RecordCard';
import { format, parseISO } from 'date-fns';
import { zhCN } from 'date-fns/locale';

type ViewMode = 'grid' | 'list' | 'timeline';

export const GalleryPage: React.FC = () => {
  const navigate = useNavigate();
  const records = useRecordStore(state => state.records);
  const loadRecords = useRecordStore(state => state.loadRecords);

  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [groupedRecords, setGroupedRecords] = useState<Record<string, typeof records>>({});

  useEffect(() => {
    loadRecords();
  }, [loadRecords]);

  // 按日期分组
  useEffect(() => {
    const groups: Record<string, typeof records> = {};
    records.forEach(record => {
      const dateKey = format(parseISO(record.createdAt), 'yyyy-MM-dd');
      if (!groups[dateKey]) {
        groups[dateKey] = [];
      }
      groups[dateKey].push(record);
    });
    setGroupedRecords(groups);
  }, [records]);

  const sortedDates = Object.keys(groupedRecords).sort((a, b) => b.localeCompare(a));

  if (records.length === 0) {
    return (
      <div className="min-h-screen bg-warm flex flex-col items-center justify-center px-8">
        <span className="text-6xl mb-4">📷</span>
        <h2 className="text-xl font-bold text-text mb-2">还没有记录</h2>
        <p className="text-text-light text-center mb-6">
          快去完成今日任务，留下你的第一个美好记录吧！
        </p>
        <motion.button
          onClick={() => navigate('/home')}
          whileTap={{ scale: 0.95 }}
          className="bg-coral-500 text-white px-8 py-3 rounded-card font-medium shadow-soft"
        >
          去首页
        </motion.button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-warm">
      {/* 头部 */}
      <header className="px-4 pt-6 pb-4 bg-white sticky top-0 z-10">
        <div className="content-container mx-auto">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-text">
              我的画廊
            </h1>
            <div className="flex items-center gap-1 bg-warm rounded-full p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                  viewMode === 'grid' ? 'bg-white text-text shadow-sm' : 'text-text-light'
                }`}
              >
                网格
              </button>
              <button
                onClick={() => setViewMode('timeline')}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                  viewMode === 'timeline' ? 'bg-white text-text shadow-sm' : 'text-text-light'
                }`}
              >
                时间线
              </button>
            </div>
          </div>
          <p className="text-sm text-text-light mt-1">
            共 {records.length} 条记录
          </p>
        </div>
      </header>

      {/* 内容 */}
      <div className="content-container mx-auto px-4 pb-6 pt-4">
        {viewMode === 'grid' ? (
          /* 网格视图 - 响应式列数 */
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {records.map(record => (
              <RecordCard key={record.id} record={record} />
            ))}
          </div>
        ) : (
          /* 时间线视图 */
          <div className="space-y-6">
            {sortedDates.map(date => (
              <section key={date}>
                <h3 className="text-sm font-medium text-text-light mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 bg-coral-500 rounded-full" />
                  {format(parseISO(date), 'MM月dd日 EEEE', { locale: zhCN })}
                  <span className="text-xs text-text-light/60">
                    ({groupedRecords[date].length}条)
                  </span>
                </h3>
                <div className="space-y-3 pl-4 border-l-2 border-coral-100">
                  {groupedRecords[date].map(record => (
                    <motion.div
                      key={record.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="relative"
                    >
                      <div className="absolute -left-[21px] top-1/2 -translate-y-1/2 w-3 h-3 bg-coral-500 rounded-full border-2 border-white" />
                      <div
                        onClick={() => navigate(`/record/${record.id}`)}
                        className="bg-white rounded-card p-3 shadow-soft flex gap-3 cursor-pointer max-w-lg mx-auto"
                      >
                        <img
                          src={record.photo}
                          alt={record.taskName}
                          className="img-thumbnail rounded-lg object-cover flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span>{record.mood}</span>
                            <h4 className="font-medium text-text text-sm truncate">
                              {record.taskName}
                            </h4>
                          </div>
                          {record.note && (
                            <p className="text-xs text-text-light line-clamp-2 mb-1">
                              {record.note}
                            </p>
                          )}
                          <p className="text-xs text-text-light/60">
                            {format(parseISO(record.createdAt), 'HH:mm')}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
