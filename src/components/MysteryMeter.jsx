import { motion } from 'framer-motion';
import { Eye, Sparkles } from 'lucide-react';

const NUMBER_WORDS = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven'];

export default function MysteryMeter({ completedCount, totalLevels = 7, currentLevel }) {
  const remaining = Math.max(0, totalLevels - completedCount);
  const percent = Math.round((completedCount / totalLevels) * 100);

  const solvedWord = NUMBER_WORDS[completedCount] || String(completedCount);
  const remainingWord = NUMBER_WORDS[remaining] || String(remaining);

  let statusLine = '';
  let teaseLine = '';

  if (completedCount === 0) {
    statusLine = 'Your adventure awaits. Seven mysteries are sealed beneath the stars.';
    teaseLine = 'Something special is waiting... 👀';
  } else if (completedCount < totalLevels - 1) {
    statusLine = `${solvedWord} ${completedCount === 1 ? 'mystery' : 'mysteries'} solved. ${remainingWord} more ${remaining === 1 ? 'surprise' : 'surprises'} waiting...`;
    teaseLine = 'Something special is waiting... 👀';
  } else if (completedCount === totalLevels - 1) {
    statusLine = 'Six mysteries solved. One final door remains before midnight...';
    teaseLine = 'You are one heartbeat away... 💫';
  } else {
    statusLine = 'All seven mysteries solved. Happy New Year 2027, my love!';
    teaseLine = 'Every secret revealed ❤️';
  }

  return (
    <motion.section
      className="mystery-meter-wrap"
      aria-label="Her adventure progress"
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="mystery-meter-top">
        <div className="mystery-meter-label">
          <Sparkles size={13} />
          Her adventure progress
        </div>
        <div className="mystery-meter-count">
          <span>{completedCount}</span> / {totalLevels}
        </div>
      </div>

      <div className="mystery-track">
        <motion.div
          className="mystery-fill"
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
        />
      </div>

      <div className="mystery-meter-nodes" aria-hidden="true">
        {Array.from({ length: totalLevels }, (_, i) => {
          const levelNum = i + 1;
          const isDone = levelNum <= completedCount;
          const isCurrent = levelNum === currentLevel && !isDone;
          return (
            <div
              key={levelNum}
              className={`mystery-node ${isDone ? 'done' : isCurrent ? 'current' : ''}`}
            />
          );
        })}
      </div>

      <div className="mystery-meter-bottom">
        <span className="mystery-status-text">{statusLine}</span>
        <span className="mystery-tease" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
          <Eye size={13} />
          {teaseLine}
        </span>
      </div>
    </motion.section>
  );
}
