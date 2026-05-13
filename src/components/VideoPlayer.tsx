import React, { useState, useRef, useEffect } from 'react';
import ReactPlayer from 'react-player';
import { 
  Play, Pause, RotateCcw, RotateCw, Volume2, VolumeX, Maximize, 
  Settings, Subtitles, SkipForward, ChevronLeft, Lock, Unlock, Monitor
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';

interface VideoPlayerProps {
  url: string;
  title: string;
}

const Player = ReactPlayer as any;

export default function VideoPlayer({ url, title }: VideoPlayerProps) {
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [muted, setMuted] = useState(false);
  const [played, setPlayed] = useState(0);
  const [duration, setDuration] = useState(0);
  const [seeking, setSeeking] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [isLocked, setIsLocked] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [pip, setPip] = useState(false);
  
  const playerRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const controlsTimeout = useRef<any>(null);
  const navigate = useNavigate();

  const handleMouseMove = () => {
    setShowControls(true);
    if (controlsTimeout.current) clearTimeout(controlsTimeout.current);
    controlsTimeout.current = setTimeout(() => {
      if (playing && !isLocked) setShowControls(false);
    }, 3000);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  const formatTime = (seconds: number) => {
    const date = new Date(seconds * 1000);
    const hh = date.getUTCHours();
    const mm = date.getUTCMinutes();
    const ss = String(date.getUTCSeconds()).padStart(2, '0');
    if (hh) {
      return `${hh}:${String(mm).padStart(2, '0')}:${ss}`;
    }
    return `${mm}:${ss}`;
  };

  return (
    <div 
      ref={containerRef}
      className="relative w-full aspect-video bg-black overflow-hidden group select-none"
      onMouseMove={handleMouseMove}
      onClick={() => !isLocked && setPlaying(!playing)}
    >
      <Player
        ref={playerRef}
        url={url}
        width="100%"
        height="100%"
        playing={playing}
        volume={volume}
        muted={muted}
        pip={pip}
        playbackRate={playbackRate}
        onProgress={(state: any) => !seeking && setPlayed(state.played)}
        onDuration={setDuration}
      />

      {/* Overlay / Controls */}
      <AnimatePresence>
        {showControls && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-black/60 flex flex-col justify-between p-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => navigate(-1)}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <h1 className="text-xl font-bold tracking-tight">{title}</h1>
              </div>
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setIsLocked(!isLocked)}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors"
                >
                  {isLocked ? <Lock className="w-5 h-5 text-brand" /> : <Unlock className="w-5 h-5" />}
                </button>
                <button 
                  onClick={() => setPip(!pip)}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors"
                >
                  <Monitor className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Locked Badge */}
            <AnimatePresence>
              {isLocked && showControls && (
                <motion.div 
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  className="self-center flex flex-col items-center gap-2"
                >
                  <div className="bg-brand/20 border border-brand/40 p-6 rounded-full text-brand animate-pulse">
                    <Lock className="w-12 h-12" />
                  </div>
                  <p className="text-xs font-bold uppercase tracking-widest text-brand">Controls Locked</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Bottom Controls */}
            {!isLocked && (
              <div className="space-y-4">
                {/* Seek Bar */}
                <div className="relative group/seek">
                  <input
                    type="range"
                    min={0}
                    max={0.999999}
                    step="any"
                    value={played}
                    onMouseDown={() => setSeeking(true)}
                    onChange={(e) => setPlayed(parseFloat(e.target.value))}
                    onMouseUp={(e) => {
                      setSeeking(false);
                      playerRef.current?.seekTo(parseFloat((e.target as any).value));
                    }}
                    className="w-full accent-brand bg-white/20 h-1.5 rounded-full cursor-pointer appearance-none outline-none group-hover/seek:h-2 transition-all"
                  />
                  <div 
                    className="absolute top-0 left-0 h-1.5 group-hover/seek:h-2 bg-brand rounded-full pointer-events-none"
                    style={{ width: `${played * 100}%` }}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-6">
                    <button onClick={() => setPlaying(!playing)} className="p-2 hover:text-brand transition-colors">
                      {playing ? <Pause className="w-7 h-7 fill-current" /> : <Play className="w-7 h-7 fill-current" />}
                    </button>
                    <button onClick={() => playerRef.current?.seekTo(played * duration - 10)} className="p-2 hover:bg-white/5 rounded-full">
                      <RotateCcw className="w-5 h-5" />
                    </button>
                    <button onClick={() => playerRef.current?.seekTo(played * duration + 10)} className="p-2 hover:bg-white/5 rounded-full">
                      <RotateCw className="w-5 h-5" />
                    </button>
                    
                    <div className="flex items-center gap-3">
                      <button onClick={() => setMuted(!muted)} className="p-2 hover:bg-white/5 rounded-full">
                        {muted || volume === 0 ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
                      </button>
                      <input 
                        type="range" 
                        min={0} max={1} step="any" 
                        value={volume} 
                        onChange={(e) => setVolume(parseFloat(e.target.value))}
                        className="w-24 accent-white bg-white/20 h-1 rounded-full cursor-pointer" 
                      />
                    </div>

                    <div className="text-sm font-medium">
                      <span>{formatTime(played * duration)}</span>
                      <span className="text-white/40 mx-2">/</span>
                      <span className="text-white/60">{formatTime(duration)}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <button className="flex items-center gap-2 px-3 py-1 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-bold ring-1 ring-white/10">
                      <Subtitles className="w-4 h-4" />
                      Captions
                    </button>
                    
                    <div className="relative group/speed">
                      <button className="text-xs font-bold hover:text-brand transition-colors">
                        {playbackRate}x
                      </button>
                      <div className="absolute bottom-full right-0 mb-4 glass rounded-xl py-2 w-20 opacity-0 invisible group-hover/speed:opacity-100 group-hover/speed:visible transition-all">
                        {[0.5, 1, 1.5, 2].map((rate) => (
                          <button 
                            key={rate}
                            onClick={() => setPlaybackRate(rate)}
                            className={cn(
                              "w-full px-4 py-1.5 text-[10px] font-bold text-center hover:bg-white/10",
                              playbackRate === rate ? "text-brand" : "text-white"
                            )}
                          >
                            {rate}x
                          </button>
                        ))}
                      </div>
                    </div>

                    <button onClick={toggleFullscreen} className="p-2 hover:bg-white/5 rounded-full">
                      <Maximize className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
