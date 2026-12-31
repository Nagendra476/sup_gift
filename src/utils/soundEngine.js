/**
 * Lightweight Web Audio Synthesizer + Optional Custom MP3 Player
 * Provides delicate romantic music-box chimes, heart bursts, door reveals,
 * gift pops, countdown ticks, fireworks, and a gentle ambient pad.
 * Zero external files required!
 */
import { gameContent } from '../data/gameContent';

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.ambientInterval = null;
    this.bgAudio = null;
    this.ambientStarted = false;
    this.noteIndex = 0;
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setMuted(value) {
    this.muted = Boolean(value);
    if (this.bgAudio) {
      this.bgAudio.muted = this.muted;
      if (!this.muted && this.bgAudio.paused && this.ambientStarted) {
        this.bgAudio.play().catch(() => {});
      }
    }
    if (this.muted) {
      this.stopMusicBoxLoop();
    } else if (this.ambientStarted && !gameContent.audio.backgroundMusic) {
      this.startMusicBoxLoop();
    }
  }

  toggleMute() {
    this.setMuted(!this.muted);
    return this.muted;
  }

  tryCustomAudio(path, volume = 0.5) {
    if (!path || this.muted) return false;
    try {
      const audio = new Audio(path);
      audio.volume = volume;
      audio.play().catch(() => {});
      return true;
    } catch {
      return false;
    }
  }

  playTone(freq, duration = 0.4, type = 'sine', volume = 0.08, delay = 0) {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  playClick() {
    if (this.tryCustomAudio(gameContent.audio.clickSfx, 0.35)) return;
    this.playTone(660, 0.14, 'sine', 0.05, 0);
    this.playTone(990, 0.18, 'triangle', 0.03, 0.02);
  }

  playHeart() {
    if (this.tryCustomAudio(gameContent.audio.heartSfx, 0.45)) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => this.playTone(n, 0.42, 'sine', 0.06, i * 0.065));
  }

  playSoftOops() {
    this.playTone(392, 0.18, 'sine', 0.045, 0);
    this.playTone(349.23, 0.28, 'sine', 0.04, 0.09);
  }

  playSuccess() {
    if (this.tryCustomAudio(gameContent.audio.successSfx, 0.5)) return;
    const chord = [523.25, 659.25, 783.99, 987.77, 1046.5];
    chord.forEach((n, i) => this.playTone(n, 0.65, 'triangle', 0.055, i * 0.075));
  }

  playUnlock() {
    if (this.tryCustomAudio(gameContent.audio.unlockSfx, 0.5)) return;
    this.playTone(440, 0.3, 'sine', 0.055, 0);
    this.playTone(554.37, 0.35, 'sine', 0.06, 0.09);
    this.playTone(659.25, 0.45, 'sine', 0.065, 0.18);
    this.playTone(880, 0.8, 'triangle', 0.055, 0.28);
  }

  playDoor() {
    if (this.tryCustomAudio(gameContent.audio.doorSfx, 0.45)) return;
    this.playTone(261.63, 0.55, 'sine', 0.06, 0);
    this.playTone(392.0, 0.65, 'triangle', 0.05, 0.12);
    this.playTone(523.25, 0.75, 'sine', 0.05, 0.24);
  }

  playGift() {
    if (this.tryCustomAudio(gameContent.audio.giftSfx, 0.55)) return;
    const sparkle = [587.33, 739.99, 880, 1174.66, 1318.51];
    sparkle.forEach((n, i) => this.playTone(n, 0.55, 'triangle', 0.05, i * 0.055));
  }

  playCountdownTick(isFinal = false) {
    if (isFinal) {
      this.playTone(523.25, 0.8, 'triangle', 0.08, 0);
      this.playTone(783.99, 0.9, 'sine', 0.08, 0.05);
      this.playTone(1046.5, 1.1, 'sine', 0.09, 0.1);
    } else {
      this.playTone(392, 0.32, 'sine', 0.075, 0);
      this.playTone(196, 0.35, 'triangle', 0.04, 0);
    }
  }

  playFireworkBurst() {
    if (this.muted) return;
    if (this.tryCustomAudio(gameContent.audio.fireworkSfx, 0.35)) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    // Soft shimmering noise burst
    const bufferSize = ctx.sampleRate * 0.38;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 2.2);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1400 + Math.random() * 900, ctx.currentTime);
    filter.Q.setValueAtTime(1.1, ctx.currentTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.38);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start();

    // Twinkle tail chime
    const chimes = [1046.5, 1174.66, 1318.51, 1567.98];
    const pick = chimes[Math.floor(Math.random() * chimes.length)];
    this.playTone(pick, 0.45, 'sine', 0.025, 0.06);
  }

  startAmbient() {
    if (this.ambientStarted) return;
    this.ambientStarted = true;
    if (gameContent.audio.backgroundMusic) {
      try {
        this.bgAudio = new Audio(gameContent.audio.backgroundMusic);
        this.bgAudio.loop = true;
        this.bgAudio.volume = 0.28;
        this.bgAudio.muted = this.muted;
        if (!this.muted) {
          this.bgAudio.play().catch(() => {});
        }
        return;
      } catch {
        // Fallback to built-in music box
      }
    }
    if (!this.muted) {
      this.startMusicBoxLoop();
    }
  }

  startMusicBoxLoop() {
    if (this.ambientInterval) return;
    // Gentle romantic music-box arpeggio in Cmaj7 / Am9 / Fmaj7 / G6
    const melody = [
      523.25, 659.25, 783.99, 987.77,
      440.0, 523.25, 659.25, 783.99,
      349.23, 440.0, 523.25, 659.25,
      392.0, 493.88, 587.33, 783.99,
    ];
    this.ambientInterval = window.setInterval(() => {
      if (this.muted) return;
      const note = melody[this.noteIndex % melody.length];
      this.playTone(note, 1.4, 'sine', 0.018, 0);
      if (this.noteIndex % 4 === 0) {
        this.playTone(note / 2, 2.2, 'triangle', 0.012, 0.05);
      }
      this.noteIndex += 1;
    }, 950);
  }

  stopMusicBoxLoop() {
    if (this.ambientInterval) {
      window.clearInterval(this.ambientInterval);
      this.ambientInterval = null;
    }
  }
}

export const soundEngine = new SoundEngine();
