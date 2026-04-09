import React from 'react';
import { motion } from 'framer-motion';

export interface MoodOption {
  emoji: string;
  label: string;
  color: string;
}

const MOOD_OPTIONS: MoodOption[] = [
  { emoji: '😊', label: '开心', color: '#FFD93D' },
  { emoji: '😍', label: '喜爱', color: '#FF6B6B' },
  { emoji: '🥰', label: '幸福', color: '#FFB6C1' },
  { emoji: '😌', label: '平静', color: '#87CEEB' },
  { emoji: '🤗', label: '温暖', color: '#95E1D3' },
  { emoji: '😎', label: '酷', color: '#636E72' },
  { emoji: '🌟', label: '兴奋', color: '#FFD93D' },
];

interface MoodSelectorProps {
  selectedMood?: MoodOption | null;
  onSelect: (mood: MoodOption) => void;
}

export const MoodSelector: React.FC<MoodSelectorProps> = ({ selectedMood, onSelect }) => {
  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {MOOD_OPTIONS.map((mood) => {
        const isSelected = selectedMood?.emoji === mood.emoji;
        return (
          <motion.button
            key={mood.emoji}
            onClick={() => onSelect(mood)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className={`
              flex flex-col items-center justify-center w-16 h-16 rounded-2xl
              transition-all duration-200
              ${isSelected ? 'shadow-lg' : 'shadow'}
            `}
            style={{
              backgroundColor: isSelected ? mood.color : '#FFFFFF',
              border: isSelected ? `2px solid ${mood.color}` : '2px solid transparent',
            }}
          >
            <span className="text-2xl mb-1">{mood.emoji}</span>
            <span 
              className="text-xs font-medium"
              style={{ color: isSelected ? '#FFFFFF' : '#636E72' }}
            >
              {mood.label}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
};

export { MOOD_OPTIONS };
