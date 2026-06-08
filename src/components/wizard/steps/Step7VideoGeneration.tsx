import { useState, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { useWizardStore } from '../../../store/wizardStore';
import { generateVideoAgent } from '../../../agents/generateVideoAgent';
import { useToast } from '../../shared/Toast';
import type { GenerationTask, Resolution, VideoModel } from '../../../types';

export function Step7VideoGeneration() {
  const config = useWizardStore((s) => s.generationConfig);
  const task = useWizardStore((s) => s.generationTask);
  const isGenerating = useWizardStore((s) => s.isGenerating);
  const generationTriggered = useWizardStore((s) => s.generationTriggered);
  const setGenerationConfig = useWizardStore((s) => s.setGenerationConfig);
  const setGenerationTask = useWizardStore((s) => s.setGenerationTask);
  const setIsGenerating = useWizardStore((s) => s.setIsGenerating);
  const { showToast } = useToast();
  const btnRef = useRef<HTMLButtonElement>(null);

  const handleGenerate = useCallback(async () => {
    setIsGenerating(true);
    if (btnRef.current) {
      gsap.to(btnRef.current, { scale: 0.96, duration: 0.1, onComplete: () => {
        gsap.to(btnRef.current!, { scale: 1, duration: 0.3, ease: 'back.out(2)' });
      }});
    }

    const result = await generateVideoAgent((t: GenerationTask) => {
      setGenerationTask(t);
    });
    setGenerationTask(result);
    showToast('视频生成完成！');
  }, [setIsGenerating, setGenerationTask, showToast]);

  const resolutions: { key: Resolution; label: string }[] = [
    { key: 'smooth', label: '流畅' },
    { key: 'hd', label: '高清' },
    { key: 'ultra-hd', label: '超清' },
  ];

  const models: VideoModel[] = ['seedance2.0', 'kling'];

  return (
    <div className="w-full">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">视频生成</h1>
        <p className="text-sm text-slate-500 mt-1">确认设置并开始生成数字人视频</p>
      </header>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex-1 space-y-4">
            {/* Model */}
            <div className="flex items-center space-x-3">
              <span className="text-xs text-slate-400 w-16">模型选择:</span>
              <div className="relative">
                <select
                  className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-purple-100 focus:border-brand appearance-none pr-8"
                  value={config.model}
                  onChange={(e) => setGenerationConfig({ ...config, model: e.target.value as VideoModel })}
                  disabled={isGenerating}
                >
                  {models.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
                <iconify-icon class="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none text-xs" icon="ph:caret-down-bold" />
              </div>
            </div>

            {/* Resolution */}
            <div className="flex items-center space-x-3">
              <span className="text-xs text-slate-400 w-16">清晰度:</span>
              <div className="flex bg-slate-100 p-1 rounded-lg">
                {resolutions.map((r) => (
                  <button
                    key={r.key}
                    className={`px-3 py-1 text-[10px] rounded-md transition-all ${
                      config.resolution === r.key
                        ? 'bg-white text-brand shadow-sm font-bold'
                        : 'text-slate-500 hover:text-slate-700'
                    }`}
                    onClick={() => setGenerationConfig({ ...config, resolution: r.key })}
                    disabled={isGenerating}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Format */}
            <div className="flex items-center space-x-3 border-t border-slate-100 pt-3">
              <span className="text-xs text-slate-400">导出格式:</span>
              <span className="text-xs font-medium text-slate-700">{config.exportFormat}</span>
            </div>
          </div>

          {/* Generate Button */}
          <div className="flex flex-col items-center md:items-end space-y-3">
            <button
              ref={btnRef}
              className="w-full md:w-64 py-4 bg-gradient-to-r from-brand to-brand-dark text-white font-bold rounded-xl shadow-lg shadow-brand-100 hover:shadow-brand-200 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center space-x-2 disabled:opacity-60 disabled:cursor-not-allowed will-change-transform"
              onClick={handleGenerate}
              disabled={isGenerating}
            >
              <iconify-icon class="text-xl" icon="ph:magic-wand-fill" />
              <span>{generationTriggered && task?.status === 'completed' ? '重新生成' : '开始生成视频'}</span>
            </button>
            <p className="text-[10px] text-slate-400">预计生成时间约 2-5 分钟 | 消耗 10 算力点</p>
          </div>
        </div>

        {/* Progress */}
        {task && (
          <div className="mt-6 pt-6 border-t border-slate-100">
            <div className="flex justify-between text-xs text-slate-500 mb-2">
              <span>{task.status === 'completed' ? '生成完成' : task.status === 'processing' ? '正在生成...' : '等待中'}</span>
              <span>{task.estimatedTime}</span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  task.status === 'completed' ? 'bg-green-500' : task.status === 'failed' ? 'bg-red-500' : 'bg-brand'
                }`}
                style={{ width: `${task.progress}%` }}
              />
            </div>
            <p className="text-xs text-slate-400 mt-2 text-center">{task.progress}%</p>

            {/* Completion Preview */}
            {task.status === 'completed' && task.videoUrl && (
              <div className="mt-6 aspect-video bg-slate-900 rounded-xl relative overflow-hidden group max-w-lg mx-auto">
                <img src={task.videoUrl} alt="Generated video" className="w-full h-full object-cover opacity-60" />
                <button className="absolute inset-0 m-auto w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform">
                  <iconify-icon class="text-2xl ml-1" icon="ph:play-fill" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Step7VideoGeneration;
