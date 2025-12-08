import { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Tag, Calendar } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { Badge } from '../../../components/ui/badge';
import { VideoPlayer } from '../../../components/video/VideoPlayer';
import { VideoCard } from '../../../components/video/VideoCard';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { setCurrentVideo, markVideoAsCompleted } from '../slices/videoSlice';

export function VideoPage() {
  const { videoId } = useParams<{ videoId: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { videos, currentVideo } = useAppSelector((state) => state.video);
  const language = useAppSelector((state) => state.ui.language);

  useEffect(() => {
    if (videoId) {
      const video = videos.find(v => v.id === videoId);
      if (video) {
        dispatch(setCurrentVideo(video));
      } else {
        navigate('/video-help');
      }
    }
  }, [videoId, videos, dispatch, navigate]);

  if (!currentVideo) {
    return (
      <div className="p-6">
        <div className="text-center">
          <p className="text-muted-foreground">Loading video...</p>
        </div>
      </div>
    );
  }

  const getVideoDescription = () => {
    switch (language) {
      case 'hi': return currentVideo.descriptionHi;
      case 'mr': return currentVideo.descriptionMr;
      case 'gu': return currentVideo.descriptionGu;
      case 'ta': return currentVideo.descriptionTa;
      case 'te': return currentVideo.descriptionTe;
      default: return currentVideo.description;
    }
  };

  const relatedVideos = videos.filter(v => 
    v.id !== currentVideo.id && 
    (v.category === currentVideo.category || 
     v.relatedModules.some(m => currentVideo.relatedModules.includes(m)))
  ).slice(0, 3);

  const handleComplete = () => {
    dispatch(markVideoAsCompleted(currentVideo.id));
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Back Button */}
      <Button
        variant="ghost"
        onClick={() => navigate('/video-help')}
        className="mb-4"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Video Library
      </Button>

      {/* Video Player Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <VideoPlayer 
            video={currentVideo} 
            showChapters={true}
            onComplete={handleComplete}
          />

          {/* Video Details */}
          <div className="border rounded-lg p-6">
            <h3 className="font-semibold mb-3">About this video</h3>
            <p className="text-muted-foreground mb-4">
              {getVideoDescription()}
            </p>

            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
              <span className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {new Date(currentVideo.createdAt).toLocaleDateString()}
              </span>
            </div>

            {/* Tags */}
            {currentVideo.tags.length > 0 && (
              <div>
                <h4 className="text-sm font-medium mb-2 flex items-center gap-2">
                  <Tag className="h-4 w-4" />
                  Tags
                </h4>
                <div className="flex flex-wrap gap-2">
                  {currentVideo.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar - Related Videos */}
        <div className="space-y-4">
          <h3 className="font-semibold">Related Videos</h3>
          {relatedVideos.length > 0 ? (
            <div className="space-y-4">
              {relatedVideos.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              No related videos available
            </p>
          )}

          {/* Quick Links */}
          <div className="border rounded-lg p-4">
            <h4 className="font-semibold mb-3">Quick Links</h4>
            <div className="space-y-2">
              <Link to="/help">
                <Button variant="outline" className="w-full justify-start" size="sm">
                  Help Center
                </Button>
              </Link>
              <Link to="/help/chatbot">
                <Button variant="outline" className="w-full justify-start" size="sm">
                  AI Assistant
                </Button>
              </Link>
              <Link to="/video-help">
                <Button variant="outline" className="w-full justify-start" size="sm">
                  All Videos
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
