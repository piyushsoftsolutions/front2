import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Video, VideoProgress, VideoState, VideoCategory, VideoDifficulty } from '../../../types/video';

const initialState: VideoState = {
  videos: [],
  progress: {},
  bookmarks: [],
  currentVideo: null,
  searchQuery: '',
  selectedCategory: 'all',
  selectedDifficulty: 'all',
  sortBy: 'recent',
};

const videoSlice = createSlice({
  name: 'video',
  initialState,
  reducers: {
    setVideos: (state, action: PayloadAction<Video[]>) => {
      state.videos = action.payload;
    },
    setCurrentVideo: (state, action: PayloadAction<Video | null>) => {
      state.currentVideo = action.payload;
    },
    updateVideoProgress: (state, action: PayloadAction<{ videoId: string; watchedDuration: number; completed: boolean }>) => {
      const { videoId, watchedDuration, completed } = action.payload;
      state.progress[videoId] = {
        videoId,
        watchedDuration,
        completed,
        lastWatchedAt: new Date().toISOString(),
        bookmarked: state.progress[videoId]?.bookmarked || false,
      };
    },
    toggleBookmark: (state, action: PayloadAction<string>) => {
      const videoId = action.payload;
      const isBookmarked = state.bookmarks.includes(videoId);
      
      if (isBookmarked) {
        state.bookmarks = state.bookmarks.filter(id => id !== videoId);
      } else {
        state.bookmarks.push(videoId);
      }
      
      if (state.progress[videoId]) {
        state.progress[videoId].bookmarked = !isBookmarked;
      } else {
        state.progress[videoId] = {
          videoId,
          watchedDuration: 0,
          completed: false,
          lastWatchedAt: new Date().toISOString(),
          bookmarked: !isBookmarked,
        };
      }
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    setSelectedCategory: (state, action: PayloadAction<VideoCategory | 'all'>) => {
      state.selectedCategory = action.payload;
    },
    setSelectedDifficulty: (state, action: PayloadAction<VideoDifficulty | 'all'>) => {
      state.selectedDifficulty = action.payload;
    },
    setSortBy: (state, action: PayloadAction<'recent' | 'popular' | 'duration' | 'title'>) => {
      state.sortBy = action.payload;
    },
    markVideoAsCompleted: (state, action: PayloadAction<string>) => {
      const videoId = action.payload;
      if (state.progress[videoId]) {
        state.progress[videoId].completed = true;
      } else {
        state.progress[videoId] = {
          videoId,
          watchedDuration: 0,
          completed: true,
          lastWatchedAt: new Date().toISOString(),
          bookmarked: false,
        };
      }
    },
    incrementViewCount: (state, action: PayloadAction<string>) => {
      const videoId = action.payload;
      const video = state.videos.find(v => v.id === videoId);
      if (video) {
        video.viewCount += 1;
      }
    },
    clearVideoFilters: (state) => {
      state.searchQuery = '';
      state.selectedCategory = 'all';
      state.selectedDifficulty = 'all';
      state.sortBy = 'recent';
    },
  },
});

export const {
  setVideos,
  setCurrentVideo,
  updateVideoProgress,
  toggleBookmark,
  setSearchQuery,
  setSelectedCategory,
  setSelectedDifficulty,
  setSortBy,
  markVideoAsCompleted,
  incrementViewCount,
  clearVideoFilters,
} = videoSlice.actions;

export default videoSlice.reducer;
