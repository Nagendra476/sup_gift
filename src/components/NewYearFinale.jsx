import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Map, RotateCcw, Sparkles } from 'lucide-react';
import FireworksCanvas from './FireworksCanvas';
import { gameContent } from '../data/gameContent';
import { soundEngine } from '../utils/soundEngine';

export default function NewYearFinale({ onComplete, onOpenMap, onReplay }) {
  const [phase, setPhase] = useState('fade'); // fade -> countdown -> reveal
  const [count, setCount] = useState(3);
  const { finale } = gameContent;

  useEffect(() => {
    const t = window.setTimeout(() => {
      setPhase('countdown');
      soundEngine.playCountdownTick(false);
    }, 1050);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (phase !== 'countdown') return undefined;
    const t = window.setTimeout(() => {
      if (count > 1) {
        setCount((c) => c - 1);
        soundEngine.playCountdownTick(false);
      } else {
        soundEngine.playCountdownTick(true);
        soundEngine.playSuccess();
        setPhase('reveal');
        onComplete?.();
      }
    }, 1020);
    return () => window.clearTimeout(t);
  }, [phase, count, onComplete]);

  const floatingHearts = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        id: i,
        left: `${6 + ((i * 6.1) % 88)}%`,
        delay: (i % 6) * 0.65,
        duration: 5.2 + (i % 4) * 1.1,
        size: 16 + (i % 3) * 7,
      })),
    []
  );

  return (
    <motion.div
      className="finale-dark-stage"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {phase === 'reveal' && (
        <>
          <FireworksCanvas active />
          <div className="finale-hearts-layer" aria-hidden="true">
            {floatingHearts.map((h) => (
              <motion.span
                key={h.id}
                className="rising-heart"
                style={{ left: h.left }}
                initial={{ y: '105vh', opacity: 0 }}
                animate={{ y: '-12vh', opacity: [0, 0.85, 0.85, 0] }}
                transition={{
                  duration: h.duration,
                  delay: h.delay,
                  repeat: Infinity,
                  ease: 'easeOut',
                }}
              >
                <Heart size={h.size} fill="#ff7cb4" color="#ffd4e5" />
              </motion.span>
            ))}
          </div>
        </>
      )}

      <AnimatePresence mode="wait">
        {phase === 'fade' && (
          <motion.div
            key="fade"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ textAlign: 'center', zIndex: 10 }}
          >
            <p className="finale-whisper">
              A surprise made from every beat of my heart…
            </p>
          </motion.div>
        )}

        {phase === 'countdown' && (
          <motion.div
            key={`cnt-${count}`}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.5 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            style={{ textAlign: 'center', zIndex: 10 }}
          >
            <div className="countdown-number">{count}</div>
          </motion.div>
        )}

        {phase === 'reveal' && (
          <motion.div
            key="reveal"
            className="finale-message-card"
            initial={{ opacity: 0, y: 34, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="chapter-eyebrow" style={{ marginBottom: 14 }}>
              <Sparkles size={13} /> Grand New Year Surprise <Sparkles size={13} />
            </div>

            {/* Best Couple Photo Frame */}
            <motion.div
              className="finale-photo-frame"
              initial={{ scale: 0.86, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.25, duration: 0.8 }}
            >
              <img src={finale.bestCouplePhoto} alt={finale.photoCaption} />
              <div className="finale-photo-label">{finale.photoCaption}</div>
            </motion.div>

            <motion.h1
              className="finale-main-heading"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
            >
              {finale.heading}
            </motion.h1>

            <motion.p
              className="finale-body-message"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65 }}
            >
              {finale.message}
            </motion.p>

            <div className="finale-actions">
              <button
                type="button"
                className="btn-glow btn-hero"
                onClick={() => {
                  soundEngine.playHeart();
                  onReplay();
                }}
              >
                <RotateCcw size={16} />
                {finale.replayButton}
              </button>

              <button
                type="button"
                className="btn-ghost"
                onClick={() => {
                  soundEngine.playClick();
                  onOpenMap();
                }}
              >
                <Map size={15} /> Level Map
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
