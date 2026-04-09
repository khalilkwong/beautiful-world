import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { HomePage } from '@/pages/HomePage';
import { CameraPage } from '@/pages/CameraPage';
import { GalleryPage } from '@/pages/GalleryPage';
import { RecordDetailPage } from '@/pages/RecordDetailPage';
import { ProfilePage } from '@/pages/ProfilePage';
import { OnboardingPage } from '@/pages/OnboardingPage';
import { useUserStore } from '@/store/userStore';
import { onboardingStorage } from '@/utils/storage';

/** 根路由重定向组件 */
const RootRedirect: React.FC = () => {
  const hasOnboarded = onboardingStorage.get();
  return <Navigate to={hasOnboarded ? '/home' : '/onboarding'} replace />;
};

export const App: React.FC = () => {
  const initUser = useUserStore(state => state.initUser);

  // 初始化用户
  useEffect(() => {
    initUser();
  }, [initUser]);

  return (
    <BrowserRouter>
      <Routes>
        {/* 根路径重定向 */}
        <Route path="/" element={<RootRedirect />} />

        {/* 引导页 */}
        <Route path="/onboarding" element={<OnboardingPage />} />

        {/* 主应用（带布局） */}
        <Route element={<Layout />}>
          <Route path="/home" element={<HomePage />} />
          <Route path="/camera" element={<CameraPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/record/:id" element={<RecordDetailPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>

        {/* 404 重定向到首页 */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};
