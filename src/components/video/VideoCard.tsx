import { Clock, Play, Bookmark, BookmarkCheck, CheckCircle2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Video } from '../../types/video';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { toggleBookmark, setCurrentVideo } from '../../features/video/slices/videoSlice';
import { useNavigate } from 'react-router-dom';

interface VideoCardProps {
  video: Video;
  onPlay?: (video: Video) => void;
}

export function VideoCard({ video, onPlay }: VideoCardProps) {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const language = useAppSelector((state) => state.ui.language);
  const progress = useAppSelector((state) => state.video.progress[video.id]);
  const isBookmarked = useAppSelector((state) => state.video.bookmarks.includes(video.id));

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getVideoTitle = () => {
    switch (language) {
      case 'hi': return video.titleHi;
      case 'mr': return video.titleMr;
      case 'gu': return video.titleGu;
      case 'ta': return video.titleTa;
      case 'te': return video.titleTe;
      default: return video.title;
    }
  };

  const getVideoDescription = () => {
    switch (language) {
      case 'hi': return video.descriptionHi;
      case 'mr': return video.descriptionMr;
      case 'gu': return video.descriptionGu;
      case 'ta': return video.descriptionTa;
      case 'te': return video.descriptionTe;
      default: return video.description;
    }
  };

  const handlePlay = () => {
    dispatch(setCurrentVideo(video));
    if (onPlay) {
      onPlay(video);
    } else {
      navigate(`/video-help/${video.id}`);
    }
  };

  const handleBookmark = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(toggleBookmark(video.id));
  };

  const getProgressPercentage = () => {
    if (!progress) return 0;
    return Math.round((progress.watchedDuration / video.duration) * 100);
  };

  const getThumbnailUrl = () => {
    if (video.thumbnailUrl) return video.thumbnailUrl;
    
    // Default thumbnails based on provider
    switch (video.provider) {
      case 'youtube':
        return `https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg`;
      case 'vimeo':
        return 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400';
      default:
        return 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400';
    }
  };

  return (
    <Card className="group cursor-pointer hover:shadow-lg transition-shadow overflow-hidden" onClick={handlePlay}>
      {/* Thumbnail */}
      <div className="relative aspect-video bg-slate-200 overflow-hidden">
        <img
          src={getThumbnailUrl()}
          alt={getVideoTitle()}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Play Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <div className="bg-white rounded-full p-4">
            <Play className="h-8 w-8 text-primary" fill="currentColor" />
          </div>
        </div>

        {/* Duration Badge */}
        <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
          {formatTime(video.duration)}
        </div>

        {/* Completed Badge */}
        {progress?.completed && (
          <div className="absolute top-2 left-2">
            <Badge className="bg-green-600 text-white flex items-center gap-1">
              <CheckCircle2 className="h-3 w-3" />
              Completed
            </Badge>
          </div>
        )}

        {/* Progress Bar */}
        {progress && !progress.completed && progress.watchedDuration > 0 && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/50">
            <div 
              className="h-full bg-primary transition-all"
              style={{ width: `${getProgressPercentage()}%` }}
            />
          </div>
        )}
      </div>

      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-base line-clamp-2 group-hover:text-primary transition-colors">
            {getVideoTitle()}
          </CardTitle>
          <Button
            variant="ghost"
            size="sm"
            className="shrink-0 h-8 w-8 p-0"
            onClick={handleBookmark}
          >
            {isBookmarked ? (
              <BookmarkCheck className="h-4 w-4 text-primary" />
            ) : (
              <Bookmark className="h-4 w-4" />
            )}
          </Button>
        </div>
        <CardDescription className="line-clamp-2 text-sm">
          {getVideoDescription()}
        </CardDescription>
      </CardHeader>

      <CardContent className="pt-0">
        <div className="flex items-center gap-2 flex-wrap">
          <Badge variant="outline" className="text-xs capitalize">
            {video.difficulty}
          </Badge>
          <Badge variant="secondary" className="text-xs">
            {video.category.replace('-', ' ')}
          </Badge>
          <span className="text-xs text-muted-foreground">
            {video.viewCount} views
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
