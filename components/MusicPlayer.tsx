
import React, { useState, useEffect } from 'react';
import { MusicOnIcon, MusicOffIcon } from './icons';

interface MusicPlayerProps {
  audioRef: React.RefObject<HTMLAudioElement>;
  musicUrl: string;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({ audioRef, musicUrl }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlayPause = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play().catch(error => console.log("Error playing audio:", error));
    }
    setIsPlaying(!isPlaying);
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);

    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);

    return () => {
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
    };
  }, [audioRef]);

  return (
    <>
      <audio ref={audioRef} src={musicUrl} loop />
      <button
        onClick={togglePlayPause}
        className="fixed bottom-5 right-5 w-14 h-14 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white z-50 shadow-lg border border-white/20 hover:bg-white/20 transition-all"
        aria-label={isPlaying ? "Pause Music" : "Play Music"}
      >
        {isPlaying ? <MusicOnIcon className="w-6 h-6 animate-pulse" /> : <MusicOffIcon className="w-6 h-6" />}
      </button>
    </>
  );
};
