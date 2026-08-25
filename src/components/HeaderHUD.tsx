import React from 'react';
import { Volume2, VolumeX, RotateCcw, Maximize2, Zap, Eye, Trophy, Play } from 'lucide-react';
import { LevelConfig, CameraMode } from '../types';

interface HeaderHUDProps {
  levelConfig: LevelConfig;
  levelNumber: number;
  survivorCount: number;
  totalCount: number;
  isMuted: boolean;
  onToggleMute: () => void;
  onRestart: () => void;
  speedMultiplier: number;
  onCycleSpeed: () => void;
  cameraMode: CameraMode;
  onCycleCamera: () => void;
}

export const HeaderHUD: React.FC<HeaderHUDProps> = ({
  levelConfig,
  levelNumber,
  survivorCount,
  totalCount,
  isMuted,
  onToggleMute,
  onRestart,
  speedMultiplier,
  onCycleSpeed,
  cameraMode,
  onCycleCamera,
}) => {
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  return (
    <header
      id="game-header-hud"
      className="absolute top-0 left-0 right-0 z-20 h-16 bg-[#16213e]/95 backdrop-blur-md border-b-4 border-[#e94560] flex items-center justify-between px-4 sm:px-8 shrink-0 shadow-2xl pointer-events-auto"
    >
      {/* Left: Brand & Stage Info */}
      <div className="flex items-center space-x-3 sm:space-x-5">
        <div className="bg-[#e94560] text-white px-3 sm:px-4 py-1 rounded-full font-black italic tracking-tighter text-sm sm:text-lg shadow-md shadow-[#e94560]/30 select-none">
          C.V.G.A.
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider leading-none">
            Current Stage
          </span>
          <span className="text-sm sm:text-base font-black leading-snug text-white truncate max-w-[180px] sm:max-w-[320px]">
            LEVEL {levelNumber}: {levelConfig.name.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Center / Right Stats & Controls */}
      <div className="flex items-center space-x-3 sm:space-x-6">
        {/* Survivors Metric */}
        <div className="text-center hidden sm:block">
          <div className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">
            {levelNumber === 10 ? 'Grand Finalists' : 'Survivors'}
          </div>
          <div className="text-lg sm:text-xl font-black text-[#4eeaff] leading-none">
            {levelNumber === 10 ? (
              <span className="text-yellow-300">2 Finalists <span className="text-xs text-yellow-400/80 font-bold">→ 1 Winner</span></span>
            ) : (
              <span>{survivorCount} <span className="text-xs text-gray-400 font-semibold">/ {totalCount}</span></span>
            )}
          </div>
        </div>

        <div className="h-8 w-[1px] bg-white/10 hidden sm:block" />

        {/* Speed Toggle */}
        <button
          id="btn-speed-toggle"
          onClick={onCycleSpeed}
          title="Simulation Speed"
          className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-[#4eeaff] text-xs font-black border border-white/10 transition-all cursor-pointer shadow-sm"
        >
          <Zap className="w-3.5 h-3.5 fill-current" />
          <span>{speedMultiplier}x</span>
        </button>

        {/* Camera Toggle */}
        <button
          id="btn-camera-toggle"
          onClick={onCycleCamera}
          title="Camera View Mode"
          className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white text-xs font-bold border border-white/10 transition-all cursor-pointer shadow-sm"
        >
          <Eye className="w-3.5 h-3.5 text-[#4eeaff]" />
          <span className="capitalize">{cameraMode}</span>
        </button>

        {/* Sound Toggle */}
        <button
          id="btn-sound-toggle"
          onClick={onToggleMute}
          title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
          className={`p-2 rounded-lg border transition-all cursor-pointer shadow-sm ${
            isMuted
              ? 'bg-[#e94560]/20 border-[#e94560]/50 text-[#e94560] hover:bg-[#e94560]/30'
              : 'bg-white/5 border-white/10 text-white hover:bg-white/10'
          }`}
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#4eeaff]" />}
        </button>

        {/* Fullscreen Toggle */}
        <button
          id="btn-fullscreen-toggle"
          onClick={toggleFullscreen}
          title="Toggle Fullscreen"
          className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-all cursor-pointer shadow-sm hidden sm:flex"
        >
          <Maximize2 className="w-4 h-4" />
        </button>

        {/* Restart Button */}
        <button
          id="btn-restart-simulation"
          onClick={onRestart}
          title="Restart Entire Tournament"
          className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#e94560] hover:bg-[#d1334d] text-white text-xs font-black tracking-wider transition-all cursor-pointer shadow-md shadow-[#e94560]/30"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">RESTART</span>
        </button>
      </div>
    </header>
  );
};

