import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, ArrowRight } from 'lucide-react';
import { gameContent } from '../data/gameContent';
import { soundEngine } from '../utils/soundEngine';

export default function FinalQuestion({ onComplete }) {
  const { finalQuestion } = gameContent;
  const [typed, setTyped] = useState('');
  const [showQuestion, setShowQuestion] = useState(false);
  const [chosen, setChosen] = useState(null);

  useEffect(() => {
    const full = finalQuestion.typingIntro;
    let i = 0;
    const interval = window.setInterval(() => {
      i += 1;
      setTyped(full.slice(0, i));
      if (i >= full.length) {
        window.clearInterval(interval);
        window.setTimeout(() => setShowQuestion(true), 520);
      }
    }, 68);

    return () => window.clearInterval(interval);
  }, [finalQuestion.typingIntro]);

  const handleChoose = (opt) => {
    setChosen(opt);
    soundEngine.playSuccess();
  };

  return (
    <motion.section
      className="stage-card final-question-card"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.85 }}
    >
      <div className="stage-inner center-head" style={{ marginBottom: 0 }}>
        <div className="chapter-eyebrow final-eyebrow">
          <Sparkles size={12} /> {finalQuestion.eyebrow} <Sparkles size={12} />
        </div>

        <p className="typing-intro">
          {typed}
          {!showQuestion && <span className="typing-caret">|</span>}
        </p>

        <AnimatePresence>
          {showQuestion && !chosen && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.75 }}
            >
              <h2 className="final-question-heading">{finalQuestion.question}</h2>

              <div className="final-options-stack">
                {finalQuestion.options.map((opt, idx) => (
                  <motion.button
                    key={opt.id}
                    type="button"
                    className="final-option-btn"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.18 + idx * 0.14 }}
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleChoose(opt)}
                  >
                    {opt.label}
                  </motion.button>
                ))}
              </div>

              <p className="final-heart-note">{finalQuestion.footerHint}</p>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {chosen && (
            <motion.div
              key="emotional-reveal"
              initial={{ opacity: 0, y: 24, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="final-promise-reveal"
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                style={{ marginBottom: 14, display: 'inline-block' }}
              >
                <Heart size={46} fill="#ff5e9c" color="#ffd4e5" />
              </motion.div>

              <div className="chosen-answer-tag">“{chosen.label}”</div>
              <h3 className="final-reveal-title">{finalQuestion.revealTitle}</h3>
              <p className="final-reveal-message">{finalQuestion.revealMessage}</p>

              <button
                type="button"
                className="btn-glow btn-hero"
                onClick={() => {
                  soundEngine.playUnlock();
                  onComplete();
                }}
              >
                <Sparkles size={17} />
                {finalQuestion.nextButton}
                <ArrowRight size={17} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
