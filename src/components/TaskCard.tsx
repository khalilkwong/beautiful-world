import React from 'react';
import { motion } from 'framer-motion';
import { DailyTask, CATEGORY_LABELS, CATEGORY_ICONS } from '@/types/task';

interface TaskCardProps {
  task: DailyTask;
  isCompleted?: boolean;
  onClick?: () => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task, isCompleted = false, onClick }) => {
  const categoryIcon = CATEGORY_ICONS[task.category];
  const categoryLabel = CATEGORY_LABELS[task.category];

  const difficultyLabel = {
    easy: '⭐',
    medium: '⭐⭐',
    hard: '⭐⭐⭐',
  }[task.difficulty];

  return (
    <motion.div
      onClick={onClick}
      whileTap={onClick ? { scale: 0.98 } : undefined}
      className={`
        relative bg-white rounded-card shadow-soft overflow-hidden
        ${onClick ? 'cursor-pointer active:shadow-card' : ''}
        ${isCompleted ? 'opacity-70' : ''}
        content-container
      `}
    >
      {/* 顶部彩色条 */}
      <div className="h-1.5 bg-gradient-to-r from-coral-400 via-coral-500 to-sun-300" />

      <div className="p-4">
        {/* 头部信息 */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-lg">{categoryIcon}</span>
            <span className="text-xs text-text-light bg-warm px-2 py-1 rounded-full">
              {categoryLabel}
            </span>
          </div>
          <span className="text-xs" title={`难度: ${task.difficulty}`}>
            {difficultyLabel}
          </span>
        </div>

        {/* 任务名称 */}
        <h3 className="text-lg font-bold text-text mb-1">
          {isCompleted && <span className="mr-1">✓</span>}
          {task.taskName}
        </h3>

        {/* 任务描述 */}
        <p className="text-sm text-text-light mb-3 leading-relaxed">
          {task.description}
        </p>

        {/* 灵感提示 */}
        {task.inspiration && (
          <div className="flex items-center gap-1.5 text-xs text-coral-500 bg-coral-50 rounded-lg px-3 py-2">
            <span>💡</span>
            <span>{task.inspiration}</span>
          </div>
        )}
      </div>

      {/* 完成标记 */}
      {isCompleted && (
        <div className="absolute top-4 right-4 w-6 h-6 bg-grass-200 rounded-full flex items-center justify-center">
          <span className="text-white text-xs">✓</span>
        </div>
      )}
    </motion.div>
  );
};
