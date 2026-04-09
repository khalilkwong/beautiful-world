import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { BottomNav } from './BottomNav';
import { useUIStore } from '@/store/uiStore';

/** 不需要底部导航的页面路径 */
const HIDE_NAV_PATHS = ['/onboarding', '/camera'];

export const Layout: React.FC = () => {
  const location = useLocation();
  const showBottomNav = useUIStore(state => state.showBottomNav);
  const shouldShowNav = showBottomNav && !HIDE_NAV_PATHS.includes(location.pathname);

  return (
    <div className="min-h-screen bg-warm text-text safe-top safe-bottom">
      {/* 页面内容区域 */}
      <main className={`pb-16 transition-all duration-300 ${shouldShowNav ? '' : 'pb-0'}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 底部导航 */}
      {shouldShowNav && <BottomNav />}
    </div>
  );
};
