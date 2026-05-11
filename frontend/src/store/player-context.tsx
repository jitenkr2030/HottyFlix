'use client';

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import Hls from 'hls.js';
import type { Episode, StreamInfo, PlaybackProgress } from '@/types';
import { streamingApi } from '@/lib/api';

// Type for HLS instance
type HlsInstance = InstanceType<typeof Hls>;

interface LevelData {
  height: number;
  name?: string;
  bitrate?: number;
}

interface PlayerState {
  isPlaying: boolean;
  isPaused: boolean;
  currentTime: number;
  duration: number;
  buffered: number;
  volume: number;
  isMuted: boolean;
  playbackSpeed: number;
  quality: string;
  availableQualities: string[];
  subtitles: { id: string; label: string; language: string }[];
  activeSubtitle: string | null;
  isFullscreen: boolean;
  isLoading: boolean;
  error: string | null;
}

interface PlayerContextType extends PlayerState {
  initPlayer: (videoElement: HTMLVideoElement, contentId: string) => Promise<void>;
  play: () => void;
  pause: () => void;
  seek: (time: number) => void;
  setVolume: (volume: number) => void;
  toggleMute: () => void;
  setPlaybackSpeed: (speed: number) => void;
  setQuality: (quality: string) => void;
  setSubtitle: (subtitleId: string | null) => void;
  toggleFullscreen: () => void;
  reportProgress: () => Promise<void>;
  destroyPlayer: () => void;
  currentContentId: string | null;
}

const initialState: PlayerState = {
  isPlaying: false,
  isPaused: true,
  currentTime: 0,
  duration: 0,
  buffered: 0,
  volume: 1,
  isMuted: false,
  playbackSpeed: 1,
  quality: 'auto',
  availableQualities: [],
  subtitles: [],
  activeSubtitle: null,
  isFullscreen: false,
  isLoading: true,
  error: null,
};

const PlayerContext = createContext<PlayerContextType | undefined>(undefined);

export function PlayerProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PlayerState>(initialState);
  const [hls, setHls] = useState<HlsInstance | null>(null);
  const [videoElement, setVideoElement] = useState<HTMLVideoElement | null>(null);
  const [currentContentId, setCurrentContentId] = useState<string | null>(null);
  const [progressReportInterval, setProgressReportInterval] = useState<NodeJS.Timeout | null>(null);

  const initPlayer = useCallback(async (video: HTMLVideoElement, contentId: string) => {
    try {
      setState((prev) => ({ ...prev, isLoading: true, error: null }));
      setVideoElement(video);
      setCurrentContentId(contentId);

      // Get stream URL
      const streamData = await streamingApi.getStreamUrl(contentId);
      const streamUrl = streamData.url;
      const subtitles = streamData.subtitles || [];

      // Get available qualities
      const qualities = ['auto', '1080p', '720p', '480p', '360p'];

      if (Hls.isSupported()) {
        const hlsInstance = new Hls({
          enableWorker: true,
          lowLatencyMode: true,
          backBufferLength: 90,
          maxBufferLength: 30,
          maxMaxBufferLength: 600,
          startLevel: -1, // Auto quality selection
        });

        hlsInstance.loadSource(streamUrl);
        hlsInstance.attachMedia(video);

        hlsInstance.on(Hls.Events.MANIFEST_PARSED, () => {
          const levels: LevelData[] = hlsInstance.levels;
          const availableQualities = ['auto', ...levels.map((l: LevelData) => `${l.height}p`)];
          
          setHls(hlsInstance);
          setState((prev) => ({
            ...prev,
            availableQualities,
            subtitles,
            isLoading: false,
          }));

          // Auto-play
          video.play().catch(console.error);
        });

        hlsInstance.on(Hls.Events.LEVEL_SWITCHED, (_: unknown, data: { level: number }) => {
          const levels: LevelData[] = hlsInstance.levels;
          const newQuality = levels[data.level]?.height
            ? `${levels[data.level].height}p`
            : 'auto';
          setState((prev) => ({ ...prev, quality: newQuality }));
        });

        hlsInstance.on(Hls.Events.ERROR, (_: unknown, data: { fatal?: boolean; type?: string }) => {
          if (data.fatal) {
            switch (data.type) {
              case Hls.ErrorTypes.NETWORK_ERROR:
                hlsInstance.startLoad();
                break;
              case Hls.ErrorTypes.MEDIA_ERROR:
                hlsInstance.recoverMediaError();
                break;
              default:
                setState((prev) => ({
                  ...prev,
                  error: 'Video playback error. Please try again.',
                  isLoading: false,
                }));
                break;
            }
          }
        });

        // Set up progress reporting
        const interval = setInterval(() => {
          if (video && !video.paused) {
            reportProgress();
          }
        }, 30000); // Report every 30 seconds
        setProgressReportInterval(interval);
      } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
        // Safari native HLS support
        video.src = streamUrl;
        video.play().catch(console.error);
        setState((prev) => ({
          ...prev,
          availableQualities: qualities,
          subtitles,
          isLoading: false,
        }));
      } else {
        throw new Error('HLS is not supported in this browser');
      }

      // Set up video event listeners
      video.addEventListener('play', handlePlay);
      video.addEventListener('pause', handlePause);
      video.addEventListener('timeupdate', handleTimeUpdate);
      video.addEventListener('progress', handleProgress);
      video.addEventListener('volumechange', handleVolumeChange);
      video.addEventListener('ended', handleEnded);
      video.addEventListener('fullscreenchange', handleFullscreenChange);
      video.addEventListener('waiting', handleWaiting);
      video.addEventListener('canplay', handleCanPlay);
    } catch (error) {
      console.error('Player initialization error:', error);
      setState((prev) => ({
        ...prev,
        error: 'Failed to load video. Please try again.',
        isLoading: false,
      }));
    }
  }, []);

  const handlePlay = () => {
    setState((prev) => ({ ...prev, isPlaying: true, isPaused: false }));
  };

  const handlePause = () => {
    setState((prev) => ({ ...prev, isPlaying: false, isPaused: true }));
  };

  const handleTimeUpdate = () => {
    if (videoElement) {
      setState((prev) => ({
        ...prev,
        currentTime: videoElement.currentTime,
        duration: videoElement.duration,
      }));
    }
  };

  const handleProgress = () => {
    if (videoElement && videoElement.buffered.length > 0) {
      const bufferedEnd = videoElement.buffered.end(videoElement.buffered.length - 1);
      const duration = videoElement.duration;
      setState((prev) => ({
        ...prev,
        buffered: (bufferedEnd / duration) * 100,
      }));
    }
  };

  const handleVolumeChange = () => {
    if (videoElement) {
      setState((prev) => ({
        ...prev,
        volume: videoElement.volume,
        isMuted: videoElement.muted,
      }));
    }
  };

  const handleEnded = () => {
    setState((prev) => ({ ...prev, isPlaying: false }));
    // Trigger autoplay of next episode here
  };

  const handleFullscreenChange = () => {
    setState((prev) => ({
      ...prev,
      isFullscreen: !!document.fullscreenElement,
    }));
  };

  const handleWaiting = () => {
    setState((prev) => ({ ...prev, isLoading: true }));
  };

  const handleCanPlay = () => {
    setState((prev) => ({ ...prev, isLoading: false }));
  };

  const play = useCallback(() => {
    videoElement?.play();
  }, [videoElement]);

  const pause = useCallback(() => {
    videoElement?.pause();
  }, [videoElement]);

  const seek = useCallback((time: number) => {
    if (videoElement) {
      videoElement.currentTime = time;
    }
  }, [videoElement]);

  const setVolume = useCallback((volume: number) => {
    if (videoElement) {
      videoElement.volume = Math.max(0, Math.min(1, volume));
    }
  }, [videoElement]);

  const toggleMute = useCallback(() => {
    if (videoElement) {
      videoElement.muted = !videoElement.muted;
    }
  }, [videoElement]);

  const setPlaybackSpeed = useCallback((speed: number) => {
    if (videoElement) {
      videoElement.playbackRate = speed;
      setState((prev) => ({ ...prev, playbackSpeed: speed }));
    }
  }, [videoElement]);

  const setQuality = useCallback((quality: string) => {
    if (hls) {
      if (quality === 'auto') {
        hls.currentLevel = -1; // Auto quality
      } else {
        const qualityIndex = hls.levels.findIndex((level: LevelData) => `${level.height}p` === quality);
        if (qualityIndex !== -1) {
          hls.currentLevel = qualityIndex;
        }
      }
      setState((prev) => ({ ...prev, quality }));
    }
  }, [hls]);

  const setSubtitle = useCallback((subtitleId: string | null) => {
    if (videoElement && videoElement.textTracks) {
      for (let i = 0; i < videoElement.textTracks.length; i++) {
        const track = videoElement.textTracks[i];
        track.mode = track.label === subtitleId || (subtitleId === null && i === 0) ? 'showing' : 'hidden';
      }
    }
    setState((prev) => ({ ...prev, activeSubtitle: subtitleId }));
  }, [videoElement]);

  const toggleFullscreen = useCallback(async () => {
    if (!videoElement) return;

    try {
      if (!document.fullscreenElement) {
        await videoElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (error) {
      console.error('Fullscreen error:', error);
    }
  }, [videoElement]);

  const reportProgress = useCallback(async () => {
    if (currentContentId && videoElement && !videoElement.paused) {
      try {
        await streamingApi.reportProgress(
          currentContentId,
          Math.floor(videoElement.currentTime),
          Math.floor(videoElement.duration)
        );
      } catch (error) {
        console.error('Failed to report progress:', error);
      }
    }
  }, [currentContentId, videoElement]);

  const destroyPlayer = useCallback(() => {
    if (progressReportInterval) {
      clearInterval(progressReportInterval);
      setProgressReportInterval(null);
    }

    if (videoElement) {
      videoElement.removeEventListener('play', handlePlay);
      videoElement.removeEventListener('pause', handlePause);
      videoElement.removeEventListener('timeupdate', handleTimeUpdate);
      videoElement.removeEventListener('progress', handleProgress);
      videoElement.removeEventListener('volumechange', handleVolumeChange);
      videoElement.removeEventListener('ended', handleEnded);
      videoElement.removeEventListener('fullscreenchange', handleFullscreenChange);
      videoElement.removeEventListener('waiting', handleWaiting);
      videoElement.removeEventListener('canplay', handleCanPlay);
    }

    if (hls) {
      hls.destroy();
      setHls(null);
    }

    setVideoElement(null);
    setCurrentContentId(null);
    setState(initialState);
  }, [hls, videoElement, progressReportInterval]);

  return (
    <PlayerContext.Provider
      value={{
        ...state,
        initPlayer,
        play,
        pause,
        seek,
        setVolume,
        toggleMute,
        setPlaybackSpeed,
        setQuality,
        setSubtitle,
        toggleFullscreen,
        reportProgress,
        destroyPlayer,
        currentContentId,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const context = useContext(PlayerContext);
  if (context === undefined) {
    throw new Error('usePlayer must be used within a PlayerProvider');
  }
  return context;
}