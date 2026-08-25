import React from 'react';
import { Trophy, Crown, Medal, RotateCcw, Award, Sparkles } from 'lucide-react';
import { CountryballState } from '../types';

interface VictoryScreenProps {
  podium: CountryballState[];
  allBalls: CountryballState[];
  onRestart: () => void;
}

export const VictoryScreen: React.FC<VictoryScreenProps> = ({ podium, allBalls, onRestart }) => {
  const champion = podium[0];
  const second = podium[1];
  const third = podium[2];

  const fullRanking = [...allBalls].sort((a, b) => {
    if (a.eliminated && !b.eliminated) return 1;
    if (!a.eliminated && b.eliminated) return -1;
    return (a.finishPosition || 99) - (b.finishPosition || 99);
  });

  return (
    <div
      id="victory-screen-container"
      className="absolute inset-0 z-40 flex flex-col items-center justify-center bg-[#1a1a2e]/95 backdrop-blur-lg text-white p-4 sm:p-6 overflow-y-auto"
    >
      {/* Background Ambient Glows */}
      <div className="absolute inset-0 bg-vibrant-grid opacity-30 pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#e94560]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#4eeaff]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 w-full max-w-2xl flex flex-col items-center text-center space-y-5 my-auto">
        {/* Championship Header */}
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-gradient-to-r from-yellow-500/20 via-amber-400/30 to-yellow-500/20 border border-yellow-400/40 text-yellow-300 text-xs font-black uppercase tracking-widest shadow-lg shadow-yellow-500/20">
            <Crown className="w-4 h-4 text-yellow-400 animate-pulse" />
            <span>SOLE GRAND CHAMPION CROWNED</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-[#4eeaff] to-[#e94560] drop-shadow-2xl">
            {champion ? champion.country.name : 'CHAMPION'}
          </h1>
          <p className="text-xs sm:text-sm font-bold text-gray-300 uppercase tracking-wider">
            Conquered 10 Lethal Giant Animal Biomes Out Of 20 Nations!
          </p>
        </div>

        {/* 3D Podium Display */}
        <div className="flex items-end justify-center gap-2.5 sm:gap-6 w-full max-w-md pt-2 pb-1">
          {/* 2nd Place Runner-Up */}
          {second && (
            <div className="flex flex-col items-center flex-1">
              <div className="mb-2 flex flex-col items-center">
                <span
                  className="w-10 h-10 rounded-full border-2 border-white/60 shadow-lg mb-1 flex items-center justify-center font-black text-xs"
                  style={{ backgroundColor: second.country.primaryColor }}
                >
                  2
                </span>
                <span className="text-xs font-bold text-gray-300 truncate max-w-[80px]">
                  {second.country.name}
                </span>
                <span className="text-[9px] uppercase font-bold text-[#4eeaff]">Finalist</span>
              </div>
              <div className="w-full h-24 bg-gradient-to-t from-[#0f172a] to-[#16213e] rounded-t-xl flex flex-col items-center justify-center border-t-2 border-[#4eeaff] shadow-xl">
                <Medal className="w-6 h-6 text-[#4eeaff] mb-1" />
                <span className="text-xs font-black text-[#4eeaff]">2ND</span>
              </div>
            </div>
          )}

          {/* 1st Place Champion */}
          {champion && (
            <div className="flex flex-col items-center flex-1">
              <div className="mb-2 flex flex-col items-center">
                <Crown className="w-8 h-8 text-yellow-400 animate-bounce mb-0.5" />
                <span
                  className="w-16 h-16 rounded-full border-4 border-yellow-400 shadow-2xl mb-1 flex items-center justify-center font-black text-base text-white ring-4 ring-yellow-400/30"
                  style={{ backgroundColor: champion.country.primaryColor }}
                >
                  🏆
                </span>
                <span className="text-sm font-black text-yellow-300 truncate max-w-[110px]">
                  {champion.country.name}
                </span>
                <span className="text-[10px] uppercase font-black text-yellow-400">Winner</span>
              </div>
              <div className="w-full h-36 bg-gradient-to-t from-[#d1334d] to-[#e94560] rounded-t-xl flex flex-col items-center justify-center border-t-4 border-yellow-300 shadow-2xl shadow-[#e94560]/40 text-white">
                <Trophy className="w-8 h-8 fill-current text-yellow-300 mb-1 animate-pulse" />
                <span className="text-sm font-black tracking-wider">1ST PLACE</span>
              </div>
            </div>
          )}

          {/* 3rd Place Bronze */}
          {third && (
            <div className="flex flex-col items-center flex-1">
              <div className="mb-2 flex flex-col items-center">
                <span
                  className="w-10 h-10 rounded-full border-2 border-white/40 shadow-lg mb-1 flex items-center justify-center font-black text-xs"
                  style={{ backgroundColor: third.country.primaryColor }}
                >
                  3
                </span>
                <span className="text-xs font-bold text-gray-300 truncate max-w-[80px]">
                  {third.country.name}
                </span>
                <span className="text-[9px] uppercase font-bold text-amber-400">Bronze</span>
              </div>
              <div className="w-full h-20 bg-gradient-to-t from-black to-[#0f172a] rounded-t-xl flex flex-col items-center justify-center border-t-2 border-amber-600 shadow-xl">
                <Award className="w-6 h-6 text-amber-500 mb-1" />
                <span className="text-xs font-black text-amber-400">3RD</span>
              </div>
            </div>
          )}
        </div>

        {/* Full Rankings with Elimination Status */}
        <div className="w-full bg-[#16213e] border border-white/10 rounded-2xl p-4 max-h-44 overflow-y-auto shadow-xl">
          <div className="flex items-center justify-between text-xs font-black text-[#4eeaff] text-left mb-2 uppercase tracking-wider">
            <span>Tournament Elimination Standings</span>
            <span className="text-gray-400 text-[10px]">20 Competitors</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-xs text-left">
            {fullRanking.map((b, idx) => (
              <div
                key={b.id}
                className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg border transition-colors ${
                  idx === 0
                    ? 'bg-yellow-500/15 border-yellow-400/40 text-yellow-200'
                    : idx === 1
                    ? 'bg-[#4eeaff]/10 border-[#4eeaff]/30 text-white'
                    : 'bg-[#0f172a]/80 border-white/5 text-gray-300'
                }`}
              >
                <span className="font-black italic text-gray-500 w-4">{idx + 1}</span>
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0 border border-white/20"
                  style={{ backgroundColor: b.country.primaryColor }}
                />
                <div className="truncate flex-1">
                  <div className="truncate font-semibold">{b.country.name}</div>
                  {b.eliminatedInLevel && (
                    <div className="text-[9px] text-gray-400">Lvl {b.eliminatedInLevel} cut</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Restart Button */}
        <button
          id="btn-play-again"
          onClick={onRestart}
          className="flex items-center justify-center gap-2 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-[#e94560] via-[#ff6b81] to-[#e94560] hover:from-[#d1334d] hover:to-[#e94560] text-white font-black text-sm sm:text-base uppercase tracking-wider shadow-2xl shadow-[#e94560]/40 transition-all transform hover:scale-[1.02] cursor-pointer"
        >
          <RotateCcw className="w-5 h-5" />
          <span>PLAY AGAIN (NEW TOURNAMENT)</span>
        </button>
      </div>
    </div>
  );
};

