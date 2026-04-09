import React, { useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTaskStore } from '@/store/taskStore';
import { useRecordStore } from '@/store/recordStore';
import { useUserStore } from '@/store/userStore';
import { useUIStore } from '@/store/uiStore';
import { MoodSelector, MoodOption } from '@/components/MoodSelector';
import { compressAndConvertToBase64 } from '@/utils/imageCompressor';

type Step = 'photo' | 'mood' | 'note' | 'done';

export const CameraPage: React.FC = () => {
  const navigate = useNavigate();
  const todayTask = useTaskStore(state => state.todayTask);
  const addRecord = useRecordStore(state => state.addRecord);
  const recordCheckIn = useUserStore(state => state.recordCheckIn);
  const showToast = useUIStore(state => state.showToast);

  const [step, setStep] = useState<Step>('photo');
  const [photo, setPhoto] = useState<string | null>(null);
  const [selectedMood, setSelectedMood] = useState<MoodOption | null>(null);
  const [note, setNote] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // 从相册选择或拍照
  const handleChoosePhoto = useCallback((useCamera: boolean) => {
    if (fileInputRef.current) {
      (fileInputRef.current as HTMLInputElement & { capture: string }).capture = useCamera ? 'environment' : '';
      fileInputRef.current.click();
    }
  }, []);

  // 处理文件选择
  const handleFileChange = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      showToast('正在处理图片...', 'info');
      const base64 = await compressAndConvertToBase64(file, {
        maxWidthOrHeight: 1920,
        maxSizeMB: 1,
        initialQuality: 0.8,
      });
      setPhoto(base64);
      setStep('mood');
      showToast('图片处理完成！', 'success');
    } catch (error) {
      showToast('图片处理失败，请重试', 'error');
    }

    // 清空 input 以便下次可以选择同一文件
    e.target.value = '';
  }, [showToast]);

  // 保存记录
  const handleSave = useCallback(() => {
    if (!photo || !selectedMood || !todayTask) return;

    addRecord({
      taskId: todayTask.id,
      taskName: todayTask.taskName,
      photo,
      mood: selectedMood.emoji,
      moodLabel: selectedMood.label,
      moodColor: selectedMood.color,
      note: note.trim() || undefined,
    });

    recordCheckIn();
    setStep('done');
  }, [photo, selectedMood, todayTask, note, addRecord, recordCheckIn]);

  // 重置
  const handleReset = useCallback(() => {
    setStep('photo');
    setPhoto(null);
    setSelectedMood(null);
    setNote('');
  }, []);

  return (
    <div className="min-h-screen bg-warm">
      {/* 隐藏的文件输入 */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      <AnimatePresence mode="wait">
        {/* 步骤1: 选择照片 */}
        {step === 'photo' && (
          <motion.div
            key="photo"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 30 }}
            className="min-h-screen flex flex-col"
          >
            {/* 顶部导航 */}
            <div className="px-4 pt-6 pb-4 bg-white">
              <button
                onClick={() => navigate('/home')}
                className="text-text-light text-sm"
              >
                ← 返回
              </button>
            </div>

            {/* 任务提示 */}
            {todayTask && (
              <div className="px-4 py-3">
                <div className="bg-coral-50 rounded-card p-4">
                  <p className="text-sm text-text-light mb-1">今日任务</p>
                  <h3 className="text-lg font-bold text-text">{todayTask.taskName}</h3>
                  <p className="text-sm text-text-light mt-1">{todayTask.description}</p>
                </div>
              </div>
            )}

            {/* 操作区 */}
            <div className="flex-1 flex flex-col items-center justify-center px-8 gap-6">
              <motion.button
                onClick={() => handleChoosePhoto(true)}
                whileTap={{ scale: 0.95 }}
                className="w-full bg-coral-500 text-white py-4 rounded-card font-medium text-lg shadow-soft"
              >
                📷 拍照
              </motion.button>

              <motion.button
                onClick={() => handleChoosePhoto(false)}
                whileTap={{ scale: 0.95 }}
                className="w-full bg-white text-text py-4 rounded-card font-medium text-lg shadow-soft"
              >
                🖼️ 从相册选择
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* 步骤2: 选择心情 */}
        {step === 'mood' && photo && (
          <motion.div
            key="mood"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 30 }}
            className="min-h-screen flex flex-col"
          >
            <div className="px-4 pt-6 pb-4 bg-white">
              <button
                onClick={() => setStep('photo')}
                className="text-text-light text-sm"
              >
                ← 上一步
              </button>
            </div>

            <div className="flex-1 px-4 space-y-6">
              {/* 照片预览 */}
              <div className="rounded-card overflow-hidden shadow-soft mx-auto img-preview">
                <img src={photo} alt="拍摄的照片" className="w-full max-h-64 object-cover" />
              </div>

              {/* 心情选择 */}
              <div>
                <h3 className="text-base font-bold text-text mb-4 text-center">
                  你现在的心情是怎样的？
                </h3>
                <MoodSelector
                  selectedMood={selectedMood}
                  onSelect={setSelectedMood}
                />
              </div>

              {/* 下一步 */}
              <motion.button
                onClick={() => setStep('note')}
                whileTap={{ scale: 0.95 }}
                disabled={!selectedMood}
                className={`w-full py-3.5 rounded-card font-medium text-base ${
                  selectedMood
                    ? 'bg-coral-500 text-white shadow-soft'
                    : 'bg-gray-200 text-gray-400'
                }`}
              >
                下一步 →
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* 步骤3: 添加备注 */}
        {step === 'note' && photo && selectedMood && (
          <motion.div
            key="note"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 30 }}
            className="min-h-screen flex flex-col"
          >
            <div className="px-4 pt-6 pb-4 bg-white">
              <button
                onClick={() => setStep('mood')}
                className="text-text-light text-sm"
              >
                ← 上一步
              </button>
            </div>

            <div className="flex-1 px-4 space-y-6">
              {/* 照片和心情预览 */}
              <div className="flex items-center gap-3 bg-white rounded-card p-3 shadow-soft">
                <img src={photo} alt="拍摄的照片" className="img-thumbnail rounded-lg object-cover" />
                <div>
                  <p className="font-medium text-text">{todayTask?.taskName}</p>
                  <p className="text-sm">
                    {selectedMood.emoji} {selectedMood.label}
                  </p>
                </div>
              </div>

              {/* 文字记录 */}
              <div>
                <h3 className="text-base font-bold text-text mb-3">
                  想记录些什么吗？（可选）
                </h3>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="写下此刻的感受..."
                  maxLength={500}
                  className="w-full h-32 p-4 border border-gray-200 rounded-card resize-none focus:outline-none focus:ring-2 focus:ring-coral-300 bg-white"
                />
                <p className="text-xs text-text-light text-right mt-1">
                  {note.length}/500
                </p>
              </div>

              {/* 保存按钮 */}
              <motion.button
                onClick={handleSave}
                whileTap={{ scale: 0.95 }}
                className="w-full bg-coral-500 text-white py-4 rounded-card font-medium text-lg shadow-soft"
              >
                ✨ 保存记录
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* 步骤4: 完成 */}
        {step === 'done' && (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="min-h-screen flex flex-col items-center justify-center px-8"
          >
            <motion.span
              className="text-8xl mb-6"
              animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
              transition={{ duration: 0.6 }}
            >
              🎉
            </motion.span>
            <h2 className="text-2xl font-bold text-text mb-2">太棒了！</h2>
            <p className="text-text-light text-center mb-8">
              今天的记录已完成，继续保持哦！
            </p>
            <div className="flex gap-4 w-full">
              <motion.button
                onClick={handleReset}
                whileTap={{ scale: 0.95 }}
                className="flex-1 bg-white text-text py-3.5 rounded-card font-medium shadow-soft"
              >
                📷 再拍一张
              </motion.button>
              <motion.button
                onClick={() => navigate('/home')}
                whileTap={{ scale: 0.95 }}
                className="flex-1 bg-coral-500 text-white py-3.5 rounded-card font-medium shadow-soft"
              >
                🏠 返回首页
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
