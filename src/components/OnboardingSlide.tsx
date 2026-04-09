import React from 'react';
import { motion } from 'framer-motion';
import { OnboardingStep } from '@/types/record';

interface OnboardingSlideProps {
  step: OnboardingStep;
  isActive: boolean;
}

export const OnboardingSlide: React.FC<OnboardingSlideProps> = ({ step, isActive }) => {
  return (
    <motion.div
      className={`w-full flex-shrink-0 flex flex-col items-center justify-center px-8 ${step.bgColor}`}
      initial={{ opacity: 0, x: 50 }}
      animate={{
        opacity: isActive ? 1 : 0.5,
        x: 0,
        scale: isActive ? 1 : 0.95,
      }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      {/* 大 emoji */}
      <motion.span
        className="text-8xl mb-8"
        animate={isActive ? {
          scale: [1, 1.1, 1],
          rotate: [0, 5, -5, 0],
        } : {}}
        transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
      >
        {step.emoji}
      </motion.span>

      {/* 标题 */}
      <h2 className="text-2xl font-bold text-text mb-4 text-center">
        {step.title}
      </h2>

      {/* 描述 */}
      <p className="text-text-light text-center leading-relaxed text-base px-4">
        {step.description}
      </p>
    </motion.div>
  );
};
