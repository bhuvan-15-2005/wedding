/**
 * Royal Indian Classical Instrumental Engine (Raga Yaman)
 * Provides a serene, royalty-free tanpura drone + plucked santoor/sitar melody
 * via Web Audio API, with seamless support for a custom local MP3 soundtrack.
 */
import { weddingConfig } from '../config/weddingConfig';

// Raga Yaman notes in Hz (Ni, Sa, Re, Ga, Ma#, Pa, Dha, Ni, Sa')
const RAGA_YAMAN_SCALE = [
  246.94, // B3 (Ni)
  261.63, // C4 (Sa)
  293.66, // D4 (Re)
  329.63, // E4 (Ga)
  369.99, // F#4 (Tivra Ma)
  392.0,  // G4 (Pa)
  440.0,  // A4 (Dha)
  493.88, // B4 (Ni)
  523.25, // C5 (Sa')
];

// Melodic phrase indices for soothing, royal Indian wedding ambiance
const PHRASE_PATTERN = [0, 1, 2, 3, 4, 5, 4, 3, 2, 1, 5, 6, 7, 8, 7, 5, 4, 3, 2, 1];

class RoyalAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private droneOscs: OscillatorNode[] = [];
  private melodyTimer: number | null = null;
  private phraseIndex = 0;
  private audioEl: HTMLAudioElement | null = null;
  private usingHtmlAudio = false;
  private playing = false;
  private volume = weddingConfig.music.defaultVolume;

  public async start(): Promise<boolean> {
    if (this.playing) return true;

    // Attempt custom local MP3 first if enabled in weddingConfig.js
    if (weddingConfig.music.useCustomAudioFile && weddingConfig.music.audioFile) {
      try {
        if (!this.audioEl) {
          this.audioEl = new Audio(weddingConfig.music.audioFile);
          this.audioEl.loop = true;
          this.audioEl.volume = this.volume;
        }
        await this.audioEl.play();
        this.usingHtmlAudio = true;
        this.playing = true;
        return true;
      } catch {
        this.usingHtmlAudio = false;
      }
    }

    return this.startSynth();
  }

  private async startSynth(): Promise<boolean> {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return false;

      if (!this.ctx) {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
        this.masterGain.connect(this.ctx.destination);
      }

      if (this.ctx.state === 'suspended') {
        await this.ctx.resume();
      }

      this.startTanpuraDrone();
      this.scheduleNextNote();

      const now = this.ctx.currentTime;
      this.masterGain!.gain.cancelScheduledValues(now);
      this.masterGain!.gain.setValueAtTime(Math.max(0.0001, this.masterGain!.gain.value), now);
      this.masterGain!.gain.linearRampToValueAtTime(this.volume * 0.45, now + 1.4);

      this.playing = true;
      return true;
    } catch {
      return false;
    }
  }

  private startTanpuraDrone() {
    if (!this.ctx || !this.masterGain || this.droneOscs.length > 0) return;

    // Warm low-passed Sa (C3 = 130.81Hz) and Pa (G3 = 196.00Hz) drone
    const freqs = [130.81, 196.0, 261.63];
    const gains = [0.16, 0.09, 0.045];

    freqs.forEach((freq, i) => {
      const osc = this.ctx!.createOscillator();
      const filter = this.ctx!.createBiquadFilter();
      const oscGain = this.ctx!.createGain();

      osc.type = i === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(freq, this.ctx!.currentTime);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(420, this.ctx!.currentTime);
      filter.Q.setValueAtTime(1.2, this.ctx!.currentTime);

      oscGain.gain.setValueAtTime(gains[i], this.ctx!.currentTime);

      osc.connect(filter);
      filter.connect(oscGain);
      oscGain.connect(this.masterGain!);
      osc.start();
      this.droneOscs.push(osc);
    });
  }

  private playPluck(freq: number) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    osc1.type = 'triangle';
    osc2.type = 'sine';
    osc1.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 2, now);

    // Subtle meend (sitar pitch glide) into the note
    osc1.frequency.setValueAtTime(freq * 0.985, now);
    osc1.frequency.exponentialRampToValueAtTime(freq, now + 0.08);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1800, now);
    filter.frequency.exponentialRampToValueAtTime(520, now + 1.8);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.24, now + 0.045);
    env.gain.exponentialRampToValueAtTime(0.0008, now + 2.4);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 2.5);
    osc2.stop(now + 2.5);
  }

  private scheduleNextNote() {
    if (this.melodyTimer !== null) {
      window.clearTimeout(this.melodyTimer);
    }

    const noteIdx = PHRASE_PATTERN[this.phraseIndex % PHRASE_PATTERN.length];
    this.phraseIndex += 1;
    this.playPluck(RAGA_YAMAN_SCALE[noteIdx]);

    // Natural expressive rubato spacing between 1.3s and 2.3s
    const delayMs = this.phraseIndex % 5 === 0 ? 2250 : 1350 + (this.phraseIndex % 3) * 280;
    this.melodyTimer = window.setTimeout(() => {
      if (this.playing && !this.usingHtmlAudio) {
        this.scheduleNextNote();
      }
    }, delayMs);
  }

  public stop() {
    this.playing = false;

    if (this.usingHtmlAudio && this.audioEl) {
      this.audioEl.pause();
      return;
    }

    if (this.melodyTimer !== null) {
      window.clearTimeout(this.melodyTimer);
      this.melodyTimer = null;
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.35);
    }
  }

  public setVolume(nextVolume: number) {
    this.volume = Math.max(0, Math.min(1, nextVolume));
    if (this.audioEl) {
      this.audioEl.volume = this.volume;
    }
    if (this.ctx && this.masterGain && this.playing && !this.usingHtmlAudio) {
      this.masterGain.gain.setTargetAtTime(this.volume * 0.45, this.ctx.currentTime, 0.08);
    }
  }

  public dispose() {
    this.stop();
    this.droneOscs.forEach((osc) => {
      try {
        osc.stop();
      } catch {
        // already stopped
      }
    });
    this.droneOscs = [];
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}

export const royalAudioEngine = new RoyalAudioEngine();
