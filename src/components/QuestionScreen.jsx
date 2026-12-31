import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, FastForward, Heart, Sparkles } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

const CARD_VARIANTS = {
  pulse: {
    initial: { opacity: 0, scale: 0.9 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 1.04 },
  },
  float: {
    initial: { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -24 },
  },
  glow: {
    initial: { opacity: 0, filter: 'blur(6px)', scale: 0.96 },
    animate: { opacity: 1, filter: 'blur(0px)', scale: 1 },
    exit: { opacity: 0, filter: 'blur(6px)' },
  },
  bounce: {
    initial: { opacity: 0, rotate: -2, y: 26, scale: 0.92 },
    animate: { opacity: 1, rotate: 0, y: 0, scale: 1 },
    exit: { opacity: 0, rotate: 2, y: -18 },
  },
};

export default function QuestionScreen({
  eyebrow,
  prompt,
  subtitle,
  sweetNote,
  options,
  animationStyle = 'float',
  stepLabel,
  progressPct = null,
  nextButtonText = 'Next Level',
  onAnswered,
  onNext,
  onSkip,
}) {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    setSelected(null);
  }, [prompt]);

  const variant = CARD_VARIANTS[animationStyle] || CARD_VARIANTS.float;

  const handleChoose = (opt) => {
    if (!selected) {
      onAnswered?.(opt);
    }
    setSelected(opt);
    soundEngine.playHeart();
  };

  return (
    <motion.section
      key={prompt}
      className="stage-card question-stage"
      initial={variant.initial}
      animate={variant.animate}
      exit={variant.exit}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="stage-inner">
        <div className="center-head" style={{ marginBottom: 22 }}>
          <div className="chapter-eyebrow">
            <Heart size={12} fill="#ff5e9c" color="#ff9bc3" /> {eyebrow}
          </div>
          <h2 className="chapter-title question-title">{prompt}</h2>
          {subtitle && <p className="chapter-subtitle">{subtitle}</p>}
        </div>

        {progressPct !== null && (
          <div className="puzzle-progress-box" style={{ maxWidth: 560, marginBottom: 22 }}>
            <div className="puzzle-progress-labels">
              <span>{stepLabel}</span>
              <span>{Math.round(progressPct)}%</span>
            </div>
            <div className="quiz-bar" style={{ marginBottom: 0 }}>
              <motion.div
                className="quiz-bar-fill"
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.45 }}
              />
            </div>
          </div>
        )}

        <div className="trio-options">
          {options.map((opt, idx) => {
            const isPicked = selected?.id === opt.id;
            return (
              <motion.button
                key={opt.id}
                type="button"
                className={`trio-option-card ${isPicked ? 'picked' : ''}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 + idx * 0.07 }}
                whileHover={{ y: -4, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleChoose(opt)}
              >
                <span className="trio-option-text">{opt.label}</span>
                {isPicked && (
                  <motion.span
                    className="trio-picked-heart"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                  >
                    <Heart size={18} fill="#ff5e9c" color="#fff" />
                  </motion.span>
                )}
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {selected && (
            <motion.div
              key={selected.id}
              className="reaction-banner"
              initial={{ opacity: 0, y: 18, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ type: 'spring', stiffness: 250, damping: 20 }}
            >
              <motion.div
                className="reaction-emoji"
                animate={{ scale: [1, 1.28, 1], rotate: [0, -8, 8, 0] }}
                transition={{ duration: 0.65 }}
              >
                {selected.emoji || '💖'}
              </motion.div>

              <p className="reaction-reply">{selected.reply}</p>

              <div className="heart-reward-pill">
                <Sparkles size={13} color="#ffd9a0" />
                +1 Heart Earned
                <Heart size={13} fill="#ff5e9c" color="#ff9bc3" />
              </div>

              {sweetNote && <p className="sweet-extra-note">“{sweetNote}”</p>}

              <button
                type="button"
                className="btn-glow"
                onClick={() => {
                  soundEngine.playUnlock();
                  onNext();
                }}
              >
                {nextButtonText}
                <ArrowRight size={16} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="stage-footer-bar">
          <span className="muted-tip">
            {selected ? 'Tap below whenever you are ready for the next surprise!' : 'Every answer unlocks a heart reward 💖'}
          </span>
          {onSkip && (
            <button
              type="button"
              className="skip-link"
              onClick={() => {
                soundEngine.playClick();
                onSkip();
              }}
            >
              <FastForward size={13} /> Skip
            </button>
          )}
        </div>
      </div>
    </motion.section>
  );
}
