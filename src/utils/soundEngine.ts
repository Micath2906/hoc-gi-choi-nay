const MUTE_STORAGE_KEY = 'hgcn_audio_muted_v1';

class TactileSoundEngine {
  private ctx: AudioContext | null = null;
  private muted: boolean = false;

  constructor() {
    this.init();
  }

  public init(): void {
    try {
      this.muted = localStorage.getItem(MUTE_STORAGE_KEY) === 'true';
    } catch {
      this.muted = false;
    }
  }

  private getContext(): AudioContext | null {
    if (this.muted) return null;
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public toggleMute(): boolean {
    this.muted = !this.muted;
    try {
      localStorage.setItem(MUTE_STORAGE_KEY, String(this.muted));
    } catch {
      // ignore
    }
    if (this.muted && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (!this.muted) {
      this.playPop();
    }
    return this.muted;
  }

  /**
   * Tactile bubble pop sound (pitch sweep up)
   */
  public playPop(): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(260, now);
    osc.frequency.exponentialRampToValueAtTime(780, now + 0.085);

    gain.gain.setValueAtTime(0.28, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.095);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.1);
  }

  /**
   * Crisp wooden/cardboard tile flip
   */
  public playCardFlip(): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(540, now + 0.055);

    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.065);
  }

  /**
   * Gentle ascending bubble chime on correct match / jar sort
   */
  public playBubbleChime(): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
    notes.forEach((freq, idx) => {
      const now = ctx.currentTime + idx * 0.065;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.25);
    });
  }

  /**
   * Playful cartoon spring bounce + soft thud on mismatch (Safe Failure)
   */
  public playSpringBounce(): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // 1. Soft low thud
    const thudOsc = ctx.createOscillator();
    const thudGain = ctx.createGain();
    thudOsc.type = 'sine';
    thudOsc.frequency.setValueAtTime(150, now);
    thudOsc.frequency.exponentialRampToValueAtTime(68, now + 0.14);
    thudGain.gain.setValueAtTime(0.26, now);
    thudGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    thudOsc.connect(thudGain);
    thudGain.connect(ctx.destination);
    thudOsc.start(now);
    thudOsc.stop(now + 0.16);

    // 2. Cartoon spring "boing" modulation
    const springOsc = ctx.createOscillator();
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    const springGain = ctx.createGain();

    springOsc.type = 'triangle';
    springOsc.frequency.setValueAtTime(240, now + 0.03);
    springOsc.frequency.linearRampToValueAtTime(360, now + 0.16);
    springOsc.frequency.linearRampToValueAtTime(210, now + 0.32);

    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(26, now + 0.03);
    lfoGain.gain.setValueAtTime(45, now + 0.03);

    springGain.gain.setValueAtTime(0.18, now + 0.03);
    springGain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

    lfo.connect(lfoGain);
    lfoGain.connect(springOsc.frequency);
    springOsc.connect(springGain);
    springGain.connect(ctx.destination);

    lfo.start(now + 0.03);
    springOsc.start(now + 0.03);
    lfo.stop(now + 0.35);
    springOsc.stop(now + 0.36);
  }

  /**
   * Mechanical carriage coupler lock click + positive chime
   */
  public playCouplerLock(): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = [440, 587.33, 880]; // A4, D5, A5
    notes.forEach((freq, i) => {
      const t = now + i * 0.055;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.11, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.15);
    });
  }

  /**
   * Dual-tone cartoon steam train whistle ("Toot-Toot!")
   */
  public playTrainWhistle(): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const bursts = [
      { start: 0, dur: 0.22 },
      { start: 0.28, dur: 0.42 }
    ];

    bursts.forEach((b) => {
      const startTime = ctx.currentTime + b.start;
      [587.33, 739.99, 880].forEach((freq) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq * 0.97, startTime);
        osc.frequency.linearRampToValueAtTime(freq, startTime + 0.05);

        gain.gain.setValueAtTime(0.001, startTime);
        gain.gain.linearRampToValueAtTime(0.14, startTime + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + b.dur);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(startTime);
        osc.stop(startTime + b.dur + 0.02);
      });
    });
  }

  /**
   * Speaks English words/phrases or general labels via Web Speech API
   */
  public speak(text: string, lang: 'en-US' | 'vi-VN' = 'en-US'): void {
    if (this.muted) return;
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    try {
      window.speechSynthesis.cancel();
      const cleanText = text.replace(/[^\p{L}\p{N}\s.,?!'-]/gu, ' ').trim();
      if (!cleanText) return;

      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = lang;
      utterance.rate = 0.95;
      utterance.pitch = 1.05;
      window.speechSynthesis.speak(utterance);
    } catch {
      // ignore if speech synthesis is blocked
    }
  }
}

export const soundEngine = new TactileSoundEngine();
