import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const TABS = [
  { path: '/home', icon: '🏠', label: '首页' },
  { path: '/camera', icon: '📷', label: '拍照' },
  { path: '/gallery', icon: '🖼️', label: '画廊' },
  { path: '/profile', icon: '👤', label: '我的' },
];

export const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 safe-bottom z-50">
      <div className="max-w-content mx-auto">
        <div className="flex justify-around items-center h-16 px-4">
          {TABS.map((tab) => {
            const isActive = location.pathname === tab.path;
            return (
              <button
                key={tab.path}
                onClick={() => navigate(tab.path)}
                className="flex flex-col items-center justify-center flex-1 h-full"
              >
                <motion.span
                  animate={{ scale: isActive ? 1.2 : 1 }}
                  className="text-2xl mb-1"
                >
                  {tab.icon}
                </motion.span>
                <span
                  className="text-xs"
                  style={{ color: isActive ? '#FF6B6B' : '#636E72' }}
                >
                  {tab.label}
                </span>
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute top-0 left-1/2 transform -translate-x-1/2"
                    style={{ width: '40px', height: '3px', backgroundColor: '#FF6B6B', borderRadius: '2px' }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
