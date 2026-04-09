import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ONBOARDING_STEPS } from '@/types/record';
import { OnboardingSlide } from '@/components/OnboardingSlide';
import { onboardingStorage } from '@/utils/storage';

export const OnboardingPage: React.FC = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);

  const totalSteps = ONBOARDING_STEPS.length;
  const isLastStep = currentStep === totalSteps - 1;

  const handleNext = () => {
    if (isLastStep) {
      // 完成引导
      onboardingStorage.set(true);
      navigate('/home', { replace: true });
    } else {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleSkip = () => {
    onboardingStorage.set(true);
    navigate('/home', { replace: true });
  };

  return (
    <div className="min-h-screen bg-warm flex flex-col">
      {/* 跳过按钮 */}
      <div className="flex justify-end px-4 pt-6">
        <button
          onClick={handleSkip}
          className="text-text-light text-sm px-4 py-2"
        >
          跳过
        </button>
      </div>

      {/* 轮播内容 */}
      <div className="flex-1 relative overflow-hidden">
        <div
          className="flex h-full transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${currentStep * 100}%)` }}
        >
          {ONBOARDING_STEPS.map((step, index) => (
            <OnboardingSlide
              key={step.title}
              step={step}
              isActive={index === currentStep}
            />
          ))}
        </div>
      </div>

      {/* 底部操作 */}
      <div className="content-container mx-auto px-8 pb-12 pt-6">
        {/* 指示器 */}
        <div className="flex justify-center gap-2 mb-8">
          {ONBOARDING_STEPS.map((_, index) => (
            <motion.div
              key={index}
              animate={{
                width: index === currentStep ? '24px' : '8px',
                backgroundColor: index === currentStep ? '#FF6B6B' : '#E0E0E0',
              }}
              className="h-2 rounded-full"
            />
          ))}
        </div>

        {/* 按钮 */}
        <motion.button
          onClick={handleNext}
          whileTap={{ scale: 0.95 }}
          className="w-full bg-coral-500 text-white py-4 rounded-card font-medium text-lg shadow-soft"
        >
          {isLastStep ? '开始探索 🌈' : '继续 →'}
        </motion.button>
      </div>
    </div>
  );
};
