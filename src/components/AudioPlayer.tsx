import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Music, Play, Pause } from 'lucide-react';
import { romanticAudio } from '../utils/audioEngine';

interface AudioPlayerProps {
  currentSection: number;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ currentSection }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [customAudioSrc, setCustomAudioSrc] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Proposal volume swell
  useEffect(() => {
    if (currentSection >= 9 && isPlaying && !isMuted) {
      if (!customAudioSrc) {
        romanticAudio.swellForProposal();
      } else if (audioRef.current) {
        audioRef.current.volume = 0.9;
      }
    }
  }, [currentSection, isPlaying, isMuted, customAudioSrc]);

  const togglePlay = () => {
    if (isPlaying) {
      if (customAudioSrc && audioRef.current) {
        audioRef.current.pause();
      } else {
        romanticAudio.pause();
      }
      setIsPlaying(false);
    } else {
      if (customAudioSrc && audioRef.current) {
        audioRef.current.play();
      } else {
        romanticAudio.play();
      }
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (isMuted) {
      if (customAudioSrc && audioRef.current) {
        audioRef.current.muted = false;
      } else {
        romanticAudio.setVolume(0.5);
      }
      setIsMuted(false);
    } else {
      if (customAudioSrc && audioRef.current) {
        audioRef.current.muted = true;
      } else {
        romanticAudio.setVolume(0);
      }
      setIsMuted(true);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setCustomAudioSrc(url);
      romanticAudio.pause();
      setIsPlaying(true);
      setTimeout(() => {
        if (audioRef.current) {
          audioRef.current.play();
        }
      }, 100);
    }
  };

  return (
    <div className="fixed top-5 right-5 z-50 flex items-center gap-3">
      {customAudioSrc && (
        <audio
          ref={audioRef}
          src={customAudioSrc}
          loop
          onEnded={() => setIsPlaying(false)}
        />
      )}

      {/* Main Play/Pause Button */}
      <button
        onClick={togglePlay}
        aria-label={isPlaying ? "Pause background audio" : "Play background audio"}
        className="group relative flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#121218]/80 backdrop-blur-md border border-[#d4af37]/30 text-[#eae3d9] hover:border-[#d4af37] transition-all duration-300 shadow-lg hover:shadow-[#d4af37]/20"
      >
        <div className="relative flex items-center justify-center w-5 h-5 text-[#d4af37]">
          {isPlaying ? (
            <Pause className="w-4 h-4 text-[#d4af37] animate-pulse" />
          ) : (
            <Play className="w-4 h-4 ml-0.5 text-[#eae3d9]" />
          )}
        </div>

        <span className="text-xs tracking-wider font-sans-clean font-medium text-[#eae3d9]/90 hidden sm:inline">
          {isPlaying ? "Sound On" : "Music"}
        </span>

        {/* Animated sound bars when playing */}
        {isPlaying && !isMuted && (
          <div className="flex items-end gap-0.5 h-3 ml-1">
            <span className="w-0.5 bg-[#d4af37] rounded-full animate-[bounce_1s_infinite_100ms] h-2"></span>
            <span className="w-0.5 bg-[#d4af37] rounded-full animate-[bounce_1s_infinite_300ms] h-3"></span>
            <span className="w-0.5 bg-[#d4af37] rounded-full animate-[bounce_1s_infinite_200ms] h-1.5"></span>
          </div>
        )}
      </button>

      {/* Mute Toggle (visible when playing) */}
      {isPlaying && (
        <button
          onClick={toggleMute}
          aria-label={isMuted ? "Unmute sound" : "Mute sound"}
          className="p-2 rounded-full bg-[#121218]/80 backdrop-blur-md border border-white/10 text-[#a39e93] hover:text-[#eae3d9] hover:border-[#d4af37]/40 transition-all"
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#d4af37]" />}
        </button>
      )}

      {/* Subtle Custom Audio Upload Option */}
      <label className="p-2 rounded-full bg-[#121218]/80 backdrop-blur-md border border-white/10 text-[#a39e93] hover:text-[#d4af37] hover:border-[#d4af37]/40 transition-all cursor-pointer group" title="Upload custom song">
        <Music className="w-4 h-4" />
        <input
          type="file"
          accept="audio/*"
          className="hidden"
          onChange={handleFileUpload}
        />
      </label>
    </div>
  );
};
