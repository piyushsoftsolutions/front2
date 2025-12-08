import { useState, useEffect, useMemo } from 'react';
import { Search, Filter, BookmarkCheck, Play, Clock, TrendingUp, Grid, List } from 'lucide-react';
import { Input } from '../../../components/ui/input';
import { Button } from '../../../components/ui/button';
import { Badge } from '../../../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../../components/ui/select';
import { VideoCard } from '../../../components/video/VideoCard';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import {
  setVideos,
  setSearchQuery,
  setSelectedCategory,
  setSelectedDifficulty,
  setSortBy,
  clearVideoFilters,
} from '../slices/videoSlice';
import { videoLibrary } from '../../../data/videoLibrary';
import { Video, VideoCategory, VideoDifficulty } from '../../../types/video';

export function VideoHelpCenter() {
  const dispatch = useAppDispatch();
  const {
    videos,
    searchQuery,
    selectedCategory,
    selectedDifficulty,
    sortBy,
    progress,
    bookmarks,
  } = useAppSelector((state) => state.video);
  const language = useAppSelector((state) => state.ui.language);

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    // Load video library on mount
    dispatch(setVideos(videoLibrary));
  }, [dispatch]);

  const getVideoTitle = (video: Video) => {
    switch (language) {
      case 'hi': return video.titleHi;
      case 'mr': return video.titleMr;
      case 'gu': return video.titleGu;
      case 'ta': return video.titleTa;
      case 'te': return video.titleTe;
      default: return video.title;
    }
  };

  const filteredAndSortedVideos = useMemo(() => {
    let filtered = videos;

    // Apply tab filter
    if (activeTab === 'bookmarked') {
      filtered = filtered.filter(v => bookmarks.includes(v.id));
    } else if (activeTab === 'in-progress') {
      filtered = filtered.filter(v => progress[v.id] && !progress[v.id].completed && progress[v.id].watchedDuration > 0);
    } else if (activeTab === 'completed') {
      filtered = filtered.filter(v => progress[v.id]?.completed);
    }

    // Apply search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(v =>
        getVideoTitle(v).toLowerCase().includes(query) ||
        v.tags.some(tag => tag.toLowerCase().includes(query)) ||
        v.module.toLowerCase().includes(query)
      );
    }

    // Apply category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(v => v.category === selectedCategory);
    }

    // Apply difficulty filter
    if (selectedDifficulty !== 'all') {
      filtered = filtered.filter(v => v.difficulty === selectedDifficulty);
    }

    // Apply sorting
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'popular':
          return b.viewCount - a.viewCount;
        case 'duration':
          return a.duration - b.duration;
        case 'title':
          return getVideoTitle(a).localeCompare(getVideoTitle(b));
        case 'recent':
        default:
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
    });

    return sorted;
  }, [videos, searchQuery, selectedCategory, selectedDifficulty, sortBy, activeTab, bookmarks, progress, language]);

  const categories: { value: VideoCategory | 'all'; label: string }[] = [
    { value: 'all', label: 'All Categories' },
    { value: 'getting-started', label: 'Getting Started' },
    { value: 'masters', label: 'Masters' },
    { value: 'transactions', label: 'Transactions' },
    { value: 'inventory', label: 'Inventory' },
    { value: 'reports', label: 'Reports' },
    { value: 'settings', label: 'Settings' },
    { value: 'advanced', label: 'Advanced' },
  ];

  const difficulties: { value: VideoDifficulty | 'all'; label: string }[] = [
    { value: 'all', label: 'All Levels' },
    { value: 'beginner', label: 'Beginner' },
    { value: 'intermediate', label: 'Intermediate' },
    { value: 'advanced', label: 'Advanced' },
  ];

  const sortOptions = [
    { value: 'recent', label: 'Recently Added' },
    { value: 'popular', label: 'Most Popular' },
    { value: 'duration', label: 'Duration (Short to Long)' },
    { value: 'title', label: 'Title (A-Z)' },
  ];

  const stats = {
    total: videos.length,
    completed: Object.values(progress).filter(p => p.completed).length,
    inProgress: Object.values(progress).filter(p => !p.completed && p.watchedDuration > 0).length,
    bookmarked: bookmarks.length,
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl mb-2">Video Help Center</h1>
        <p className="text-muted-foreground">
          Learn SmartKhata with comprehensive video tutorials for all features
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-orange-600">Total Videos</p>
              <p className="text-2xl text-orange-700">{stats.total}</p>
            </div>
            <Play className="h-8 w-8 text-orange-500" />
          </div>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-green-600">Completed</p>
              <p className="text-2xl text-green-700">{stats.completed}</p>
            </div>
            <TrendingUp className="h-8 w-8 text-green-500" />
          </div>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-amber-600">In Progress</p>
              <p className="text-2xl text-amber-700">{stats.inProgress}</p>
            </div>
            <Clock className="h-8 w-8 text-amber-500" />
          </div>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-yellow-600">Bookmarked</p>
              <p className="text-2xl text-yellow-700">{stats.bookmarked}</p>
            </div>
            <BookmarkCheck className="h-8 w-8 text-yellow-500" />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="all">All Videos ({videos.length})</TabsTrigger>
          <TabsTrigger value="bookmarked">Bookmarked ({stats.bookmarked})</TabsTrigger>
          <TabsTrigger value="in-progress">In Progress ({stats.inProgress})</TabsTrigger>
          <TabsTrigger value="completed">Completed ({stats.completed})</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="space-y-4">
          {/* Search and Filters */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search videos, topics, or modules..."
                value={searchQuery}
                onChange={(e) => dispatch(setSearchQuery(e.target.value))}
                className="pl-10"
              />
            </div>

            <Select
              value={selectedCategory}
              onValueChange={(value) => dispatch(setSelectedCategory(value as VideoCategory | 'all'))}
            >
              <SelectTrigger className="w-full md:w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat.value} value={cat.value}>
                    {cat.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={selectedDifficulty}
              onValueChange={(value) => dispatch(setSelectedDifficulty(value as VideoDifficulty | 'all'))}
            >
              <SelectTrigger className="w-full md:w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {difficulties.map((diff) => (
                  <SelectItem key={diff.value} value={diff.value}>
                    {diff.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={sortBy}
              onValueChange={(value) => dispatch(setSortBy(value as any))}
            >
              <SelectTrigger className="w-full md:w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {sortOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="flex gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setViewMode('grid')}
                className={viewMode === 'grid' ? 'bg-accent' : ''}
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setViewMode('list')}
                className={viewMode === 'list' ? 'bg-accent' : ''}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>

            {(searchQuery || selectedCategory !== 'all' || selectedDifficulty !== 'all') && (
              <Button
                variant="ghost"
                onClick={() => dispatch(clearVideoFilters())}
              >
                Clear Filters
              </Button>
            )}
          </div>

          {/* Video Grid/List */}
          {filteredAndSortedVideos.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No videos found matching your criteria</p>
              <Button
                variant="link"
                onClick={() => dispatch(clearVideoFilters())}
                className="mt-2"
              >
                Clear all filters
              </Button>
            </div>
          ) : (
            <div className={viewMode === 'grid' 
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
              : 'space-y-4'
            }>
              {filteredAndSortedVideos.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}