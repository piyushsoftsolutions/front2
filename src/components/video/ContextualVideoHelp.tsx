import { useState } from 'react';
import { Play, X, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { useAppSelector } from '../../app/hooks';
import { Video } from '../../types/video';
import { useNavigate } from 'react-router-dom';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '../ui/collapsible';

interface ContextualVideoHelpProps {
  module: string; // module name like 'sales-invoice', 'vouchers', etc.
  className?: string;
  compact?: boolean;
}

export function ContextualVideoHelp({ module, className = '', compact = false }: ContextualVideoHelpProps) {
  const navigate = useNavigate();
  const { videos } = useAppSelector((state) => state.video);
  const language = useAppSelector((state) => state.ui.language);
  const [isOpen, setIsOpen] = useState(!compact);

  // Find videos related to this module
  const relatedVideos = videos.filter(v => 
    v.module === module || v.relatedModules.includes(module)
  ).slice(0, 3); // Show up to 3 videos

  if (relatedVideos.length === 0) {
    return null; // Don't show if no videos available
  }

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

  const getVideoDescription = (video: Video) => {
    switch (language) {
      case 'hi': return video.descriptionHi;
      case 'mr': return video.descriptionMr;
      case 'gu': return video.descriptionGu;
      case 'ta': return video.descriptionTa;
      case 'te': return video.descriptionTe;
      default: return video.description;
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    return `${mins} min`;
  };

  const handleWatchVideo = (videoId: string) => {
    navigate(`/video-help/${videoId}`);
  };

  if (compact) {
    return (
      <Collapsible open={isOpen} onOpenChange={setIsOpen} className={className}>
        <Card className="bg-orange-50 border-orange-200">
          <CardHeader className="pb-3">
            <CollapsibleTrigger asChild>
              <Button variant="ghost" className="w-full justify-between p-0 h-auto hover:bg-transparent">
                <div className="flex items-center gap-2">
                  <Play className="h-4 w-4 text-orange-600" />
                  <CardTitle className="text-sm text-orange-700">
                    Video Tutorials ({relatedVideos.length})
                  </CardTitle>
                </div>
                {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </Button>
            </CollapsibleTrigger>
          </CardHeader>

          <CollapsibleContent>
            <CardContent className="pt-0 space-y-2">
              {relatedVideos.map((video) => (
                <button
                  key={video.id}
                  onClick={() => handleWatchVideo(video.id)}
                  className="w-full text-left p-3 rounded-lg bg-white hover:bg-orange-100 transition-colors border border-orange-200"
                >
                  <div className="flex items-start gap-3">
                    <div className="shrink-0 bg-orange-100 rounded p-2">
                      <Play className="h-4 w-4 text-orange-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm line-clamp-1">{getVideoTitle(video)}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="text-xs">
                          {formatTime(video.duration)}
                        </Badge>
                        <Badge variant="secondary" className="text-xs capitalize">
                          {video.difficulty}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </button>
              ))}
              
              <Button
                variant="link"
                className="w-full text-orange-600 p-0 h-auto"
                onClick={() => navigate('/video-help')}
              >
                View all video tutorials →
              </Button>
            </CardContent>
          </CollapsibleContent>
        </Card>
      </Collapsible>
    );
  }

  return (
    <Card className={`bg-gradient-to-br from-orange-50 to-amber-50 border-orange-200 ${className}`}>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <div className="saffron-gradient rounded-lg p-2">
              <Play className="h-5 w-5 text-white" />
            </div>
            <div>
              <CardTitle className="text-orange-700">Video Tutorials</CardTitle>
              <CardDescription className="text-orange-600">
                Learn with step-by-step video guides
              </CardDescription>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        {relatedVideos.map((video) => (
          <div
            key={video.id}
            className="bg-white rounded-lg p-4 border border-orange-100 hover:border-orange-300 transition-colors cursor-pointer"
            onClick={() => handleWatchVideo(video.id)}
          >
            <div className="flex items-start gap-3">
              <div className="shrink-0 bg-orange-100 rounded-lg p-3">
                <Play className="h-5 w-5 text-orange-600" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-medium mb-1 line-clamp-1">{getVideoTitle(video)}</h4>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                  {getVideoDescription(video)}
                </p>
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge variant="outline" className="text-xs">
                    {formatTime(video.duration)}
                  </Badge>
                  <Badge variant="secondary" className="text-xs capitalize">
                    {video.difficulty}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {video.viewCount} views
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}

        <div className="pt-2">
          <Button
            variant="outline"
            className="w-full border-orange-300 text-orange-700 hover:bg-orange-100"
            onClick={() => navigate('/video-help')}
          >
            Browse All Video Tutorials
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}