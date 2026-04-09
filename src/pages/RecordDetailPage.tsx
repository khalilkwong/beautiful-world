import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useRecordStore } from '@/store/recordStore';
import { format, parseISO } from 'date-fns';
import { zhCN } from 'date-fns/locale';

export const RecordDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const records = useRecordStore(state => state.records);
  const deleteRecord = useRecordStore(state => state.deleteRecord);

  const record = records.find(r => r.id === id);

  if (!record) {
    return (
      <div className="min-h-screen bg-warm flex flex-col items-center justify-center px-8">
        <span className="text-6xl mb-4">🔍</span>
        <h2 className="text-xl font-bold text-text mb-2">记录不存在</h2>
        <p className="text-text-light text-center mb-6">
          这条记录可能已被删除
        </p>
        <motion.button
          onClick={() => navigate('/gallery')}
          whileTap={{ scale: 0.95 }}
          className="bg-coral-500 text-white px-8 py-3 rounded-card font-medium shadow-soft"
        >
          返回画廊
        </motion.button>
      </div>
    );
  }

  const fullDate = format(parseISO(record.createdAt), 'yyyy年MM月dd日 HH:mm', { locale: zhCN });

  return (
    <div className="min-h-screen bg-warm">
      {/* 顶部导航 */}
      <div className="flex items-center justify-between px-4 pt-6 pb-4 bg-white">
        <button
          onClick={() => navigate(-1)}
          className="text-text-light text-sm"
        >
          ← 返回
        </button>
        <button
          onClick={() => {
            if (window.confirm('确定要删除这条记录吗？')) {
              deleteRecord(record.id);
              navigate('/gallery');
            }
          }}
          className="text-red-400 text-sm"
        >
          🗑️ 删除
        </button>
      </div>

      {/* 内容 */}
      <div className="content-container mx-auto px-4 pb-8 space-y-4">
        {/* 照片 */}
        <div className="rounded-card overflow-hidden shadow-card mx-auto img-detail">
          <img
            src={record.photo}
            alt={record.taskName}
            className="w-full object-cover"
          />
        </div>

        {/* 任务信息 */}
        <div className="bg-white rounded-card p-4 shadow-soft">
          <p className="text-sm text-text-light mb-1">任务</p>
          <h2 className="text-lg font-bold text-text">{record.taskName}</h2>
        </div>

        {/* 心情 */}
        <div
          className="rounded-card p-4 shadow-soft text-white"
          style={{ backgroundColor: record.moodColor }}
        >
          <div className="flex items-center gap-3">
            <span className="text-4xl">{record.mood}</span>
            <div>
              <p className="text-white/80 text-sm">心情</p>
              <p className="text-xl font-bold">{record.moodLabel}</p>
            </div>
          </div>
        </div>

        {/* 时间 */}
        <div className="bg-white rounded-card p-4 shadow-soft">
          <p className="text-sm text-text-light mb-1">记录时间</p>
          <p className="text-text font-medium">{fullDate}</p>
        </div>

        {/* 备注 */}
        {record.note && (
          <div className="bg-white rounded-card p-4 shadow-soft">
            <p className="text-sm text-text-light mb-2">我的感受</p>
            <p className="text-text leading-relaxed whitespace-pre-wrap">
              {record.note}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
