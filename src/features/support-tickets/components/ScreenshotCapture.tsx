/**
 * Screenshot Capture Component
 * Capture screenshots for support tickets
 */

import { useState } from 'react';
import { Camera, Upload, Trash2, ZoomIn, X } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { Card, CardContent } from '../../../components/ui/card';
import { Alert, AlertDescription } from '../../../components/ui/alert';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../../../components/ui/dialog';
import { Screenshot } from '../types';

interface ScreenshotCaptureProps {
  onScreenshotCapture: (screenshot: Screenshot) => void;
  onScreenshotDelete?: (screenshotId: string) => void;
  screenshots?: Screenshot[];
  maxScreenshots?: number;
}

export function ScreenshotCapture({
  onScreenshotCapture,
  onScreenshotDelete,
  screenshots = [],
  maxScreenshots = 5,
}: ScreenshotCaptureProps) {
  const [error, setError] = useState<string | null>(null);
  const [previewImage, setPreviewImage] = useState<Screenshot | null>(null);

  const captureScreenshot = async () => {
    try {
      setError(null);
      
      if (screenshots.length >= maxScreenshots) {
        setError(`Maximum ${maxScreenshots} screenshots allowed`);
        return;
      }

      // Use native screenshot API if available (limited browser support)
      if ('getDisplayMedia' in navigator.mediaDevices) {
        const stream = await navigator.mediaDevices.getDisplayMedia({
          video: { mediaSource: 'screen' },
        });

        const video = document.createElement('video');
        video.srcObject = stream;
        video.play();

        // Wait for video to be ready
        await new Promise(resolve => {
          video.onloadedmetadata = resolve;
        });

        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(video, 0, 0);
          
          const dataUrl = canvas.toDataURL('image/png');
          const screenshot: Screenshot = {
            id: Date.now().toString(),
            dataUrl,
            filename: `screenshot-${Date.now()}.png`,
            timestamp: new Date().toISOString(),
            size: dataUrl.length,
            width: canvas.width,
            height: canvas.height,
          };

          onScreenshotCapture(screenshot);
        }

        // Stop all tracks
        stream.getTracks().forEach(track => track.stop());
      } else {
        setError('Screenshot capture not supported in this browser. Please upload an image instead.');
      }
    } catch (err) {
      // Handle permission denial silently (user cancelled or denied permission)
      if (err instanceof Error && err.name === 'NotAllowedError') {
        // User cancelled or permission denied - this is expected behavior
        return;
      }
      
      // Log only unexpected errors
      console.error('Error capturing screenshot:', err);
      setError('Could not capture screenshot. Please try uploading an image instead.');
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    setError(null);

    if (screenshots.length >= maxScreenshots) {
      setError(`Maximum ${maxScreenshots} screenshots allowed`);
      return;
    }

    const file = files[0];

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setError('Please upload an image file (PNG, JPG, etc.)');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError('Image size should be less than 5MB');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      
      // Get image dimensions
      const img = new Image();
      img.onload = () => {
        const screenshot: Screenshot = {
          id: Date.now().toString(),
          dataUrl,
          filename: file.name,
          timestamp: new Date().toISOString(),
          size: file.size,
          width: img.width,
          height: img.height,
        };

        onScreenshotCapture(screenshot);
      };
      img.src = dataUrl;
    };
    
    reader.readAsDataURL(file);
    
    // Reset input
    event.target.value = '';
  };

  const deleteScreenshot = (screenshotId: string) => {
    if (onScreenshotDelete) {
      onScreenshotDelete(screenshotId);
    }
  };

  const formatSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <div className="space-y-4">
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Capture/Upload Controls */}
      <div className="flex gap-2">
        <Button
          onClick={captureScreenshot}
          disabled={screenshots.length >= maxScreenshots}
          variant="outline"
          className="flex-1"
        >
          <Camera className="h-4 w-4 mr-2" />
          Capture Screenshot
        </Button>

        <label className="flex-1">
          <input
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            className="hidden"
            disabled={screenshots.length >= maxScreenshots}
          />
          <Button
            type="button"
            variant="outline"
            className="w-full"
            disabled={screenshots.length >= maxScreenshots}
            onClick={() => {
              const input = document.querySelector('input[type="file"]') as HTMLInputElement;
              input?.click();
            }}
          >
            <Upload className="h-4 w-4 mr-2" />
            Upload Image
          </Button>
        </label>
      </div>

      <p className="text-xs text-gray-500">
        {screenshots.length}/{maxScreenshots} screenshots • Max 5MB per image
      </p>

      {/* Screenshots Grid */}
      {screenshots.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {screenshots.map((screenshot) => (
            <Card key={screenshot.id} className="overflow-hidden">
              <CardContent className="p-0">
                <div className="relative group">
                  <img
                    src={screenshot.dataUrl}
                    alt={screenshot.filename}
                    className="w-full h-32 object-cover cursor-pointer"
                    onClick={() => setPreviewImage(screenshot)}
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all flex items-center justify-center gap-2">
                    <Button
                      size="sm"
                      variant="secondary"
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => setPreviewImage(screenshot)}
                    >
                      <ZoomIn className="h-4 w-4" />
                    </Button>
                    
                    <Button
                      size="sm"
                      variant="destructive"
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => deleteScreenshot(screenshot.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="p-2 bg-gray-50">
                  <p className="text-xs font-medium truncate" title={screenshot.filename}>
                    {screenshot.filename}
                  </p>
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>{screenshot.width}×{screenshot.height}</span>
                    <span>{formatSize(screenshot.size)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Preview Dialog */}
      <Dialog open={!!previewImage} onOpenChange={() => setPreviewImage(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-auto">
          {previewImage && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium">{previewImage.filename}</h3>
                  <p className="text-sm text-gray-500">
                    {previewImage.width}×{previewImage.height} • {formatSize(previewImage.size)}
                  </p>
                </div>
                
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setPreviewImage(null)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>

              <img
                src={previewImage.dataUrl}
                alt={previewImage.filename}
                className="w-full h-auto rounded border"
              />

              <div className="flex justify-end gap-2">
                <Button
                  variant="outline"
                  onClick={() => {
                    const link = document.createElement('a');
                    link.href = previewImage.dataUrl;
                    link.download = previewImage.filename;
                    link.click();
                  }}
                >
                  Download
                </Button>
                
                <Button
                  variant="destructive"
                  onClick={() => {
                    deleteScreenshot(previewImage.id);
                    setPreviewImage(null);
                  }}
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Info */}
      <Alert>
        <AlertDescription className="text-xs">
          <strong>Tips:</strong>
          <ul className="list-disc list-inside mt-1 space-y-1">
            <li>Click "Capture Screenshot" to take a screenshot of your screen</li>
            <li>Or click "Upload Image" to select an image from your device</li>
            <li>Click on any screenshot to preview and download</li>
            <li>Supported formats: PNG, JPG, GIF, WebP</li>
          </ul>
        </AlertDescription>
      </Alert>
    </div>
  );
}