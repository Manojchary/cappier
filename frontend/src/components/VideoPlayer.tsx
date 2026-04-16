import { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';

interface VideoPlayerProps {
  src: string;
  className?: string;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ src, className = '' }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    let hls: Hls;

    if (Hls.isSupported() && videoRef.current) {
      hls = new Hls({
        enableWorker: true,
        capLevelToPlayerSize: true, // Optimizes loading to device boundaries
      });

      hls.loadSource(src);
      hls.attachMedia(videoRef.current);
    } else if (videoRef.current && videoRef.current.canPlayType('application/vnd.apple.mpegurl')) {
      // Native HLS support (Safari)
      videoRef.current.src = src;
    }

    return () => {
      if (hls) {
        hls.destroy();
      }
    };
  }, [src]);

  return (
    <video
      ref={videoRef}
      className={`w-full h-[80vh] object-cover mix-blend-screen transition-opacity duration-[1500ms] ${isLoaded ? 'opacity-100' : 'opacity-0'} ${className}`}
      autoPlay
      loop
      muted
      playsInline
      onCanPlay={() => setIsLoaded(true)}
    />
  );
};

export default VideoPlayer;
