import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Eye,
  FastForward,
  Heart,
  Image as ImageIcon,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import { gameContent } from '../data/gameContent';
import { soundEngine } from '../utils/soundEngine';

/**
 * Generates a perfectly square, face-centered cropped data URL from any
 * portrait/landscape couple photo so every 3x3 or 4x4 jigsaw tile lines up seamlessly.
 */
function useSquareCroppedImage(src, objectPosition = '50% 25%') {
  const [dataUrl, setDataUrl] = useState(src);

  useEffect(() => {
    let active = true;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (!active) return;
      const size = 900;
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const [pxStr = '50%', pyStr = '25%'] = objectPosition.split(' ');
      const px = parseFloat(pxStr) / 100;
      const py = parseFloat(pyStr) / 100;

      const natW = img.naturalWidth;
      const natH = img.naturalHeight;
      const minSide = Math.min(natW, natH);
      const sx = Math.max(0, Math.min(natW - minSide, (natW - minSide) * px));
      const sy = Math.max(0, Math.min(natH - minSide, (natH - minSide) * py));

      ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
      try {
        setDataUrl(canvas.toDataURL('image/jpeg', 0.92));
      } catch {
        setDataUrl(src);
      }
    };
    img.onerror = () => setDataUrl(src);
    img.src = src;

    return () => {
      active = false;
    };
  }, [src, objectPosition]);

  return dataUrl;
}

function createShuffledOrder(count) {
  const arr = Array.from({ length: count }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  // Ensure at least two pieces are out of place
  if (arr.every((v, idx) => v === idx)) {
    [arr[0], arr[1]] = [arr[1], arr[0]];
  }
  return arr;
}

export default function PhotoPuzzle({ onComplete, solvedIds = [], onPuzzleSolved }) {
  const puzzles = gameContent.puzzles;
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const [gridSize, setGridSize] = useState(3);
  const totalTiles = gridSize * gridSize;

  const currentPuzzle = puzzles[puzzleIdx];
  const squareSrc = useSquareCroppedImage(currentPuzzle.image, currentPuzzle.objectPosition);

  const [tiles, setTiles] = useState(() => createShuffledOrder(totalTiles));
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [dragIdx, setDragIdx] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const [moves, setMoves] = useState(0);
  const [justSolved, setJustSolved] = useState(false);

  // Reset board when changing photo or difficulty
  useEffect(() => {
    setTiles(createShuffledOrder(gridSize * gridSize));
    setSelectedIdx(null);
    setDragIdx(null);
    setShowPreview(false);
    setMoves(0);
    setJustSolved(false);
  }, [puzzleIdx, gridSize]);

  const correctCount = useMemo(
    () => tiles.reduce((acc, pieceId, idx) => (pieceId === idx ? acc + 1 : acc), 0),
    [tiles]
  );
  const isSolved = correctCount === totalTiles;
  const progressPct = Math.round((correctCount / totalTiles) * 100);

  const swapTiles = (a, b) => {
    if (a === b || isSolved) return;
    const next = [...tiles];
    [next[a], next[b]] = [next[b], next[a]];
    setTiles(next);
    setMoves((m) => m + 1);
    setSelectedIdx(null);

    const solvedNow = next.every((val, idx) => val === idx);
    if (solvedNow) {
      soundEngine.playSuccess();
      setJustSolved(true);
      onPuzzleSolved?.(currentPuzzle.id);
    } else {
      soundEngine.playClick();
    }
  };

  const handleTileClick = (idx) => {
    if (isSolved) return;
    if (selectedIdx === null) {
      soundEngine.playClick();
      setSelectedIdx(idx);
      return;
    }
    if (selectedIdx === idx) {
      setSelectedIdx(null);
      return;
    }
    swapTiles(selectedIdx, idx);
  };

  const handleShuffle = () => {
    soundEngine.playClick();
    setTiles(createShuffledOrder(totalTiles));
    setSelectedIdx(null);
    setMoves(0);
    setJustSolved(false);
  };

  const handleNextMemory = () => {
    soundEngine.playHeart();
    if (puzzleIdx + 1 < puzzles.length) {
      setPuzzleIdx((i) => i + 1);
    } else {
      soundEngine.playUnlock();
      onComplete();
    }
  };

  const confettiBurst = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        x: (Math.random() - 0.5) * 320,
        y: -(Math.random() * 140 + 60),
        color: ['#ff5e9c', '#ffd9a0', '#ff9bc3', '#c5a3ff', '#fff'][i % 5],
      })),
    [puzzleIdx, justSolved]
  );

  return (
    <motion.section
      className="stage-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -18 }}
      transition={{ duration: 0.55 }}
    >
      <div className="stage-inner">
        <div className="center-head">
          <div className="chapter-eyebrow">
            <ImageIcon size={12} /> Level 2 • Photo {puzzleIdx + 1} of {puzzles.length}
          </div>
          <h2 className="chapter-title">Our Photo Puzzle Challenge</h2>
          <p className="chapter-subtitle">{currentPuzzle.title}</p>
        </div>

        {/* Memory Selector Pills */}
        <div className="memory-pills">
          {puzzles.map((p, idx) => {
            const active = idx === puzzleIdx;
            const done = solvedIds.includes(p.id);
            return (
              <button
                key={p.id}
                type="button"
                className={`memory-pill ${active ? 'active' : ''} ${done ? 'done' : ''}`}
                onClick={() => {
                  soundEngine.playClick();
                  setPuzzleIdx(idx);
                }}
              >
                {done ? '❤️' : `${idx + 1}`}
              </button>
            );
          })}
        </div>

        {/* Difficulty + Controls */}
        <div className="puzzle-controls">
          <div className="difficulty-toggle" role="group" aria-label="Puzzle difficulty">
            {[3, 4].map((size) => (
              <button
                key={size}
                type="button"
                className={`diff-btn ${gridSize === size ? 'active' : ''}`}
                onClick={() => {
                  soundEngine.playClick();
                  setGridSize(size);
                }}
              >
                {size}×{size}
              </button>
            ))}
          </div>

          <button
            type="button"
            className={`btn-ghost ${showPreview ? 'active-ghost' : ''}`}
            onClick={() => {
              soundEngine.playClick();
              setShowPreview((p) => !p);
            }}
          >
            <Eye size={14} /> {showPreview ? 'Hide Preview' : 'Preview Photo'}
          </button>

          <button type="button" className="btn-ghost" onClick={handleShuffle}>
            <Shuffle size={14} /> Shuffle
          </button>

          <span className="hunt-counter">Moves: {moves}</span>
        </div>

        {/* Progress Bar */}
        <div className="puzzle-progress-box">
          <div className="puzzle-progress-labels">
            <span>Pieces in the right spot</span>
            <span>
              {correctCount} / {totalTiles} ({progressPct}%)
            </span>
          </div>
          <div className="quiz-bar" style={{ marginBottom: 0 }}>
            <motion.div
              className="quiz-bar-fill"
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>
        </div>

        {/* Board + Optional Side Preview */}
        <div className="puzzle-stage-row">
          <div className="puzzle-board-wrap">
            <div
              className={`puzzle-grid ${isSolved ? 'solved' : ''}`}
              style={{
                gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
                gridTemplateRows: `repeat(${gridSize}, 1fr)`,
              }}
            >
              {tiles.map((pieceId, idx) => {
                const row = Math.floor(pieceId / gridSize);
                const col = pieceId % gridSize;
                const step = gridSize === 1 ? 0 : 100 / (gridSize - 1);
                const posX = col * step;
                const posY = row * step;
                const rightSpot = pieceId === idx;

                return (
                  <button
                    key={idx}
                    type="button"
                    draggable={!isSolved}
                    onDragStart={() => setDragIdx(idx)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => {
                      if (dragIdx !== null) swapTiles(dragIdx, idx);
                      setDragIdx(null);
                    }}
                    onClick={() => handleTileClick(idx)}
                    className={`puzzle-tile ${selectedIdx === idx ? 'selected' : ''} ${
                      rightSpot && !isSolved ? 'locked-spot' : ''
                    }`}
                    style={{
                      backgroundImage: `url(${squareSrc})`,
                      backgroundSize: `${gridSize * 100}% ${gridSize * 100}%`,
                      backgroundPosition: `${posX}% ${posY}%`,
                    }}
                    aria-label={`Puzzle piece ${idx + 1}`}
                  >
                    {!isSolved && (
                      <span className="puzzle-tile-num">{pieceId + 1}</span>
                    )}
                  </button>
                );
              })}
            </div>

            <AnimatePresence>
              {showPreview && !isSolved && (
                <motion.div
                  className="puzzle-peek-overlay"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <img src={squareSrc} alt={currentPuzzle.title} />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Celebration confetti burst */}
            <AnimatePresence>
              {isSolved && (
                <div className="puzzle-confetti-layer" aria-hidden="true">
                  {confettiBurst.map((c) => (
                    <motion.span
                      key={c.id}
                      className="confetti-dot"
                      style={{ background: c.color }}
                      initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                      animate={{ x: c.x, y: c.y, opacity: 0, scale: 0.4, rotate: 240 }}
                      transition={{ duration: 1.25, ease: 'easeOut' }}
                    />
                  ))}
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Solved Romantic Caption */}
        <AnimatePresence>
          {isSolved && (
            <motion.div
              className="celebration-caption-card"
              initial={{ opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
            >
              <div className="celebration-heart-row">
                <Heart size={20} fill="#ff5e9c" color="#ffd4e5" />
                <span>Memory Restored!</span>
                <Sparkles size={18} color="#ffd9a0" />
              </div>
              <p className="celebration-quote">“{currentPuzzle.caption}”</p>
              <button type="button" className="btn-glow" onClick={handleNextMemory}>
                {puzzleIdx + 1 < puzzles.length
                  ? 'Next Memory ❤️'
                  : 'Continue to Love Questions'}
                <ArrowRight size={16} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="stage-footer-bar">
          <span className="muted-tip">
            Tap two pieces to swap them, or drag &amp; drop on desktop!
          </span>
          <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
            {!isSolved && puzzleIdx + 1 < puzzles.length && (
              <button
                type="button"
                className="skip-link"
                onClick={() => {
                  soundEngine.playClick();
                  setPuzzleIdx((i) => i + 1);
                }}
              >
                Next photo
              </button>
            )}
            <button
              type="button"
              className="skip-link"
              onClick={() => {
                soundEngine.playClick();
                onComplete();
              }}
            >
              <FastForward size={13} /> Continue to Level 3
            </button>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
