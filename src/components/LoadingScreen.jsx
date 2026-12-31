import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { gameContent } from '../data/gameContent';

export default function LoadingScreen() {
  return (
    <motion.div
      className="loading-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.75, ease: 'easeInOut' }}
    >
      <div className="loading-orbit">
        <div className="loading-ring" />
        <div className="loading-ring inner" />
        <motion.div
          animate={{ scale: [1, 1.16, 1] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Heart size={32} fill="#ff5e9c" color="#ffd4e5" />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.6 }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            fontSize: '0.72rem',
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            color: '#f4b898',
            marginBottom: 8,
          }}
        >
          <Sparkles size={13} />
          A Film Made Just For You • {gameContent.yearTitle}
          <Sparkles size={13} />
        </div>
        <h1 className="loading-title">{gameContent.gameTitle}</h1>
        <p className="loading-tagline">Preparing your midnight story…</p>
      </motion.div>
    </motion.div>
  );
}
