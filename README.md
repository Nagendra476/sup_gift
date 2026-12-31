# How Well Do You Know Our Love? ❤️

An interactive romantic puzzle and quiz game built with **React + Vite** as a **New Year 2027** surprise gift.

## Features

- **Level 1 — Welcome Screen:** Animated opening screen with a glowing interactive 3D gift box.
- **Level 2 — Photo Puzzle Challenge:** Playable **3×3 and 4×4** jigsaw puzzles using your real personal couple photos, with drag-and-drop, click-to-swap, face-centered cropping, photo preview, progress bar, confetti celebrations, and romantic captions.
- **Level 3 — Who Loves More? ❤️:** Interactive question with playful, loving reactions.
- **Level 4 — Who Is More Romantic?:** Sweet animated relationship question.
- **Level 5 — Who Is More Supportive?:** Heartfelt question with a special love quote.
- **Level 6 — Who Is More Blocking? 😂:** Playful and funny relationship question.
- **Level 7 — 8 Fun Relationship Questions:** Individual lightning-round questions with unique animations, heart rewards, and progress tracking.
- **Level 8 — The Last Question:** Dark starlit screen with typing animation, custom choices, and an emotional promise reveal.
- **Level 9 — Grand New Year 2027 Surprise:** Unlocks only after completing previous levels — fades to darkness, counts down **3… 2… 1…**, launches golden & pink canvas fireworks with floating hearts, and reveals your framed couple photo and final New Year message.
- **Extras:**
  - Sequential **Level Progression Map** with glowing completion stars
  - **LocalStorage** progress saving & replay option
  - Built-in **Web Audio** music-box loop, chimes, and fireworks SFX (with mute/unmute toggle)
  - Optional custom MP3 music and sound effect support
  - Mobile-first responsive design
  - Accessible Skip options

## Tech Stack

- **React 18** + **Vite 6** (JavaScript)
- **Framer Motion** (animations & transitions)
- **Lucide React** (icons)
- **HTML5 Canvas** (ambient stars, hearts, fireworks, square photo cropping)
- **Web Audio API** (built-in romantic music & sound effects)
- **LocalStorage** (progress persistence)

## Project Structure

```text
├── index.html
├── package.json
├── requirements.txt
├── vite.config.js
└── src/
    ├── assets/
    │   ├── music/          # Optional custom background music MP3
    │   ├── photos/         # Personal couple photos for puzzles & finale
    │   └── sounds/         # Optional custom sound effect MP3s
    ├── components/
    │   ├── AmbientCanvas.jsx
    │   ├── CustomCursor.jsx
    │   ├── FinalQuestion.jsx
    │   ├── FireworksCanvas.jsx
    │   ├── GiftReveal.jsx
    │   ├── NewYearFinale.jsx
    │   ├── PhotoPuzzle.jsx
    │   ├── ProgressMap.jsx
    │   ├── QuestionScreen.jsx
    │   └── WelcomeScreen.jsx
    ├── data/
    │   └── gameContent.js  # Edit this file to customize everything!
    ├── hooks/
    │   └── useGameProgress.js
    ├── styles/
    │   └── index.css
    ├── utils/
    │   └── soundEngine.js
    ├── App.css
    ├── App.jsx
    └── main.jsx
```

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open in browser:**
   - Desktop: `http://localhost:5173`
   - Mobile (same Wi-Fi): run `npx vite --host` and open the Network URL shown in the terminal.

4. **Build for production:**
   ```bash
   npm run build
   ```

5. **Preview production build:**
   ```bash
   npm run preview
   ```

## Personalization

All editable content lives in a single file: **`src/data/gameContent.js`**.

- **Add/Replace Photos:** Place your photos inside `src/assets/photos/`, import them at the top of `src/data/gameContent.js`, and update `puzzles` and `finale.bestCouplePhoto`.
- **Edit Questions & Reactions:** Modify `singleQuestions`, `funQuestions`, and `finalQuestion`.
- **Add Custom Music/SFX:** Place MP3 files inside `src/assets/music/` or `src/assets/sounds/`, import them in `src/data/gameContent.js`, and assign them in the `audio` object.

## Privacy Note

If you push this repository to a **public** GitHub repository, consider uncommenting `# src/assets/photos/*` in `.gitignore` so your personal photos are not uploaded publicly (or keep the repository private).
