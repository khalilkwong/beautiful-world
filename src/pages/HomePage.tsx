import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import { useTaskStore } from '@/store/taskStore';
import { useRecordStore } from '@/store/recordStore';
import { useUserStore } from '@/store/userStore';
import { TaskCard } from '@/components/TaskCard';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const todayTask = useTaskStore(state => state.todayTask);
  const initTask = useTaskStore(state => state.initTodayTask);
  const records = useRecordStore(state => state.records);
  const loadRecords = useRecordStore(state => state.loadRecords);
  const profile = useUserStore(state => state.profile);

  useEffect(() => {
    initTask();
    loadRecords();
  }, [initTask, loadRecords]);

  const todayStr = format(new Date(), 'yyyy年MM月dd日', { locale: zhCN });
  const todayRecords = records.filter(r =>
    format(new Date(r.createdAt), 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd')
  );

  return (
    <div className="min-h-screen bg-warm">
      {/* 头部 */}
      <header className="px-4 pt-6 pb-4 bg-white">
        <div className="content-container mx-auto">
          <div className="flex items-center justify-between mb-2">
            <div>
              <p className="text-sm text-text-light">
                {todayStr} {profile?.nickname} 👋
              </p>
              <h1 className="text-2xl font-bold text-text mt-1">
                今天发现什么美好了？
              </h1>
            </div>
            {profile && profile.streakDays > 0 && (
              <motion.div
                className="flex items-center gap-1 bg-sun-100 px-3 py-1.5 rounded-full"
                whileHover={{ scale: 1.05 }}
              >
                <span>🔥</span>
                <span className="text-sm font-medium text-sun-700">{profile.streakDays}天</span>
              </motion.div>
            )}
          </div>
        </div>
      </header>

      {/* 内容区 */}
      <div className="content-container mx-auto px-4 pb-6 space-y-4">
        {/* 今日任务卡片 */}
        {todayTask ? (
          <section>
            <h2 className="text-base font-bold text-text mb-3">📌 今日任务</h2>
            <TaskCard
              task={todayTask}
              onClick={() => navigate('/camera')}
            />
            <motion.button
              onClick={() => navigate('/camera')}
              whileTap={{ scale: 0.95 }}
              className="w-full mt-3 bg-coral-500 text-white py-3.5 rounded-card font-medium text-base shadow-soft"
            >
              📷 去拍照完成任务
            </motion.button>
          </section>
        ) : (
          <section className="bg-white rounded-card p-6 text-center shadow-soft">
            <p className="text-text-light">正在为你准备今日任务...</p>
          </section>
        )}

        {/* 今日记录 */}
        {todayRecords.length > 0 && (
          <section>
            <h2 className="text-base font-bold text-text mb-3">
              ✨ 今天的记录 ({todayRecords.length})
            </h2>
            <div className="space-y-3">
              {todayRecords.map(record => (
                <motion.div
                  key={record.id}
                  onClick={() => navigate(`/record/${record.id}`)}
                  whileTap={{ scale: 0.98 }}
                  className="bg-white rounded-card p-3 shadow-soft flex gap-3 cursor-pointer max-w-md mx-auto"
                >
                  <img
                    src={record.photo}
                    alt={record.taskName}
                    className="img-thumbnail rounded-lg object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-text text-sm truncate">
                      {record.taskName}
                    </h4>
                    <p className="text-xs text-text-light mt-1">
                      {record.mood} {record.moodLabel}
                    </p>
                    {record.note && (
                      <p className="text-xs text-text-light/60 mt-0.5 line-clamp-1">
                        {record.note}
                      </p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* 空状态 */}
        {!todayTask && todayRecords.length === 0 && (
          <section className="text-center py-12">
            <span className="text-6xl block mb-4">🌈</span>
            <p className="text-text-light">准备好开始今天的探索了吗？</p>
          </section>
        )}
      </div>
    </div>
  );
};
