import type { GenerationTask } from '../types';

let taskCounter = 0;

export async function generateVideoAgent(
  onProgress: (task: GenerationTask) => void,
): Promise<GenerationTask> {
  const id = `task-${++taskCounter}-${Date.now()}`;
  const totalSteps = 16;
  const stepDelay = 500;

  for (let i = 0; i <= totalSteps; i++) {
    await new Promise((r) => setTimeout(r, stepDelay));
    const progress = Math.round((i / totalSteps) * 100);
    const task: GenerationTask = {
      id,
      status: progress >= 100 ? 'completed' : 'processing',
      progress,
      startedAt: Date.now(),
      estimatedTime:
        progress >= 100 ? '完成' : `预计剩余 ${Math.ceil((totalSteps - i) * stepDelay / 1000)} 秒`,
      ...(progress >= 100 ? { videoUrl: 'https://modao.cc/agent-py/media/generated_images/2026-06-05/3d67fe6b08014e7288c9c775befa1ce7.jpg' } : {}),
    };
    onProgress(task);
  }

  return {
    id,
    status: 'completed',
    progress: 100,
    startedAt: Date.now(),
    estimatedTime: '完成',
    videoUrl: 'https://modao.cc/agent-py/media/generated_images/2026-06-05/3d67fe6b08014e7288c9c775befa1ce7.jpg',
  };
}
