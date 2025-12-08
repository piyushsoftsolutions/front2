import { useState, useEffect, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize, Settings, Clock, Bookmark, BookmarkCheck } from 'lucide-react';
import { Button } from '../ui/button';
import { Slider } from '../ui/slider';
import { Badge } from '../ui/badge';
import { Video, VideoChapter } from '../../types/video';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { updateVideoProgress, toggleBookmark, incrementViewCount } from '../../features/video/slices/videoSlice';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';

interface VideoPlayerProps {
  video: Video;
  autoPlay?: boolean;
  showChapters?: boolean;
  onComplete?: () => void;
}

export function VideoPlayer({ video, autoPlay = false, showChapters = true, onComplete }: VideoPlayerProps) {
  const dispatch = useAppDispatch();
  const language = useAppSelector((state) => state.ui.language);
  const progress = useAppSelector((state) => state.video.progress[video.id]);
  const isBookmarked = useAppSelector((state) => state.video.bookmarks.includes(video.id));
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(progress?.watchedDuration || 0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState('1');
  const [showControls, setShowControls] = useState(true);
  const [selectedChapter, setSelectedChapter] = useState<VideoChapter | null>(null);
  
  const playerRef = useRef<HTMLDivElement>(null);
  const progressInterval = useRef<NodeJS.Timeout>();

  useEffect(() => {
    // Increment view count on mount
    dispatch(incrementViewCount(video.id));
  }, [video.id, dispatch]);

  useEffect(() => {
    // Save progress every 5 seconds
    if (isPlaying) {
      progressInterval.current = setInterval(() => {
        const completed = currentTime >= video.duration * 0.95; // 95% completion
        dispatch(updateVideoProgress({
          videoId: video.id,
          watchedDuration: currentTime,
          completed,
        }));
        
        if (completed && onComplete) {
          onComplete();
        }
      }, 5000);
    }
    
    return () => {
      if (progressInterval.current) {
        clearInterval(progressInterval.current);
      }
    };
  }, [isPlaying, currentTime, video.id, video.duration, dispatch, onComplete]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleVolumeToggle = () => {
    setIsMuted(!isMuted);
  };

  const handleFullscreen = () => {
    if (playerRef.current) {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        playerRef.current.requestFullscreen();
      }
    }
  };

  const handleBookmark = () => {
    dispatch(toggleBookmark(video.id));
  };

  const handleChapterClick = (chapter: VideoChapter) => {
    setSelectedChapter(chapter);
    setCurrentTime(chapter.startTime);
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

  const getChapterTitle = (chapter: VideoChapter) => {
    switch (language) {
      case 'hi': return chapter.titleHi;
      case 'mr': return chapter.titleMr;
      case 'gu': return chapter.titleGu;
      case 'ta': return chapter.titleTa;
      case 'te': return chapter.titleTe;
      default: return chapter.title;
    }
  };

  const getEmbedUrl = () => {
    switch (video.provider) {
      case 'youtube':
        return `https://www.youtube.com/embed/${video.videoId}?autoplay=${autoPlay ? 1 : 0}&start=${Math.floor(currentTime)}`;
      case 'vimeo':
        return `https://player.vimeo.com/video/${video.videoId}?autoplay=${autoPlay ? 1 : 0}#t=${Math.floor(currentTime)}s`;
      case 'supabase':
        return video.videoUrl || '';
      default:
        return '';
    }
  };

  return (
    <div className="space-y-4">
      {/* Video Player */}
      <div 
        ref={playerRef}
        className="relative bg-black rounded-lg overflow-hidden aspect-video"
        onMouseEnter={() => setShowControls(true)}
        onMouseLeave={() => setShowControls(isPlaying ? false : true)}
      >
        {/* Video Embed */}
        <iframe
          src={getEmbedUrl()}
          className="w-full h-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />

        {/* Custom Controls Overlay (for display only, actual controls from iframe) */}
        {showControls && (
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
            {/* Progress Bar */}
            <div className="mb-4">
              <Slider
                value={[currentTime]}
                max={video.duration}
                step={1}
                onValueChange={(value) => setCurrentTime(value[0])}
                className="cursor-pointer"
              />
              <div className="flex justify-between text-xs text-white mt-1">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(video.duration)}</span>
              </div>
            </div>

            {/* Control Buttons */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handlePlayPause}
                  className="text-white hover:text-white hover:bg-white/20"
                >
                  {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                </Button>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleVolumeToggle}
                  className="text-white hover:text-white hover:bg-white/20"
                >
                  {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                </Button>

                <div className="w-24">
                  <Slider
                    value={[isMuted ? 0 : volume * 100]}
                    max={100}
                    step={1}
                    onValueChange={(value) => {
                      setVolume(value[0] / 100);
                      setIsMuted(value[0] === 0);
                    }}
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                {/* Playback Speed */}
                <Select value={playbackSpeed} onValueChange={setPlaybackSpeed}>
                  <SelectTrigger className="w-20 h-8 bg-white/20 text-white border-0">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0.5">0.5x</SelectItem>
                    <SelectItem value="0.75">0.75x</SelectItem>
                    <SelectItem value="1">1x</SelectItem>
                    <SelectItem value="1.25">1.25x</SelectItem>
                    <SelectItem value="1.5">1.5x</SelectItem>
                    <SelectItem value="2">2x</SelectItem>
                  </SelectContent>
                </Select>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleBookmark}
                  className="text-white hover:text-white hover:bg-white/20"
                >
                  {isBookmarked ? <BookmarkCheck className="h-5 w-5" /> : <Bookmark className="h-5 w-5" />}
                </Button>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleFullscreen}
                  className="text-white hover:text-white hover:bg-white/20"
                >
                  <Maximize className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Completion Badge */}
        {progress?.completed && (
          <div className="absolute top-4 right-4">
            <Badge className="bg-green-600 text-white">
              ✓ Completed
            </Badge>
          </div>
        )}
      </div>

      {/* Video Info */}
      <div>
        <h2 className="text-2xl font-bold mb-2">{getVideoTitle()}</h2>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            {formatTime(video.duration)}
          </span>
          <Badge variant="outline" className="capitalize">{video.difficulty}</Badge>
          <Badge variant="secondary">{video.category}</Badge>
          <span>{video.viewCount} views</span>
        </div>
      </div>

      {/* Chapters */}
      {showChapters && video.chapters && video.chapters.length > 0 && (
        <div className="border rounded-lg p-4">
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <Settings className="h-4 w-4" />
            Chapters
          </h3>
          <div className="space-y-2">
            {video.chapters.map((chapter) => (
              <button
                key={chapter.id}
                onClick={() => handleChapterClick(chapter)}
                className={`w-full text-left p-3 rounded-lg hover:bg-accent transition-colors ${
                  selectedChapter?.id === chapter.id ? 'bg-accent' : ''
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="font-medium">{getChapterTitle(chapter)}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {formatTime(chapter.startTime)}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
