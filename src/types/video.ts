// Video Help System Types

export type VideoProvider = 'youtube' | 'vimeo' | 'supabase';
export type VideoDifficulty = 'beginner' | 'intermediate' | 'advanced';
export type VideoCategory = 
  | 'getting-started'
  | 'masters'
  | 'transactions'
  | 'inventory'
  | 'reports'
  | 'settings'
  | 'advanced';

export interface VideoChapter {
  id: string;
  title: string;
  titleHi: string;
  titleMr: string;
  titleGu: string;
  titleTa: string;
  titleTe: string;
  startTime: number; // in seconds
}

export interface VideoSubtitle {
  language: 'en' | 'hi' | 'mr' | 'gu' | 'ta' | 'te';
  label: string;
  url: string;
}

export interface Video {
  id: string;
  title: string;
  titleHi: string;
  titleMr: string;
  titleGu: string;
  titleTa: string;
  titleTe: string;
  description: string;
  descriptionHi: string;
  descriptionMr: string;
  descriptionGu: string;
  descriptionTa: string;
  descriptionTe: string;
  module: string; // e.g., 'sales-invoice', 'voucher-entry'
  category: VideoCategory;
  difficulty: VideoDifficulty;
  duration: number; // in seconds
  thumbnailUrl: string;
  provider: VideoProvider;
  videoId: string; // YouTube ID, Vimeo ID, or Supabase path
  videoUrl?: string; // Full URL for direct embedding
  chapters?: VideoChapter[];
  subtitles?: VideoSubtitle[];
  tags: string[];
  relatedModules: string[];
  createdAt: string;
  updatedAt: string;
  viewCount: number;
}

export interface VideoProgress {
  videoId: string;
  watchedDuration: number; // in seconds
  completed: boolean;
  lastWatchedAt: string;
  bookmarked: boolean;
}

export interface VideoState {
  videos: Video[];
  progress: Record<string, VideoProgress>; // videoId -> progress
  bookmarks: string[]; // array of video IDs
  currentVideo: Video | null;
  searchQuery: string;
  selectedCategory: VideoCategory | 'all';
  selectedDifficulty: VideoDifficulty | 'all';
  sortBy: 'recent' | 'popular' | 'duration' | 'title';
}
