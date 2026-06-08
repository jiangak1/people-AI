import { create } from 'zustand';
import type {
  StepIndex,
  ProductAsset,
  ProductAnalysis,
  Avatar,
  Scene,
  VoiceConfig,
  VoiceId,
  GenerationConfig,
  GenerationTask,
  Resolution,
  VideoModel,
} from '../types';

interface WizardState {
  currentStep: StepIndex;
  direction: 'forward' | 'backward';
  completedSteps: StepIndex[];

  productAssets: ProductAsset[];
  productAnalysis: ProductAnalysis | null;
  isAnalyzing: boolean;
  analysisComplete: boolean;

  avatar: Avatar | null;
  avatarAngleIndex: number;

  scene: Scene | null;

  script: string;
  voice: VoiceConfig;
  isGeneratingScript: boolean;
  scriptComplete: boolean;

  generationConfig: GenerationConfig;
  generationTask: GenerationTask | null;
  isGenerating: boolean;
  generationTriggered: boolean;

  nextStep: () => boolean;
  prevStep: () => void;
  jumpStep: (step: StepIndex) => void;

  setProductAssets: (assets: ProductAsset[]) => void;
  setProductAnalysis: (analysis: ProductAnalysis) => void;
  setIsAnalyzing: (v: boolean) => void;

  setAvatar: (avatar: Avatar, angleIndex: number) => void;
  setScene: (scene: Scene) => void;

  setScript: (script: string) => void;
  setVoice: (voice: VoiceConfig) => void;
  setIsGeneratingScript: (v: boolean) => void;

  setGenerationConfig: (config: GenerationConfig) => void;
  setGenerationTask: (task: GenerationTask) => void;
  setIsGenerating: (v: boolean) => void;
}

const stepValidators: Record<number, (s: WizardState) => boolean> = {
  0: (s) => s.productAssets.length > 0,
  1: (s) => s.productAnalysis !== null && !s.isAnalyzing,
  2: (s) => s.avatar !== null,
  3: (s) => s.scene !== null,
  4: (s) => s.script.length > 0 && !s.isGeneratingScript,
  5: () => true,
  6: (s) => s.generationTask?.status === 'completed',
};

export const useWizardStore = create<WizardState>((set, get) => ({
  currentStep: 0,
  direction: 'forward',
  completedSteps: [],

  productAssets: [],
  productAnalysis: null,
  isAnalyzing: false,
  analysisComplete: false,

  avatar: null,
  avatarAngleIndex: 0,

  scene: null,

  script: '姐妹们！\n这条裙子真的太会显瘦了！\n法式翻领设计特别显气质，\n高腰收腰版型直接拉长比例，\n胯宽腿粗都能轻松遮住，\n上身就是温温柔柔的法式甜妹感！',
  voice: { voiceId: 'gentle-female' as VoiceId, speed: 1.0 },
  isGeneratingScript: false,
  scriptComplete: true,

  generationConfig: {
    model: 'seedance2.0' as VideoModel,
    resolution: 'hd' as Resolution,
    exportFormat: 'MP4 (H.264)',
  },
  generationTask: null,
  isGenerating: false,
  generationTriggered: false,

  nextStep: () => {
    const state = get();
    const validator = stepValidators[state.currentStep];
    if (validator && !validator(state)) return false;

    const next = (state.currentStep + 1) as StepIndex;
    if (next > 6) return false;

    const newCompleted = state.completedSteps.includes(state.currentStep)
      ? state.completedSteps
      : [...state.completedSteps, state.currentStep];

    set({
      currentStep: next,
      direction: 'forward',
      completedSteps: newCompleted,
    });
    return true;
  },

  prevStep: () => {
    const state = get();
    if (state.currentStep === 0) return;
    const target = (state.currentStep - 1) as StepIndex;
    set({
      currentStep: target,
      direction: 'backward',
      completedSteps: state.completedSteps.filter((s) => s < target),
    });
  },

  jumpStep: (step: StepIndex) => {
    const state = get();
    if (!state.completedSteps.includes(step) && step > state.currentStep) return;
    set({
      currentStep: step,
      direction: step > state.currentStep ? 'forward' : 'backward',
      completedSteps:
        step < state.currentStep
          ? state.completedSteps.filter((s) => s < step)
          : state.completedSteps,
    });
  },

  setProductAssets: (assets) => set({ productAssets: assets }),
  setProductAnalysis: (analysis) =>
    set({ productAnalysis: analysis, analysisComplete: true, isAnalyzing: false }),
  setIsAnalyzing: (v) => set({ isAnalyzing: v }),

  setAvatar: (avatar, angleIndex) => set({ avatar, avatarAngleIndex: angleIndex }),
  setScene: (scene) => set({ scene }),

  setScript: (script) => set({ script, scriptComplete: true, isGeneratingScript: false }),
  setVoice: (voice) => set({ voice }),
  setIsGeneratingScript: (v) => set({ isGeneratingScript: v }),

  setGenerationConfig: (config) => set({ generationConfig: config }),
  setGenerationTask: (task) => set({ generationTask: task, isGenerating: task.status === 'processing' }),
  setIsGenerating: (v) => set({ isGenerating: v, generationTriggered: v ? true : get().generationTriggered }),
}));
