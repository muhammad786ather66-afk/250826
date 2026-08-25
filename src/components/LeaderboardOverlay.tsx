import React from 'react';
import { CountryballState } from '../types';

interface LeaderboardProps {
  balls: CountryballState[];
  trackLength: number;
}

export const LeaderboardOverlay: React.FC<LeaderboardProps> = ({ balls, trackLength }) => {
  // Sort balls by rank
  const sorted = [...balls].sort((a, b) => a.rank - b.rank);
  const activeCount = balls.filter((b) => !b.eliminated).length;

  return (
    <aside
      id="live-leaderboard"
      className="absolute top-20 right-4 z-20 w-72 bg-[#0f172a]/90 backdrop-blur-md border border-white/10 rounded-2xl p-4 shadow-2xl text-white select-none pointer-events-none flex flex-col"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5 mb-3">
        <h3 className="text-xs font-black uppercase text-gray-400 tracking-[0.2em]">
          Live Leaderboard
        </h3>
        <div className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#4eeaff]/15 text-[#4eeaff] border border-[#4eeaff]/30">
          {activeCount} / {balls.length} Active
        </div>
      </div>

      {/* List */}
      <div className="space-y-1.5 max-h-72 overflow-y-auto pr-1">
        {sorted.slice(0, 8).map((ball) => {
          const progressPercent = Math.min(100, Math.max(0, (ball.distanceTraveled / trackLength) * 100));
          const isLeader = ball.rank === 1 && !ball.eliminated;
          const isPodium = ball.rank <= 3 && !ball.eliminated;

          if (isLeader) {
            return (
              <div
                key={ball.id}
                className="flex items-center justify-between p-2 bg-[#e94560] text-white rounded-xl shadow-lg shadow-[#e94560]/30 border border-[#e94560]"
              >
                <div className="flex items-center space-x-2.5 min-w-0">
                  <span className="font-black italic text-base w-4 text-center">1</span>
                  <div
                    className="w-5 h-5 rounded-full border-2 border-white shrink-0 shadow-sm"
                    style={{ backgroundColor: ball.country.primaryColor }}
                  />
                  <span className="font-black uppercase text-xs truncate">{ball.country.name}</span>
                </div>
                <span className="text-[10px] font-mono font-bold bg-black/20 px-2 py-0.5 rounded-md">
                  {Math.round(ball.distanceTraveled)}m
                </span>
              </div>
            );
          }

          return (
            <div
              key={ball.id}
              className={`flex items-center justify-between p-2 rounded-lg text-xs transition-colors ${
                ball.eliminated
                  ? 'bg-[#e94560]/10 border border-[#e94560]/20 text-gray-400 opacity-60'
                  : 'bg-white/5 hover:bg-white/10 text-white'
              }`}
            >
              <div className="flex items-center space-x-2.5 min-w-0">
                <span
                  className={`font-black italic w-4 text-center ${
                    isPodium ? 'text-[#4eeaff]' : 'text-gray-500'
                  }`}
                >
                  {ball.rank}
                </span>
                <div
                  className="w-4 h-4 rounded-full border border-white/30 shrink-0"
                  style={{ backgroundColor: ball.country.primaryColor }}
                />
                <span className="font-bold text-xs truncate">{ball.country.name}</span>
              </div>

              <div className="flex items-center space-x-2 shrink-0">
                {ball.eliminated ? (
                  <span className="text-[9px] uppercase font-black text-[#e94560] bg-[#e94560]/20 px-1.5 py-0.5 rounded border border-[#e94560]/40">
                    OUT
                  </span>
                ) : ball.finished ? (
                  <span className="text-[9px] uppercase font-black text-[#4eeaff] bg-[#4eeaff]/20 px-1.5 py-0.5 rounded border border-[#4eeaff]/40">
                    WIN
                  </span>
                ) : (
                  <div className="flex items-center space-x-1.5">
                    <span className="text-[10px] font-mono text-gray-400">
                      {Math.round(ball.distanceTraveled)}m
                    </span>
                    <div className="w-8 bg-white/10 h-1.5 rounded-full overflow-hidden">
                      <div
                        className="bg-[#4eeaff] h-full rounded-full transition-all duration-150"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
};

