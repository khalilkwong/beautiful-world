import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useUserStore } from '@/store/userStore';
import { useRecordStore } from '@/store/recordStore';
import { format, parseISO } from 'date-fns';

export const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const profile = useUserStore(state => state.profile);
  const records = useRecordStore(state => state.records);
  const loadRecords = useRecordStore(state => state.loadRecords);

  // 计算统计数据
  const totalRecords = records.length;
  const streakDays = calculateStreak(records.map(r => r.createdAt));
  const thisMonthRecords = records.filter(r => {
    const date = parseISO(r.createdAt);
    const now = new Date();
    return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
  }).length;

  // 计算最早记录日期
  const earliestDate = records.length > 0
    ? records[records.length - 1].createdAt
    : null;

  return (
    <div className="min-h-screen bg-warm">
      {/* 头部 */}
      <header className="px-4 pt-6 pb-8 bg-gradient-to-b from-coral-50 to-warm">
        <div className="content-container mx-auto">
          <div className="flex items-center gap-4 mb-4">
            {/* 头像 */}
            <div className="w-16 h-16 rounded-full bg-coral-200 flex items-center justify-center text-3xl shadow-soft">
              {profile?.avatar || '🌟'}
            </div>
            <div>
              <h1 className="text-xl font-bold text-text">{profile?.nickname || '世界探索者'}</h1>
              {earliestDate && (
                <p className="text-sm text-text-light">
                  已探索 {format(parseISO(earliestDate), 'yyyy.MM.dd')} 至今
                </p>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* 统计卡片 */}
      <div className="content-container mx-auto px-4 -mt-4 pb-6">
        <div className="bg-white rounded-card shadow-soft p-4 grid grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-coral-500">{totalRecords}</p>
            <p className="text-xs text-text-light mt-1">总记录</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-sun-500">{streakDays}</p>
            <p className="text-xs text-text-light mt-1">连续天数</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-grass-500">{thisMonthRecords}</p>
            <p className="text-xs text-text-light mt-1">本月记录</p>
          </div>
        </div>
      </div>

      {/* 菜单列表 */}
      <div className="content-container mx-auto px-4 space-y-3">
        <section className="bg-white rounded-card shadow-soft overflow-hidden">
          <MenuItem icon="📊" label="我的记录" onClick={() => navigate('/gallery')} />
          <MenuItem icon="🎯" label="任务历史" onClick={() => navigate('/gallery')} />
          <MenuItem icon="🏆" label="成就徽章" disabled />
        </section>

        <section className="bg-white rounded-card shadow-soft overflow-hidden">
          <MenuItem icon="✏️" label="修改昵称" disabled />
          <MenuItem icon="🎨" label="更换头像" disabled />
          <MenuItem icon="⚙️" label="设置" disabled />
        </section>

        <section className="bg-white rounded-card shadow-soft overflow-hidden">
          <MenuItem icon="💡" label="关于我们" />
          <MenuItem icon="📝" label="意见反馈" />
        </section>
      </div>

      {/* 版本信息 */}
      <div className="text-center py-8">
        <p className="text-xs text-text-light/60">Beautiful World v0.1.0</p>
        <p className="text-xs text-text-light/60 mt-1">每天发现世界的美好 🌈</p>
      </div>
    </div>
  );
};

/** 计算连续打卡天数 */
function calculateStreak(dates: string[]): number {
  if (dates.length === 0) return 0;

  const uniqueDates = [...new Set(dates.map(d => format(parseISO(d), 'yyyy-MM-dd')))]
    .sort((a, b) => b.localeCompare(a));

  const today = format(new Date(), 'yyyy-MM-dd');
  let streak = 0;
  let expectedDate = today;

  for (const date of uniqueDates) {
    if (date === expectedDate) {
      streak++;
      expectedDate = format(
        new Date(parseISO(expectedDate).getTime() - 86400000),
        'yyyy-MM-dd'
      );
    } else if (date < expectedDate) {
      break;
    }
  }

  return streak;
}

/** 菜单项组件 */
interface MenuItemProps {
  icon: string;
  label: string;
  disabled?: boolean;
  onClick?: () => void;
}

const MenuItem: React.FC<MenuItemProps> = ({ icon, label, disabled = false, onClick }) => (
  <motion.button
    onClick={disabled ? undefined : onClick}
    whileTap={!disabled ? { scale: 0.98 } : undefined}
    className={`w-full flex items-center gap-3 px-4 py-3.5 text-left ${
      disabled ? 'opacity-40 cursor-not-allowed' : 'active:bg-warm'
    } border-b border-gray-100 last:border-b-0`}
  >
    <span className="text-lg">{icon}</span>
    <span className="flex-1 text-text text-sm">{label}</span>
    {!disabled && <span className="text-text-light/40">›</span>}
  </motion.button>
);
