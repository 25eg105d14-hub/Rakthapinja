import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Music } from 'lucide-react';

const tracks = [
  {
    id: 1,
    title: "Cybernetic Pulse",
    artist: "AI Gen - Neon Alpha",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://images.unsplash.com/photo-1614732414444-096e5f1122d5?auto=format&fit=crop&q=80&w=200&h=200", 
  },
  {
    id: 2,
    title: "Synthwave Override",
    artist: "AI Gen - Delta Core",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
    cover: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=200&h=200",
  },
  {
    id: 3,
    title: "Mainframe Breach",
    artist: "AI Gen - Ghost Protocol",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3",
    cover: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&q=80&w=200&h=200",
  }
];

export function MusicPlayer({ autoPlay }: { autoPlay: boolean }) {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement>(null);

  // Auto-play when explicitly enabled via overlay
  useEffect(() => {
    if (autoPlay) {
      setIsPlaying(true);
    }
  }, [autoPlay]);

  // Sync play/pause
  useEffect(() => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.play().catch((err) => {
        console.error("Audio playback failed:", err);
        setIsPlaying(false);
      });
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  // Sync volume
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  
  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % tracks.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + tracks.length) % tracks.length);
    setIsPlaying(true);
  };

  const currentTrack = tracks[currentTrackIndex];

  const formatTime = (time: number) => {
    if (!time || isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
       setProgress(audioRef.current.currentTime);
       setDuration(audioRef.current.duration);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    if (audioRef.current) {
       audioRef.current.currentTime = val;
       setProgress(val);
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 p-4 pb-6 sm:pb-4 z-40 bg-slate-950/80 backdrop-blur-md border-t border-slate-800/80 shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
       <audio 
         ref={audioRef}
         src={currentTrack.url}
         onEnded={handleNext}
         onTimeUpdate={handleTimeUpdate}
         onLoadedMetadata={handleTimeUpdate}
         crossOrigin="anonymous"
         autoPlay={autoPlay}
       />
       
       <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-4 md:gap-8 overflow-hidden">
          {/* Progress Bar Top constraint for mobile, positioned absolutely or inline */}
          <div className="w-full absolute top-0 left-0 h-1 bg-slate-900 group cursor-pointer" >
             <input 
               type="range"
               min={0}
               max={duration || 100}
               value={progress}
               onChange={handleSeek}
               className="absolute top-[-5px] left-0 w-full opacity-0 cursor-pointer z-10 h-3"
             />
             <div 
               className="h-full bg-fuchsia-500 shadow-[0_0_10px_#d946ef] transition-all duration-100 ease-linear"
               style={{ width: `${(progress / (duration || 0.1)) * 100}%` }}
             />
          </div>

          {/* Track Info */}
          <div className="flex items-center gap-4 w-full md:w-1/3 min-w-0">
             <div className="relative flex-shrink-0 w-12 h-12 rounded overflow-hidden shadow-[0_0_10px_rgba(217,70,239,0.3)] border border-fuchsia-900/50">
               <img src={currentTrack.cover} alt={currentTrack.title} className={`w-full h-full object-cover transition-transform duration-[10s] ${isPlaying ? 'scale-125' : 'scale-100'}`} />
               {isPlaying && (
                  <div className="absolute inset-0 bg-fuchsia-500/20 mix-blend-overlay flex items-center justify-center">
                     <Music size={16} className="text-white animate-[bounce_1s_ease-in-out_infinite]" />
                  </div>
               )}
             </div>
             <div className="flex flex-col min-w-0">
                <span className="text-fuchsia-50 font-display font-medium truncate">{currentTrack.title}</span>
                <span className="text-slate-400 text-xs truncate max-w-full font-mono">{currentTrack.artist}</span>
             </div>
          </div>

          {/* Player Controls */}
          <div className="flex flex-col items-center justify-center w-full md:w-1/3 mt-2 md:mt-0">
             <div className="flex items-center gap-6">
                <button onClick={handlePrev} className="text-slate-400 hover:text-cyan-400 transition-colors drop-shadow-[0_0_5px_rgba(34,211,238,0.5)] active:scale-90">
                   <SkipBack size={24} fill="currentColor" />
                </button>
                <button 
                  onClick={togglePlay} 
                  className="w-12 h-12 flex items-center justify-center bg-cyan-950 rounded-full border border-cyan-400 text-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.3)] hover:bg-cyan-900 hover:shadow-[0_0_20px_rgba(34,211,238,0.6)] hover:scale-105 active:scale-95 transition-all text-white"
                >
                   {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
                </button>
                <button onClick={handleNext} className="text-slate-400 hover:text-cyan-400 transition-colors drop-shadow-[0_0_5px_rgba(34,211,238,0.5)] active:scale-90">
                   <SkipForward size={24} fill="currentColor" />
                </button>
             </div>
          </div>

          {/* Volume Control */}
          <div className="hidden md:flex items-center justify-end gap-3 w-1/3 text-slate-400">
             <span className="text-xs font-mono w-10 text-right">{formatTime(progress)}</span>
             <button onClick={() => setIsMuted(!isMuted)} className="hover:text-cyan-400 transition-colors">
                {isMuted || volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
             </button>
             <input 
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={isMuted ? 0 : volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                className="w-24 accent-fuchsia-500 hover:accent-fuchsia-400"
             />
          </div>
       </div>
    </div>
  );
}
