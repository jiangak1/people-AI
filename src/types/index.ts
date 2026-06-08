// ── Step 1: Product Upload ──
export interface ProductAsset {
  id: string;
  previewUrl: string;
  name: string;
}

// ── Step 2: AI Analysis ──
export interface ProductAnalysis {
  productName: string;
  styles: string[];
  targetAudience: string[];
  sellingPoints: string[];
  generatedAt: number;
}

// ── Step 3: Avatar ──
export interface AvatarAngle {
  label: string;
  gradient: string;
  svg: string;
  imageUrl?: string;
}

export interface Avatar {
  id: string;
  name: string;
  desc: string;
  tags: string[];
  defaultGradient: string;
  angles: AvatarAngle[];
  thumbnailUrl?: string;
}

// ── Step 4: Scene ──
export interface Scene {
  id: string;
  name: string;
  gradient: string;
  imageUrl?: string;
}

// ── Step 5: Script & Voice ──
export type VoiceId = 'gentle-female' | 'energetic-male' | 'professional' | 'intellectual-female';

export interface VoiceOption {
  id: VoiceId;
  label: string;
}

export interface VoiceConfig {
  voiceId: VoiceId;
  speed: number; // 0.5 - 2.0
}

// ── Step 7: Generation ──
export type VideoModel = 'seedance2.0' | 'kling';
export type Resolution = 'smooth' | 'hd' | 'ultra-hd';

export interface GenerationConfig {
  model: VideoModel;
  resolution: Resolution;
  exportFormat: string;
}

export type GenerationStatus = 'pending' | 'processing' | 'completed' | 'failed';

export interface GenerationTask {
  id: string;
  status: GenerationStatus;
  progress: number;
  startedAt: number;
  estimatedTime: string;
  videoUrl?: string;
}

// ── Wizard ──
export type StepIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export interface StepDefinition {
  index: StepIndex;
  label: string;
  subtitle: string;
  icon: string;
}
