import React, { useState, useEffect, useRef } from 'react';
import './AudioPlayer.css';

export default function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    // Create audio element
    const audio = new Audio('https://cdn.pixabay.com/download/audio/2022/01/18/audio_d0a13f69d2.mp3?filename=cinematic-ambient-115915.mp3'); // Premium generic ambient track
    audio.loop = true;
    audio.volume = 0.3; // Very subtle volume
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => console.log("Audio playback prevented:", e));
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className={`audio-player ${isPlaying ? 'playing' : ''}`} onClick={togglePlay}>
      <div className="audio-icon">
        <span className="bar bar-1"></span>
        <span className="bar bar-2"></span>
        <span className="bar bar-3"></span>
        <span className="bar bar-4"></span>
      </div>
      <div className="audio-text">SOUND</div>
    </div>
  );
}
