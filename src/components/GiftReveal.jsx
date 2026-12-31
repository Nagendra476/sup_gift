import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

export default function GiftReveal({ hint, secretMessage, onOpen }) {
  const [opened, setOpened] = useState(false);
  const [shaking, setShaking] = useState(false);

  const handleToggle = () => {
    if (shaking) return;
    if (opened) {
      soundEngine.playClick();
      setOpened(false);
      return;
    }
    soundEngine.startAmbient();
    soundEngine.playClick();
    setShaking(true);
    window.setTimeout(() => {
      setShaking(false);
      setOpened(true);
      soundEngine.playGift();
      onOpen?.();
    }, 480);
  };

  return (
    <div className="gift-reveal-block">
      <button
        type="button"
        className="gift-reveal-btn"
        onClick={handleToggle}
        aria-label={opened ? 'Close mystery gift box' : 'Open mystery gift box'}
      >
        <motion.div
          className="gift-3d-wrap"
          animate={
            shaking
              ? { rotate: [-7, 7, -7, 7, 0], scale: [1, 1.08, 1.1, 1] }
              : { y: [0, -7, 0] }
          }
          transition={
            shaking
              ? { duration: 0.46 }
              : { duration: 3, repeat: Infinity, ease: 'easeInOut' }
          }
        >
          <div className="gift-glow-halo" />
          <motion.div
            className="gift-box-lid"
            animate={
              opened
                ? { y: -36, rotate: -18, x: '-62%', opacity: 0.85 }
                : { y: 0, rotate: 0, x: '-50%', opacity: 1 }
            }
            transition={{ type: 'spring', stiffness: 210, damping: 16 }}
          >
            <div className="gift-bow">
              <div className="gift-bow-loop" />
              <div className="gift-bow-loop right" />
            </div>
          </motion.div>

          <AnimatePresence>
            {opened && (
              <motion.div
                className="gift-burst-sparkle"
                initial={{ opacity: 0, y: 12, scale: 0.4 }}
                animate={{ opacity: 1, y: -26, scale: 1.15 }}
                exit={{ opacity: 0 }}
              >
                <Sparkles size={26} color="#ffd9a0" />
              </motion.div>
            )}
          </AnimatePresence>

          <div className="gift-box-body">
            <div className="gift-ribbon-v" />
            <div className="gift-ribbon-h" />
          </div>
        </motion.div>
      </button>

      <AnimatePresence mode="wait">
        {opened ? (
          <motion.p
            key="secret"
            className="gift-secret-note"
            initial={{ opacity: 0, y: 10, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0 }}
          >
            {secretMessage}
          </motion.p>
        ) : (
          <motion.p
            key="hint"
            className="gift-hint-note"
            animate={{ opacity: [0.58, 1, 0.58] }}
            transition={{ duration: 2.2, repeat: Infinity }}
          >
            {hint}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
