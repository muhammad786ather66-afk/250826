import React, { useState } from 'react';
import { Play, Volume2, VolumeX, ShieldAlert, Sparkles, ChevronRight } from 'lucide-react';
import { COUNTRIES } from '../data/countries';

interface TitleScreenProps {
  onStart: (startLevel?: number) => void;
  isMuted: boolean;
  onToggleMute: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({ onStart, isMuted, onToggleMute }) => {
  const [activeTab, setActiveTab] = useState<'tournament' | 'levels' | 'countries'>('tournament');

  const levelList = [
    { num: 1, name: 'Giant Jungle', animal: 'Silverback Gorilla', theme: 'Jungle Canopy' },
    { num: 2, name: 'Savannah Stampede', animal: 'Rhino & Elephants', theme: 'Great Plains' },
    { num: 3, name: 'Ocean Monster', animal: 'Megalodon Shark', theme: 'Coastal Docks' },
    { num: 4, name: 'Dinosaur Valley', animal: 'Apex Tyrannosaurus', theme: 'Volcano Chasm' },
    { num: 5, name: 'Arctic Ice Survival', animal: 'Polar Bear & Orca', theme: 'Glacial Sheets' },
    { num: 6, name: 'Giant Insect Forest', animal: 'Spider & Mantis', theme: 'Micro Realm' },
    { num: 7, name: 'Waterfall Canyon', animal: 'Giant Crocodile', theme: 'River Rapids' },
    { num: 8, name: 'Giant Desert', animal: 'Emperor Scorpion', theme: 'Shifting Dunes' },
    { num: 9, name: 'Monster City', animal: 'Kaiju King Ape', theme: 'Neon Overpass' },
    { num: 10, name: 'Ultimate Kingdom', animal: 'Titan Sovereign', theme: 'Championship' },
  ];

  return (
    <div
      id="title-screen-container"
      className="absolute inset-0 z-40 flex flex-col items-center justify-center bg-[#1a1a2e]/95 text-white p-6 overflow-y-auto"
    >
      {/* Background Ambient Glows & Dot Grid */}
      <div className="absolute inset-0 bg-vibrant-grid opacity-30 pointer-events-none" />
      <div className="absolute top-16 left-12 w-80 h-80 bg-[#e94560]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-16 right-16 w-96 h-96 bg-[#4eeaff]/15 rounded-full blur-3xl pointer-events-none" />

      {/* Main Content Box */}
      <div className="relative z-10 w-full max-w-4xl flex flex-col items-center text-center space-y-6 my-auto">
        {/* Top Brand Tag */}
        <div className="flex items-center space-x-3">
          <div className="bg-[#e94560] text-white px-4 py-1 rounded-full font-black italic tracking-tighter text-xl shadow-lg shadow-[#e94560]/30 select-none">
            C.V.G.A.
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[#4eeaff] text-xs font-bold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Auto-Play Survival Simulation</span>
          </div>
        </div>

        {/* Title Header */}
        <div className="space-y-2">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-[#4eeaff] to-[#e94560] drop-shadow-2xl">
            COUNTRYBALLS
          </h1>
          <div className="flex items-center justify-center gap-4">
            <span className="h-0.5 w-12 sm:w-20 bg-[#e94560]/60" />
            <span className="text-xl sm:text-3xl font-black tracking-widest text-white uppercase drop-shadow">
              VS GIANT ANIMALS
            </span>
            <span className="h-0.5 w-12 sm:w-20 bg-[#4eeaff]/60" />
          </div>
          <p className="text-sm sm:text-base font-bold text-gray-300 tracking-wider uppercase">
            20 Countries • 10 Lethal Biomes • 1 Champion
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 bg-[#16213e] p-1.5 rounded-2xl border border-white/10 text-xs font-bold shadow-xl">
          <button
            onClick={() => setActiveTab('tournament')}
            className={`px-5 py-2.5 rounded-xl transition-all cursor-pointer ${
              activeTab === 'tournament'
                ? 'bg-[#e94560] text-white font-black shadow-lg shadow-[#e94560]/30'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Start Tournament
          </button>
          <button
            onClick={() => setActiveTab('levels')}
            className={`px-5 py-2.5 rounded-xl transition-all cursor-pointer ${
              activeTab === 'levels'
                ? 'bg-[#e94560] text-white font-black shadow-lg shadow-[#e94560]/30'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Level Select
          </button>
          <button
            onClick={() => setActiveTab('countries')}
            className={`px-5 py-2.5 rounded-xl transition-all cursor-pointer ${
              activeTab === 'countries'
                ? 'bg-[#e94560] text-white font-black shadow-lg shadow-[#e94560]/30'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            View Competitors ({COUNTRIES.length})
          </button>
        </div>

        {/* Tab 1: Tournament Play */}
        {activeTab === 'tournament' && (
          <div className="space-y-6 w-full max-w-xl">
            {/* Start Button */}
            <button
              id="btn-start-simulation"
              onClick={() => onStart(1)}
              className="w-full group relative flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-[#e94560] via-[#ff6b81] to-[#e94560] hover:from-[#d1334d] hover:to-[#e94560] text-white font-black text-xl tracking-wider uppercase shadow-2xl shadow-[#e94560]/40 transition-all transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <Play className="w-6 h-6 fill-current" />
              <span>START SIMULATION</span>
              <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>

            {/* Feature Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-left">
              <div className="bg-[#16213e]/90 border border-white/10 p-3 rounded-xl shadow-md">
                <div className="text-[#e94560] text-[10px] font-black uppercase tracking-wider">Physics</div>
                <div className="text-xs font-bold text-white">Marble Kinematics</div>
              </div>
              <div className="bg-[#16213e]/90 border border-white/10 p-3 rounded-xl shadow-md">
                <div className="text-[#4eeaff] text-[10px] font-black uppercase tracking-wider">Animal AI</div>
                <div className="text-xs font-bold text-white">Dynamic Hazards</div>
              </div>
              <div className="bg-[#16213e]/90 border border-white/10 p-3 rounded-xl shadow-md">
                <div className="text-yellow-400 text-[10px] font-black uppercase tracking-wider">Shortcuts</div>
                <div className="text-xs font-bold text-white">Wild Comebacks</div>
              </div>
              <div className="bg-[#16213e]/90 border border-white/10 p-3 rounded-xl shadow-md">
                <div className="text-emerald-400 text-[10px] font-black uppercase tracking-wider">Auto-Play</div>
                <div className="text-xs font-bold text-white">Autonomous Sim</div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Level Select */}
        {activeTab === 'levels' && (
          <div className="w-full space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 max-h-80 overflow-y-auto p-1">
              {levelList.map((lvl) => (
                <button
                  key={lvl.num}
                  onClick={() => onStart(lvl.num)}
                  className="flex flex-col text-left p-3 rounded-xl bg-[#16213e] hover:bg-[#16213e]/80 border border-white/10 hover:border-[#e94560] transition-all cursor-pointer group shadow-md"
                >
                  <div className="flex items-center justify-between text-[11px] font-black text-[#4eeaff] mb-1">
                    <span>LVL {lvl.num}</span>
                    <Play className="w-3 h-3 text-[#e94560] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="text-xs font-black text-white truncate">{lvl.name}</div>
                  <div className="text-[10px] text-gray-400 truncate mt-0.5">{lvl.animal}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Competitor Countries */}
        {activeTab === 'countries' && (
          <div className="w-full">
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2 max-h-72 overflow-y-auto p-1">
              {COUNTRIES.map((c, idx) => (
                <div
                  key={c.id}
                  className="flex items-center gap-2.5 p-2.5 rounded-xl bg-[#16213e] border border-white/10 text-left shadow-sm"
                >
                  <span className="text-[10px] font-black italic text-[#4eeaff] w-4">{idx + 1}</span>
                  <span
                    className="w-3.5 h-3.5 rounded-full shrink-0 shadow-sm border border-white/30"
                    style={{ backgroundColor: c.primaryColor }}
                  />
                  <div className="truncate">
                    <div className="text-xs font-bold text-white truncate">{c.name}</div>
                    <div className="text-[9px] text-gray-400 uppercase font-semibold">
                      {c.personality.speedMod > 1 ? 'Agile' : 'Balanced'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bottom Audio Toggle Bar */}
        <div className="flex items-center gap-4 text-xs text-gray-400 pt-2 border-t border-white/10 w-full max-w-xl justify-between">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-[#4eeaff]" />
            <span>Unpredictable physics marble competition</span>
          </div>
          <button
            onClick={onToggleMute}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-all cursor-pointer"
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5 text-[#e94560]" /> : <Volume2 className="w-3.5 h-3.5 text-[#4eeaff]" />}
            <span>Sound {isMuted ? 'OFF' : 'ON'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

