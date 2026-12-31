import { motion, AnimatePresence } from 'framer-motion';
import { Check, Lock, Sparkles, Star, X } from 'lucide-react';
import { gameContent } from '../data/gameContent';
import { soundEngine } from '../utils/soundEngine';

export default function ChapterMap({ open, onClose, progress, onSelectLevel }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="cinema-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="cinema-modal"
            style={{ maxWidth: 820 }}
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => {
                soundEngine.playClick();
                onClose();
              }}
              aria-label="Close chapter map"
            >
              <X size={18} />
            </button>

            <div style={{ textAlign: 'center', marginBottom: 8 }}>
              <div className="chapter-eyebrow">
                <Sparkles size={12} /> Story Map
              </div>
              <h2 className="chapter-title" style={{ fontSize: 'clamp(1.6rem, 3.2vw, 2.2rem)' }}>
                Chapters of Our Quest
              </h2>
              <p className="chapter-subtitle" style={{ fontSize: '1.02rem' }}>
                {progress.completedLevels.length} of 7 mysteries completed. Locked chapters keep their secrets until you reach them.
              </p>
            </div>

            <div className="map-grid">
              {gameContent.levels.map((level) => {
                const isUnlocked = level.id <= progress.unlockedLevel;
                const isCompleted = progress.completedLevels.includes(level.id);
                const isCurrent = level.id === progress.currentLevel;

                return (
                  <button
                    key={level.id}
                    type="button"
                    disabled={!isUnlocked}
                    className={`map-node ${isCurrent ? 'current' : ''} ${!isUnlocked ? 'locked' : ''}`}
                    onClick={() => {
                      if (!isUnlocked) return;
                      soundEngine.playClick();
                      onSelectLevel(level.id);
                      onClose();
                    }}
                  >
                    <div className="map-node-top">
                      <span className="map-act">
                        {level.act} • 0{level.id}
                      </span>
                      {isCompleted ? (
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 4,
                            color: '#ffd9a0',
                          }}
                        >
                          <Star size={14} fill="#ffd9a0" />
                          <Check size={13} />
                        </span>
                      ) : isUnlocked ? (
                        <Sparkles size={14} color="#ff9bc3" />
                      ) : (
                        <Lock size={14} color="rgba(255,255,255,0.45)" />
                      )}
                    </div>

                    <div
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.12rem',
                        color: isUnlocked ? '#fff8f3' : 'rgba(255,255,255,0.55)',
                        marginBottom: 4,
                      }}
                    >
                      {isUnlocked ? level.title : 'Sealed Mystery'}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'rgba(255,240,245,0.62)', lineHeight: 1.4 }}>
                      {isUnlocked ? level.mysteryHint : 'Complete the previous chapter to unlock this scene.'}
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
