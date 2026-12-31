import { motion, AnimatePresence } from 'framer-motion';
import { Check, Lock, Sparkles, Star, X } from 'lucide-react';
import { gameContent } from '../data/gameContent';
import { soundEngine } from '../utils/soundEngine';

export default function ProgressMap({ open, onClose, progress, onSelectLevel }) {
  const total = gameContent.levels.length;
  const doneCount = progress.completedLevels.length;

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
            style={{ maxWidth: 840 }}
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: 'spring', stiffness: 250, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => {
                soundEngine.playClick();
                onClose();
              }}
              aria-label="Close level map"
            >
              <X size={18} />
            </button>

            <div className="center-head" style={{ marginBottom: 16 }}>
              <div className="chapter-eyebrow">
                <Sparkles size={12} /> Our Love Quest Map
              </div>
              <h2 className="chapter-title" style={{ fontSize: 'clamp(1.5rem, 3.2vw, 2.2rem)' }}>
                {doneCount} / {total} Levels Completed
              </h2>
              <p className="chapter-subtitle">
                Complete each level to unlock the next surprise. The Grand Finale stays sealed until the end!
              </p>
            </div>

            <div className="map-grid">
              {gameContent.levels.map((level) => {
                const isUnlocked = level.id <= progress.unlockedLevel;
                const isDone = progress.completedLevels.includes(level.id);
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
                      <span className="map-act">{level.label}</span>
                      {isDone ? (
                        <span className="map-star-badge">
                          <Star size={14} fill="#ffd9a0" color="#ffd9a0" />
                          <Check size={12} />
                        </span>
                      ) : isUnlocked ? (
                        <Sparkles size={14} color="#ff9bc3" />
                      ) : (
                        <Lock size={14} color="rgba(255,255,255,0.42)" />
                      )}
                    </div>
                    <div className="map-node-title">
                      {level.id === 9 && !isUnlocked ? 'Secret Grand Finale' : level.title}
                    </div>
                    <div className="map-node-desc">
                      {isUnlocked ? level.short : 'Unlock previous level first 🔒'}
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
