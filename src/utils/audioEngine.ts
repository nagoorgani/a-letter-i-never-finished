// Web Audio API Procedural Romantic Ambient Sound Engine
// Generates soft, cinematic piano chords and ambient pads dynamically

class AudioSynthesizer {
  private ctx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private masterGain: GainNode | null = null;
  private timer: number | null = null;
  private currentVolume: number = 0.5;

  // Chord progression: A maj7 -> F#m9 -> D maj7 -> E6 (Soft romantic cadence)
  private chords = [
    [220, 277.18, 329.63, 415.30], // A maj7 (A3, C#4, E4, G#4)
    [185.00, 277.18, 329.63, 440.00], // F#m9 (F#3, C#4, E4, A4)
    [146.83, 220.00, 277.18, 370.00], // D maj7 (D3, A3, C#4, F#4)
    [164.81, 246.94, 329.63, 370.00], // E6 (E3, B3, E4, F#4)
  ];
  private chordIndex = 0;

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.currentVolume, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public play() {
    this.initContext();
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.scheduleChord();
    this.timer = window.setInterval(() => {
      this.scheduleChord();
    }, 4500);
  }

  public pause() {
    this.isPlaying = false;
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  public setVolume(val: number) {
    this.currentVolume = Math.max(0, Math.min(1, val));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.currentVolume, this.ctx.currentTime, 0.1);
    }
  }

  public swellForProposal() {
    if (this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.linearRampToValueAtTime(Math.min(0.85, this.currentVolume * 1.5), now + 3);
    }
  }

  private scheduleChord() {
    if (!this.ctx || !this.masterGain || !this.isPlaying) return;

    const notes = this.chords[this.chordIndex];
    this.chordIndex = (this.chordIndex + 1) % this.chords.length;

    const now = this.ctx.currentTime;

    notes.forEach((freq, idx) => {
      if (!this.ctx || !this.masterGain) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      // Soft sine/triangle blend for piano-like soft timbre
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      // Lowpass filter for warm, dark, velvety acoustic tone
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(600 + idx * 150, now);

      // Envelope: Gentle fade in, long sustained decay
      const attack = 0.4 + idx * 0.1;
      const release = 4.2;

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.12 / (idx + 1), now + attack);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + release);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now + idx * 0.08); // Slight arpeggiation delay
      osc.stop(now + release);
    });
  }
}

export const romanticAudio = new AudioSynthesizer();
