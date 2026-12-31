import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import GiftReveal from './GiftReveal';
import { gameContent } from '../data/gameContent';
import { soundEngine } from '../utils/soundEngine';

export default function WelcomeScreen({ onStart }) {
  const { welcome } = gameContent;

  return (
    <motion.section
      className="stage-card welcome-card"
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -24, scale: 1.03 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="stage-inner center-head" style={{ marginBottom: 0 }}>
        <motion.div
          className="chapter-eyebrow"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12 }}
        >
          <Sparkles size={13} />
          {welcome.eyebrow}
          <Sparkles size={13} />
        </motion.div>

        <motion.h1
          className="welcome-heading"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.22, duration: 0.6 }}
        >
          {welcome.heading}
        </motion.h1>

        <motion.p
          className="welcome-message"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.32, duration: 0.6 }}
        >
          {welcome.message}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.42, duration: 0.55 }}
          style={{ margin: '10px 0 22px' }}
        >
          <GiftReveal hint={welcome.giftHint} secretMessage={welcome.giftSecret} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
        >
          <button
            type="button"
            className="btn-glow btn-hero"
            onClick={() => {
              soundEngine.startAmbient();
              soundEngine.playUnlock();
              onStart();
            }}
          >
            <Heart size={18} fill="#fff" />
            {welcome.buttonText}
          </button>
        </motion.div>
      </div>
    </motion.section>
  );
}
