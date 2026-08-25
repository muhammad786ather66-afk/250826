import React, { useState, useEffect, useRef, useReducer } from 'react';
import { GameEngine } from './engine/gameEngine';
import { GameCanvas } from './components/GameCanvas';
import { HeaderHUD } from './components/HeaderHUD';
import { LeaderboardOverlay } from './components/LeaderboardOverlay';
import { TitleScreen } from './components/TitleScreen';
import { LevelTransitionModal } from './components/LevelTransitionModal';
import { VictoryScreen } from './components/VictoryScreen';
import { sound } from './audio/soundEngine';

export default function App() {
  const engineRef = useRef<GameEngine | null>(null);
  if (!engineRef.current) {
    engineRef.current = new GameEngine();
  }
  const engine = engineRef.current;

  // Force re-render for React UI overlays on state changes
  const [, forceUpdate] = useReducer((x) => x + 1, 0);

  const [isMuted, setIsMuted] = useState<boolean>(sound.getMuted());
  const [speedMultiplier, setSpeedMultiplier] = useState<number>(1);
  const [cameraMode, setCameraMode] = useState<'auto' | 'leader' | 'pack'>('auto');

  useEffect(() => {
    engine.onStateUpdate = () => {
      // Throttle React state sync
      if (engine.frameCount % 5 === 0) {
        forceUpdate();
      }
    };
  }, [engine]);

  const handleStartGame = (startLevel: number = 1) => {
    engine.startSimulation(startLevel);
    forceUpdate();
  };

  const handleRestart = () => {
    engine.restartSimulation();
    forceUpdate();
  };

  const handleToggleMute = () => {
    const muted = sound.toggleMute();
    setIsMuted(muted);
    if (!muted && engine.stage === 'RACING') {
      sound.startMusicForLevel(engine.currentLevelNumber, engine.currentLevelConfig.musicStyle);
    }
  };

  const handleCycleSpeed = () => {
    const speeds = [1, 1.5, 2];
    const nextIdx = (speeds.indexOf(speedMultiplier) + 1) % speeds.length;
    const nextSpeed = speeds[nextIdx];
    setSpeedMultiplier(nextSpeed);
    engine.simSpeedMultiplier = nextSpeed;
    forceUpdate();
  };

  const handleCycleCamera = () => {
    const modes: ('auto' | 'leader' | 'pack')[] = ['auto', 'leader', 'pack'];
    const nextIdx = (modes.indexOf(cameraMode) + 1) % modes.length;
    const nextMode = modes[nextIdx];
    setCameraMode(nextMode);
    engine.cameraMode = nextMode;
    forceUpdate();
  };

  const handleSkipTransition = () => {
    engine.skipLevelTransition();
    forceUpdate();
  };

  const activeSurvivors = engine.balls.filter((b) => !b.eliminated).length;

  return (
    <main id="app-container" className="relative w-screen h-screen overflow-hidden bg-[#1a1a2e] select-none flex flex-col">
      {/* 1. Main Canvas Simulation */}
      <GameCanvas engine={engine} />

      {/* 2. Top Header HUD (During active race & results) */}
      {engine.stage !== 'TITLE' && (
        <HeaderHUD
          levelConfig={engine.currentLevelConfig}
          levelNumber={engine.currentLevelNumber}
          survivorCount={activeSurvivors}
          totalCount={engine.balls.length}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
          onRestart={handleRestart}
          speedMultiplier={speedMultiplier}
          onCycleSpeed={handleCycleSpeed}
          cameraMode={cameraMode}
          onCycleCamera={handleCycleCamera}
        />
      )}

      {/* 3. Live Leaderboard (During active race) */}
      {(engine.stage === 'RACING' || engine.stage === 'COUNTDOWN') && (
        <LeaderboardOverlay
          balls={engine.balls}
          trackLength={engine.currentLevelConfig.trackLength}
        />
      )}

      {/* 4. Bottom Level Progress Footer Bar (During active simulation) */}
      {engine.stage !== 'TITLE' && (
        <footer
          id="game-footer-hud"
          className="absolute bottom-0 left-0 right-0 h-12 bg-[#0f172a]/95 backdrop-blur-md flex items-center px-4 sm:px-8 border-t border-white/10 shrink-0 justify-between z-20 pointer-events-auto"
        >
          {/* Stage Dots Indicator */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            <span className="text-[10px] uppercase font-bold text-gray-400 tracking-widest hidden sm:inline">
              Progress:
            </span>
            <div className="flex items-center space-x-1.5 sm:space-x-2">
              {Array.from({ length: 10 }, (_, i) => i + 1).map((lvl) => {
                const isCompleted = lvl < engine.currentLevelNumber;
                const isCurrent = lvl === engine.currentLevelNumber;

                if (isCurrent) {
                  return (
                    <div
                      key={lvl}
                      title={`Level ${lvl} (Current)`}
                      className="w-4 h-4 rounded-full border-2 border-[#e94560] flex items-center justify-center animate-pulse"
                    >
                      <div className="w-2 h-2 bg-[#e94560] rounded-full" />
                    </div>
                  );
                }

                if (isCompleted) {
                  return (
                    <div
                      key={lvl}
                      title={`Level ${lvl} (Cleared)`}
                      className="w-2.5 h-2.5 rounded-full bg-[#4eeaff] shadow-sm shadow-[#4eeaff]/50"
                    />
                  );
                }

                return (
                  <div
                    key={lvl}
                    title={`Level ${lvl}`}
                    className="w-2 h-2 rounded-full bg-white/20"
                  />
                );
              })}
            </div>
          </div>

          {/* Biome Hazard Tag */}
          <div className="hidden md:flex items-center space-x-2 bg-white/5 border border-white/10 px-3 py-1 rounded-full text-[10px] font-bold text-gray-300 uppercase tracking-widest">
            <span className="text-[#e94560]">Hazard:</span>
            <span className="text-white">{engine.currentLevelConfig.animals[0]?.name || 'Giant Hazards'}</span>
          </div>

          {/* Right Status */}
          <div className="flex items-center space-x-3 text-xs text-gray-400">
            <span className="font-mono text-[11px] text-[#4eeaff]">
              {Math.round(engine.currentLevelConfig.trackLength)}m COURSE
            </span>
          </div>
        </footer>
      )}

      {/* 5. Title Screen */}
      {engine.stage === 'TITLE' && (
        <TitleScreen
          onStart={handleStartGame}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
        />
      )}

      {/* 6. Level Transition Results Modal */}
      {engine.stage === 'LEVEL_RESULTS' && (
        <LevelTransitionModal
          levelConfig={engine.currentLevelConfig}
          levelNumber={engine.currentLevelNumber}
          balls={engine.balls}
          eliminatedThisRound={engine.currentLevelEliminations}
          countdownSeconds={engine.transitionTimer / 60}
          onSkip={handleSkipTransition}
        />
      )}

      {/* 7. Victory Championship Screen */}
      {engine.stage === 'CHAMPIONSHIP_PODIUM' && (
        <VictoryScreen
          podium={engine.winnersPodium}
          allBalls={engine.balls}
          onRestart={handleRestart}
        />
      )}
    </main>
  );
}

