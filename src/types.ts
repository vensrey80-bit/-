export interface KhmerArticle {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  audienceKh: string;
  readingMinutes: number;
  authorOrSource: string;
  imageUrl?: string;
  imageCaption?: string;
  content: string;
  isCustom?: boolean;
  createdAt: string;
}

export interface KiriVoiceStyle {
  id: string;
  kiriId?: number;
  name: string;
  khmerName: string;
  gender: "Female" | "Male";
  khmerGender: string;
  roleKh: string;
  descriptionKh: string;
  sampleKh: string;
  accentGradient: string;
  previewAudioUrl?: string;
  isEnglish?: boolean;
  isDefault?: boolean;
  isCustomClone?: boolean;
  isVoxCpmPreset?: boolean;
  cfgValue?: number;
  sourceUrl: string;
}

export interface KiriVoiceCatalogResponse {
  voices: KiriVoiceStyle[];
  syncedFromUrl: string;
  voxcpmRepoUrl: string;
  lastSyncedAt: string;
  syncMode: "live" | "fallback";
  kiriApiConfigured: boolean;
}

export type FontSizeOption = 18 | 22 | 26 | 32;
export type FontStyleOption = "sans" | "serif";

export interface ReaderPreferences {
  voiceId: string;
  speed: number;
  fontSize: FontSizeOption;
  fontStyle: FontStyleOption;
  darkMode: boolean;
}

export interface StudioAudioExportResult {
  audioId: string;
  voiceId: string;
  speed: number;
  chunkCount: number;
  durationSeconds: number;
  mp3SizeBytes: number;
  wavSizeBytes: number;
  audioBase64: string;
  mimeType: string;
  streamUrl?: string;
  downloadMp3Url: string;
  downloadWavUrl: string;
  cached: boolean;
}

export interface StudioProgressEvent {
  currentChunk: number;
  totalChunks: number;
}

