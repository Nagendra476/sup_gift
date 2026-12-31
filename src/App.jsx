import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Map, RotateCcw, Sparkles, Volume2, VolumeX } from 'lucide-react';
import AmbientCanvas from './components/AmbientCanvas';
import CustomCursor from './components/CustomCursor';
import FinalQuestion from './components/FinalQuestion';
import NewYearFinale from './components/NewYearFinale';
import PhotoPuzzle from './components/PhotoPuzzle';
import ProgressMap from './components/ProgressMap';
import QuestionScreen from './components/QuestionScreen';
import WelcomeScreen from './components/WelcomeScreen';
import { gameContent } from './data/gameContent';
import { useGameProgress } from './hooks/useGameProgress';
import { soundEngine } from './utils/soundEngine';

export default function App() {
  const {
    progress,
    completeLevel,
    goToLevel,
    recordPuzzleSolved,
    addHeart,
    setMuted,
    resetAdventure,
  } = useGameProgress();

  const [mapOpen, setMapOpen] = useState(false);
  const [confirmReplay, setConfirmReplay] = useState(false);
  const [funIdx, setFunIdx] = useState(0);

  useEffect(() => {
    soundEngine.setMuted(progress.muted);
  }, [progress.muted]);

  // Reset Level 7 sub-index when entering Level 7
  useEffect(() => {
    if (progress.currentLevel === 7) setFunIdx(0);
  }, [progress.currentLevel]);

  const advance = useCallback(
    (levelId) => {
      completeLevel(levelId);
      if (levelId < 9) {
        goToLevel(levelId + 1);
      }
    },
    [completeLevel, goToLevel]
  );

  const handleToggleMute = () => {
    const nextMuted = !progress.muted;
    setMuted(nextMuted);
    soundEngine.setMuted(nextMuted);
    if (!nextMuted) {
      soundEngine.startAmbient();
      soundEngine.playClick();
    }
  };

  const handleReplayConfirmed = () => {
    soundEngine.playClick();
    resetAdventure();
    setFunIdx(0);
    setConfirmReplay(false);
    setMapOpen(false);
  };

  const level = progress.currentLevel;
  const isFinale = level === 9;
  const singleQ = gameContent.singleQuestions[level];
  const funList = gameContent.funQuestions;
  const currentFunQ = funList[funIdx];
  const completedCount = progress.completedLevels.length;
  const overallPct = Math.round((completedCount / 9) * 100);

  return (
    <>
      <AmbientCanvas intensity={level >= 8 ? 'high' : 'normal'} />
      <div className="film-vignette" aria-hidden="true" />
      <div className="film-grain" aria-hidden="true" />
      <CustomCursor />

      <div className="app-shell">
        {!isFinale && (
          <header className="app-header">
            <button
              type="button"
              className="brand-mark"
              onClick={() => {
                soundEngine.playClick();
                setMapOpen(true);
              }}
            >
              <div className="brand-heart">
                <Heart size={16} fill="#ff5e9c" color="#ff9bc3" />
              </div>
              <div>
                <div className="brand-title">Our Love Quiz</div>
                <div className="brand-subtitle">New Year 2027</div>
              </div>
            </button>

            <div className="header-actions">
              <div className="hearts-badge" title="Hearts collected">
                <Heart size={14} fill="#ff5e9c" color="#ff9bc3" />
                <span>{progress.heartsEarned}</span>
              </div>

              <button
                type="button"
                className="icon-pill"
                onClick={() => {
                  soundEngine.playClick();
                  setMapOpen(true);
                }}
              >
                <Map size={15} />
                <span className="hide-mobile">Levels</span>
              </button>

              <button
                type="button"
                className="icon-pill icon-only"
                onClick={handleToggleMute}
                aria-label={progress.muted ? 'Unmute music' : 'Mute music'}
              >
                {progress.muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
              </button>

              <button
                type="button"
                className="icon-pill icon-only"
                onClick={() => {
                  soundEngine.playClick();
                  setConfirmReplay(true);
                }}
                aria-label="Restart game"
              >
                <RotateCcw size={15} />
              </button>
            </div>
          </header>
        )}

        <main className="main-stage">
          {/* Compact Level Progress Strip */}
          {!isFinale && (
            <div className="top-progress-strip">
              <div className="top-progress-meta">
                <span className="top-progress-label">
                  <Sparkles size={12} /> Level {level} of 9 • {gameContent.levels[level - 1]?.title}
                </span>
                <span className="top-progress-pct">{completedCount}/9 Completed</span>
              </div>
              <div className="mystery-track">
                <motion.div
                  className="mystery-fill"
                  animate={{ width: `${Math.max(overallPct, 4)}%` }}
                  transition={{ duration: 0.6 }}
                />
              </div>
            </div>
          )}

          <AnimatePresence mode="wait">
            {level === 1 && (
              <WelcomeScreen key="lvl-1" onStart={() => advance(1)} />
            )}

            {level === 2 && (
              <PhotoPuzzle
                key="lvl-2"
                solvedIds={progress.solvedPuzzles}
                onPuzzleSolved={recordPuzzleSolved}
                onComplete={() => advance(2)}
              />
            )}

            {singleQ && (
              <QuestionScreen
                key={`lvl-${level}`}
                eyebrow={singleQ.eyebrow}
                prompt={singleQ.prompt}
                subtitle={singleQ.subtitle}
                sweetNote={singleQ.sweetNote}
                options={singleQ.options}
                animationStyle={singleQ.animationStyle}
                nextButtonText={`Unlock Level ${level + 1}`}
                onAnswered={addHeart}
                onNext={() => advance(level)}
                onSkip={() => advance(level)}
              />
            )}

            {level === 7 && currentFunQ && (
              <QuestionScreen
                key={`lvl-7-${currentFunQ.id}`}
                eyebrow={`Level 7 • Fun Question ${funIdx + 1} of ${funList.length}`}
                prompt={currentFunQ.prompt}
                options={currentFunQ.options}
                animationStyle={currentFunQ.animationStyle}
                stepLabel={`Lightning Round ${funIdx + 1} / ${funList.length}`}
                progressPct={((funIdx + 1) / funList.length) * 100}
                nextButtonText={
                  funIdx + 1 < funList.length
                    ? 'Next Fun Question'
                    : 'Reveal The Last Question ❤️'
                }
                onAnswered={addHeart}
                onNext={() => {
                  if (funIdx + 1 < funList.length) {
                    setFunIdx((i) => i + 1);
                  } else {
                    advance(7);
                  }
                }}
                onSkip={() => {
                  if (funIdx + 1 < funList.length) {
                    setFunIdx((i) => i + 1);
                  } else {
                    advance(7);
                  }
                }}
              />
            )}

            {level === 8 && (
              <FinalQuestion key="lvl-8" onComplete={() => advance(8)} />
            )}

            {level === 9 && (
              <NewYearFinale
                key="lvl-9"
                onComplete={() => completeLevel(9)}
                onOpenMap={() => setMapOpen(true)}
                onReplay={() => setConfirmReplay(true)}
              />
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* Sequential Level Progression Map */}
      <ProgressMap
        open={mapOpen}
        onClose={() => setMapOpen(false)}
        progress={progress}
        onSelectLevel={(id) => goToLevel(id)}
      />

      {/* Restart Confirmation Modal */}
      <AnimatePresence>
        {confirmReplay && (
          <motion.div
            className="cinema-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setConfirmReplay(false)}
          >
            <motion.div
              className="cinema-modal"
              style={{ maxWidth: 430, textAlign: 'center' }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              onClick={(e) => e.stopPropagation()}
            >
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.5rem',
                  marginBottom: 10,
                }}
              >
                Play Our Love Story Again?
              </h3>
              <p
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.1rem',
                  color: 'var(--text-soft)',
                  marginBottom: 22,
                }}
              >
                This will reset your level progress so you can replay every puzzle and question from Level 1!
              </p>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => setConfirmReplay(false)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn-glow"
                  onClick={handleReplayConfirmed}
                >
                  <RotateCcw size={15} /> Restart Level 1
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
