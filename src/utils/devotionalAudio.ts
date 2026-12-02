/**
 * Devotional Web Audio Tanpura & Flute/Santoor Ambient Sound Engine
 * Generates an authentic, gentle meditative Indian Tanpura drone (Sa - Pa - Sa)
 * with soft harmonic overtones and temple bell resonance.
 * 100% self-contained, no external MP3 dependencies, no CORS issues.
 */

class DevotionalAudioEngine {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private gainNode: GainNode | null = null;
  private droneOscillators: OscillatorNode[] = [];
  private lfoNode: OscillatorNode | null = null;
  private volume = 0.22; // gentle, non-intrusive background volume

  private initContext() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioContextClass();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.play();
      return true;
    }
  }

  public play() {
    try {
      this.initContext();
      if (!this.ctx) return;

      if (this.isPlaying) return;

      // Master Gain
      const masterGain = this.ctx.createGain();
      masterGain.gain.setValueAtTime(0, this.ctx.currentTime);
      masterGain.gain.linearRampToValueAtTime(this.volume, this.ctx.currentTime + 1.2);
      masterGain.connect(this.ctx.destination);
      this.gainNode = masterGain;

      // Indian Tanpura tuning: Root C#3 (138.59 Hz), Fifth G#3 (207.65 Hz), Upper Sa C#4 (277.18 Hz)
      // Pa-Sa-Sa-Sa drone frequencies
      const frequencies = [
        { freq: 138.59, type: 'sawtooth' as OscillatorType, gain: 0.12 }, // Sa root
        { freq: 207.65, type: 'sine' as OscillatorType, gain: 0.16 },     // Pa (fifth)
        { freq: 277.18, type: 'sine' as OscillatorType, gain: 0.14 },     // High Sa
        { freq: 415.30, type: 'triangle' as OscillatorType, gain: 0.08 }, // Soft shimmer
        { freq: 554.37, type: 'sine' as OscillatorType, gain: 0.04 }      // Flute harmonic overtone
      ];

      // Subtle warm filter for organic temple feel
      const lowpass = this.ctx.createBiquadFilter();
      lowpass.type = 'lowpass';
      lowpass.frequency.setValueAtTime(650, this.ctx.currentTime);
      lowpass.Q.setValueAtTime(2, this.ctx.currentTime);
      lowpass.connect(masterGain);

      // Low frequency oscillator for natural undulating tanpura pluck breath
      const lfo = this.ctx.createOscillator();
      lfo.frequency.setValueAtTime(0.35, this.ctx.currentTime); // 0.35 Hz slow breathing wave
      const lfoGain = this.ctx.createGain();
      lfoGain.gain.setValueAtTime(0.04, this.ctx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(masterGain.gain);
      lfo.start();
      this.lfoNode = lfo;

      this.droneOscillators = [];

      frequencies.forEach(({ freq, type, gain }) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

        const oscGain = this.ctx.createGain();
        oscGain.gain.setValueAtTime(gain, this.ctx.currentTime);

        osc.connect(oscGain);
        oscGain.connect(lowpass);
        osc.start();
        this.droneOscillators.push(osc);
      });

      this.isPlaying = true;
    } catch {
      this.isPlaying = false;
    }
  }

  public stop() {
    if (!this.isPlaying || !this.ctx) return;

    if (this.gainNode) {
      try {
        this.gainNode.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + 0.8);
      } catch {
        // ignore
      }
    }

    setTimeout(() => {
      this.droneOscillators.forEach(osc => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // ignore
        }
      });
      this.droneOscillators = [];

      if (this.lfoNode) {
        try {
          this.lfoNode.stop();
          this.lfoNode.disconnect();
        } catch {
          // ignore
        }
        this.lfoNode = null;
      }
      this.isPlaying = false;
    }, 850);
  }

  public setVolume(val: number) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.gainNode && this.ctx) {
      this.gainNode.gain.setValueAtTime(this.volume, this.ctx.currentTime);
    }
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }
}

export const devotionalAudio = new DevotionalAudioEngine();
