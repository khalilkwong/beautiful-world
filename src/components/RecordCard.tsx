import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MoodRecord } from '@/types/record';
import { format, parseISO } from 'date-fns';

interface RecordCardProps {
  record: MoodRecord;
}

export const RecordCard: React.FC<RecordCardProps> = ({ record }) => {
  const navigate = useNavigate();
  const timeStr = format(parseISO(record.createdAt), 'MM月dd日 HH:mm');

  return (
    <motion.div
      onClick={() => navigate(`/record/${record.id}`)}
      whileTap={{ scale: 0.98 }}
      className="bg-white rounded-card shadow-soft overflow-hidden cursor-pointer"
    >
      {/* 照片 */}
      <div className="relative overflow-hidden bg-gray-100 img-gallery mx-auto">
        <img
          src={record.photo}
          alt={record.taskName}
          className="w-full h-full object-cover aspect-square"
          loading="lazy"
        />
        {/* 心情标签 */}
        <div
          className="absolute top-2 right-2 px-2.5 py-1 rounded-full text-white text-sm font-medium shadow"
          style={{ backgroundColor: record.moodColor }}
        >
          {record.mood} {record.moodLabel}
        </div>
      </div>

      {/* 信息 */}
      <div className="p-3">
        <h4 className="font-medium text-text text-sm mb-1 line-clamp-1">
          {record.taskName}
        </h4>
        {record.note && (
          <p className="text-xs text-text-light line-clamp-2 mb-2">
            {record.note}
          </p>
        )}
        <p className="text-xs text-text-light/60">
          {timeStr}
        </p>
      </div>
    </motion.div>
  );
};
