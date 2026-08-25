import React from 'react';
import { Trophy, Skull, ArrowRight, CheckCircle2 } from 'lucide-react';
import { CountryballState, LevelConfig } from '../types';

interface LevelTransitionModalProps {
  levelConfig: LevelConfig;
  levelNumber: number;
  balls: CountryballState[];
  eliminatedThisRound: CountryballState[];
  countdownSeconds: number;
  onSkip: () => void;
}

export const LevelTransitionModal: React.FC<LevelTransitionModalProps> = ({
  levelConfig,
  levelNumber,
  balls,
  eliminatedThisRound,
  countdownSeconds,
  onSkip,
}) => {
  const activeBalls = balls.filter((b) => !b.eliminated);
  const currentLeader = [...activeBalls].sort((a, b) => (a.finishPosition || 99) - (b.finishPosition || 99))[0];
  const nextLevelNumber = levelNumber + 1;
  const isFinalShowdownNext = nextLevelNumber === 10;

  return (
    <div
      id="level-transition-overlay"
      className="absolute inset-0 z-30 flex items-center justify-center bg-[#1a1a2e]/85 backdrop-blur-md p-6 animate-fade-in select-none"
    >
      <div className="relative w-full max-w-lg bg-[#16213e] border border-white/10 border-t-4 border-t-[#e94560] rounded-2xl shadow-2xl p-6 text-white text-center space-y-4">
        {/* Header */}
        <div className="space-y-1">
          <div className="inline-block px-3 py-0.5 rounded-full bg-[#4eeaff]/15 text-[#4eeaff] text-[11px] font-black uppercase tracking-widest border border-[#4eeaff]/30 mb-1">
            LEVEL {levelNumber} COMPLETED
          </div>
          <h2 className="text-2xl font-black tracking-tight text-white uppercase">
            {levelConfig.name}
          </h2>
          <p className="text-xs text-gray-400">{levelConfig.subtitle}</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-[#0f172a] border border-white/10 p-3 rounded-xl flex flex-col items-center">
            <CheckCircle2 className="w-5 h-5 text-[#4eeaff] mb-1" />
            <span className="text-[10px] uppercase font-bold text-gray-400">Survivors Advancing</span>
            <span className="text-xl font-black text-[#4eeaff]">
              {activeBalls.length} <span className="text-xs text-gray-500 font-medium">/ 20</span>
            </span>
          </div>

          <div className="bg-[#0f172a] border border-white/10 p-3 rounded-xl flex flex-col items-center">
            <Trophy className="w-5 h-5 text-yellow-400 mb-1" />
            <span className="text-[10px] uppercase font-bold text-gray-400">Round Winner</span>
            <span className="text-base font-black text-yellow-300 truncate max-w-[140px]">
              {currentLeader ? currentLeader.country.name : 'None'}
            </span>
          </div>
        </div>

        {/* Eliminated Countryballs list */}
        {eliminatedThisRound.length > 0 && (
          <div className="bg-[#e94560]/10 border border-[#e94560]/30 p-3 rounded-xl text-left space-y-1.5">
            <div className="flex items-center justify-between text-xs font-bold text-[#e94560] uppercase">
              <div className="flex items-center gap-1.5">
                <Skull className="w-3.5 h-3.5" />
                <span>Eliminated This Level ({eliminatedThisRound.length})</span>
              </div>
              <span className="text-[10px] text-rose-300/80 lowercase">fell behind cut line</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {eliminatedThisRound.map((b) => (
                <span
                  key={b.id}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-[#e94560]/20 text-rose-200 border border-[#e94560]/40 shadow-sm"
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: b.country.primaryColor }}
                  />
                  <span>{b.country.name}</span>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Next Level Teaser */}
        <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-xs flex items-center justify-between">
          <div className="text-left">
            <span className="text-[10px] font-black uppercase text-gray-400 tracking-wider block">
              Up Next:
            </span>
            <span className="font-bold text-[#4eeaff]">
              {isFinalShowdownNext ? '👑 LEVEL 10: GRAND FINALE (TOP 2 SHOWDOWN)' : `LEVEL ${nextLevelNumber}: ${activeBalls.length} Contenders Racing`}
            </span>
          </div>
          {isFinalShowdownNext && (
            <span className="px-2 py-0.5 bg-yellow-400/20 text-yellow-300 text-[10px] font-black uppercase rounded border border-yellow-400/30 animate-pulse">
              1 Champion
            </span>
          )}
        </div>

        {/* Action Button & Timer */}
        <div className="pt-1">
          <button
            id="btn-skip-transition"
            onClick={onSkip}
            className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-gradient-to-r from-[#e94560] to-[#ff6b81] hover:from-[#d1334d] hover:to-[#e94560] text-white font-black text-sm uppercase tracking-wider shadow-lg shadow-[#e94560]/30 transition-all cursor-pointer"
          >
            <span>Next Level in {Math.ceil(countdownSeconds)}s</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

