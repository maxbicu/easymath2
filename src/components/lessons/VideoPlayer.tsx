import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Lesson } from '../../types';

interface VideoPlayerProps {
  lesson: Lesson;
  onComplete: () => void;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({ lesson, onComplete }) => {
  const { t } = useTranslation();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [hasCompleted, setHasCompleted] = useState(false);
  const [showCompletionMessage, setShowCompletionMessage] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => setCurrentTime(video.currentTime);
    const handleDurationChange = () => setDuration(video.duration);
    const handleEnded = () => {
      setIsPlaying(false);
      if (!hasCompleted) {
        setHasCompleted(true);
        setShowCompletionMessage(true);
        onComplete();
        setTimeout(() => setShowCompletionMessage(false), 3000);
      }
    };

    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('durationchange', handleDurationChange);
    video.addEventListener('ended', handleEnded);

    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('durationchange', handleDurationChange);
      video.removeEventListener('ended', handleEnded);
    };
  }, [hasCompleted, onComplete]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.pause();
    } else {
      video.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const video = videoRef.current;
    if (!video) return;

    const time = parseFloat(e.target.value);
    video.currentTime = time;
    setCurrentTime(time);
  };

  const toggleFullscreen = () => {
    const video = videoRef.current;
    if (!video) return;

    if (!isFullscreen) {
      if (video.requestFullscreen) {
        video.requestFullscreen();
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
    setIsFullscreen(!isFullscreen);
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const progressPercentage = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="relative">
      {/* Video Container */}
      <div className="video-container bg-black rounded-t-2xl overflow-hidden">
        {/* Placeholder Video - In real app, this would be the actual video */}
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 450'%3E%3Crect width='800' height='450' fill='%23e5e7eb'/%3E%3Ctext x='400' y='200' text-anchor='middle' font-size='24' fill='%236b7280'%3ELesson ${lesson.id}: ${lesson.title}%3C/text%3E%3Ctext x='400' y='240' text-anchor='middle' font-size='18' fill='%239ca3af'%3EMath Video Content%3C/text%3E%3Ctext x='400' y='280' text-anchor='middle' font-size='16' fill='%23d1d5db'%3EDuration: ${lesson.duration}%3C/text%3E%3C/svg%3E"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        >
          {/* Since this is a demo, we'll simulate video with a timer */}
          <source src="#" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Video Overlay Controls */}
        <div className="absolute inset-0 bg-black bg-opacity-30 opacity-0 hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
          <button
            onClick={togglePlay}
            className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center text-white text-3xl hover:bg-opacity-30 transition-all duration-200"
          >
            {isPlaying ? '⏸️' : '▶️'}
          </button>
        </div>

        {/* Completion Message */}
        {showCompletionMessage && (
          <div className="absolute inset-0 bg-black bg-opacity-75 flex items-center justify-center">
            <div className="bg-white rounded-2xl p-8 text-center animate-bounce">
              <div className="text-6xl mb-4">🎉</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">
                {t('lessons.lessonComplete')}
              </h3>
              <p className="text-gray-600">
                Great job! Now try the quiz to test your knowledge.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Video Controls */}
      <div className="bg-gray-900 text-white p-4 rounded-b-2xl">
        {/* Progress Bar */}
        <div className="flex items-center space-x-4 mb-4">
          <span className="text-sm font-mono">{formatTime(currentTime)}</span>
          <div className="flex-1 relative">
            <input
              type="range"
              min="0"
              max={duration || 100}
              value={currentTime}
              onChange={handleSeek}
              className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, #8b5cf6 0%, #8b5cf6 ${progressPercentage}%, #374151 ${progressPercentage}%, #374151 100%)`
              }}
            />
          </div>
          <span className="text-sm font-mono">{formatTime(duration)}</span>
        </div>

        {/* Control Buttons */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={togglePlay}
              className="w-12 h-12 bg-primary-600 hover:bg-primary-700 rounded-full flex items-center justify-center text-xl transition-colors duration-200"
            >
              {isPlaying ? '⏸️' : '▶️'}
            </button>
            
            <div className="text-sm text-gray-300">
              <span className="font-medium">{lesson.title}</span>
              <span className="mx-2">•</span>
              <span>Lesson {lesson.id}</span>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={toggleFullscreen}
              className="w-10 h-10 bg-gray-700 hover:bg-gray-600 rounded-lg flex items-center justify-center transition-colors duration-200"
              title="Fullscreen"
            >
              📺
            </button>
          </div>
        </div>
      </div>

      {/* Demo Video Simulator */}
      <SimulatedVideoPlayer
        isPlaying={isPlaying}
        onTimeUpdate={setCurrentTime}
        onDurationChange={setDuration}
        onEnded={() => {
          setIsPlaying(false);
          if (!hasCompleted) {
            setHasCompleted(true);
            setShowCompletionMessage(true);
            onComplete();
            setTimeout(() => setShowCompletionMessage(false), 3000);
          }
        }}
      />
    </div>
  );
};

// Simulated video player for demo purposes
interface SimulatedVideoPlayerProps {
  isPlaying: boolean;
  onTimeUpdate: (time: number) => void;
  onDurationChange: (duration: number) => void;
  onEnded: () => void;
}

const SimulatedVideoPlayer: React.FC<SimulatedVideoPlayerProps> = ({
  isPlaying,
  onTimeUpdate,
  onDurationChange,
  onEnded
}) => {
  const [currentTime, setCurrentTime] = useState(0);
  const duration = 30; // 30 seconds demo

  useEffect(() => {
    onDurationChange(duration);
  }, [duration, onDurationChange]);

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setCurrentTime(prev => {
        const newTime = prev + 1;
        onTimeUpdate(newTime);
        
        if (newTime >= duration) {
          onEnded();
          return duration;
        }
        
        return newTime;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isPlaying, duration, onTimeUpdate, onEnded]);

  return null;
};