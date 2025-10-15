'use client';

import { useState } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface DemoVideoProps {
  title: string;
  description: string;
  videoUrl?: string;
  placeholderImage?: string;
  className?: string;
}

export function DemoVideo({ 
  title, 
  description, 
  videoUrl, 
  placeholderImage,
  className = "" 
}: DemoVideoProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleMuteToggle = () => {
    setIsMuted(!isMuted);
  };

  const handleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  return (
    <Card className={`w-full overflow-hidden ${className}`}>
      <CardContent className="p-0">
        <div className="relative aspect-video bg-black">
          {videoUrl ? (
            <video
              className="w-full h-full object-cover"
              controls={false}
              muted={isMuted}
              loop
              poster={placeholderImage}
            >
              <source src={videoUrl} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900">
              <div className="text-center text-white">
                <Play className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg font-semibold mb-2">{title}</p>
                <p className="text-sm opacity-75">{description}</p>
                <p className="text-xs mt-4 opacity-50">Demo video coming soon</p>
              </div>
            </div>
          )}
          
          {/* Video Controls Overlay */}
          <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
            <div className="flex items-center gap-4">
              <Button
                variant="secondary"
                size="lg"
                onClick={handlePlayPause}
                className="rounded-full w-16 h-16"
              >
                {isPlaying ? (
                  <Pause className="w-6 h-6" />
                ) : (
                  <Play className="w-6 h-6" />
                )}
              </Button>
              
              <Button
                variant="secondary"
                size="sm"
                onClick={handleMuteToggle}
                className="rounded-full w-10 h-10"
              >
                {isMuted ? (
                  <VolumeX className="w-4 h-4" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </Button>
              
              <Button
                variant="secondary"
                size="sm"
                onClick={handleFullscreen}
                className="rounded-full w-10 h-10"
              >
                <Maximize2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
          
          {/* Video Title Overlay */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
            <h3 className="text-white font-semibold text-lg">{title}</h3>
            <p className="text-white/80 text-sm">{description}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
