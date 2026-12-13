// Ambient Harbor & Ocean Sound Engine using Web Audio API (Strictly optional, default OFF)
// Synthesizes soothing ocean waves lapping at the pier, gentle sea breeze, and peaceful coastal ambiance

class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = true;
  private masterGain: GainNode | null = null;

  // Active audio nodes for ocean soundscape
  private waveSource: AudioBufferSourceNode | null = null;
  private waveFilter: BiquadFilterNode | null = null;
  private waveGain: GainNode | null = null;
  private waveLfo: OscillatorNode | null = null;
  private waveLfoGain: GainNode | null = null;

  // Wind / coastal breeze nodes
  private windSource: AudioBufferSourceNode | null = null;
  private windFilter: BiquadFilterNode | null = null;
  private windGain: GainNode | null = null;
  private windLfo: OscillatorNode | null = null;
  private windLfoGain: GainNode | null = null;

  // Harbor undertone (warm resonant swell)
  private subOsc1: OscillatorNode | null = null;
  private subOsc2: OscillatorNode | null = null;
  private subGain: GainNode | null = null;
  private subFilter: BiquadFilterNode | null = null;

  public init() {
    if (this.ctx) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    } catch (e) {
      console.warn('Web Audio API not supported in this browser.', e);
    }
  }

  public toggleMute(): boolean {
    this.init();
    if (!this.ctx) return true;

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    this.isMuted = !this.isMuted;

    if (this.isMuted) {
      this.stop();
    } else {
      this.playOceanSoundscape();
    }

    return this.isMuted;
  }

  public setMuted(muted: boolean) {
    this.init();
    this.isMuted = muted;
    if (this.isMuted) {
      this.stop();
    } else {
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      this.playOceanSoundscape();
    }
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  /**
   * Generates a 6-second loopable stereo buffer of Pink & Brown noise for natural organic ocean sounds
   */
  private createOceanNoiseBuffer(): AudioBuffer | null {
    if (!this.ctx) return null;
    const sampleRate = this.ctx.sampleRate;
    const bufferLength = sampleRate * 6; // 6 seconds loop
    const buffer = this.ctx.createBuffer(2, bufferLength, sampleRate);

    for (let channel = 0; channel < 2; channel++) {
      const data = buffer.getChannelData(channel);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      let brown = 0;

      for (let i = 0; i < bufferLength; i++) {
        const white = Math.random() * 2 - 1;

        // Paul Kellet's refined pink noise filter
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        const pink = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
        b6 = white * 0.115926;

        // Brown noise integration
        brown = (brown + 0.02 * white) / 1.02;

        // Blend: 60% pink + 40% brown for a deep, soothing water roll
        data[i] = (pink * 0.08 + brown * 0.35);
      }
    }

    return buffer;
  }

  /**
   * Starts the calming pier soundscape:
   * 1. Dynamic ocean wave swell modulated by slow LFO (~0.12 Hz = ~8s period)
   * 2. Gentle sea breeze high-band filtered noise with slow modulation (~0.05 Hz)
   * 3. Soft resonant harbor harmonic undertone
   */
  public playOceanSoundscape() {
    if (this.isMuted || !this.ctx) return;
    this.stop();

    try {
      const now = this.ctx.currentTime;

      // Master Gain for smooth fade-in
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.001, now);
      // Gentle ramp up over 2.5 seconds to unobtrusive pleasant level
      this.masterGain.gain.exponentialRampToValueAtTime(0.075, now + 2.5);
      this.masterGain.connect(this.ctx.destination);

      const noiseBuffer = this.createOceanNoiseBuffer();
      if (!noiseBuffer) return;

      // --- 1. OCEAN WAVES LAYER ---
      this.waveSource = this.ctx.createBufferSource();
      this.waveSource.buffer = noiseBuffer;
      this.waveSource.loop = true;

      // Lowpass filter whose cutoff sweeps with wave rhythm
      this.waveFilter = this.ctx.createBiquadFilter();
      this.waveFilter.type = 'lowpass';
      this.waveFilter.frequency.setValueAtTime(320, now);
      this.waveFilter.Q.setValueAtTime(1.2, now);

      this.waveGain = this.ctx.createGain();
      this.waveGain.gain.setValueAtTime(0.45, now);

      // LFO for wave rhythmic swell: ~0.115 Hz (about 8.7 seconds per wave)
      this.waveLfo = this.ctx.createOscillator();
      this.waveLfo.type = 'sine';
      this.waveLfo.frequency.setValueAtTime(0.115, now);

      this.waveLfoGain = this.ctx.createGain();
      this.waveLfoGain.gain.setValueAtTime(220, now); // Sweeps cutoff +/- 220Hz (100Hz to 540Hz)

      this.waveLfo.connect(this.waveLfoGain);
      this.waveLfoGain.connect(this.waveFilter.frequency);

      // Also gently modulate wave amplitude so the crest sounds closer and trough retreats
      const waveAmpLfoGain = this.ctx.createGain();
      waveAmpLfoGain.gain.setValueAtTime(0.28, now);
      this.waveLfo.connect(waveAmpLfoGain);
      waveAmpLfoGain.connect(this.waveGain.gain);

      this.waveSource.connect(this.waveFilter);
      this.waveFilter.connect(this.waveGain);
      this.waveGain.connect(this.masterGain);

      this.waveSource.start(now);
      this.waveLfo.start(now);

      // --- 2. GENTLE SEA BREEZE / COASTAL WIND LAYER ---
      this.windSource = this.ctx.createBufferSource();
      this.windSource.buffer = noiseBuffer;
      this.windSource.loop = true;

      this.windFilter = this.ctx.createBiquadFilter();
      this.windFilter.type = 'bandpass';
      this.windFilter.frequency.setValueAtTime(540, now);
      this.windFilter.Q.setValueAtTime(0.9, now);

      this.windGain = this.ctx.createGain();
      this.windGain.gain.setValueAtTime(0.15, now);

      // Wind LFO: slower drift ~0.045 Hz (~22s period)
      this.windLfo = this.ctx.createOscillator();
      this.windLfo.type = 'sine';
      this.windLfo.frequency.setValueAtTime(0.045, now);

      this.windLfoGain = this.ctx.createGain();
      this.windLfoGain.gain.setValueAtTime(180, now);

      this.windLfo.connect(this.windLfoGain);
      this.windLfoGain.connect(this.windFilter.frequency);

      this.windSource.connect(this.windFilter);
      this.windFilter.connect(this.windGain);
      this.windGain.connect(this.masterGain);

      this.windSource.start(now);
      this.windLfo.start(now);

      // --- 3. HARBOR UNDERTONE (WARM CALMING COASTAL CHORD) ---
      // Very soft, deep fundamental (D3 146.83 Hz & A3 220 Hz) with heavy lowpass to prevent any buzzing
      this.subOsc1 = this.ctx.createOscillator();
      this.subOsc1.type = 'sine';
      this.subOsc1.frequency.setValueAtTime(146.83, now); // D3

      this.subOsc2 = this.ctx.createOscillator();
      this.subOsc2.type = 'sine';
      this.subOsc2.frequency.setValueAtTime(220.0, now); // A3

      this.subFilter = this.ctx.createBiquadFilter();
      this.subFilter.type = 'lowpass';
      this.subFilter.frequency.setValueAtTime(260, now);

      this.subGain = this.ctx.createGain();
      this.subGain.gain.setValueAtTime(0.06, now); // Very quiet warm presence

      this.subOsc1.connect(this.subFilter);
      this.subOsc2.connect(this.subFilter);
      this.subFilter.connect(this.subGain);
      this.subGain.connect(this.masterGain);

      this.subOsc1.start(now);
      this.subOsc2.start(now);
    } catch (e) {
      console.warn('Failed to start ocean ambient audio nodes', e);
    }
  }

  // Alias for backward compatibility
  public play(track?: string) {
    this.playOceanSoundscape();
  }

  public playOptionSelect(index: number = 0) {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    try {
      const now = this.ctx.currentTime;
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      // Harmonic pentatonic tones (marimba-like water droplet feel)
      const pitches = [523.25, 587.33, 659.25, 783.99, 880.00, 1046.50, 1174.66];
      const freq = pitches[index % pitches.length] || 523.25;
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.02, now + 0.08);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(now + 0.22);
    } catch (e) {
      // ignore
    }
  }

  public playNextStepSound() {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    try {
      const now = this.ctx.currentTime;
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(659.25, now); // E5
      osc.frequency.exponentialRampToValueAtTime(880.0, now + 0.14); // A5

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(now + 0.28);
    } catch (e) {
      // ignore
    }
  }

  public playSuccessChime() {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    try {
      const now = this.ctx.currentTime;
      const chimeGain = this.ctx.createGain();
      chimeGain.gain.setValueAtTime(0.05, now);
      chimeGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);

      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, now); // D5
      osc.frequency.exponentialRampToValueAtTime(880.0, now + 0.35); // A5

      osc.connect(chimeGain);
      chimeGain.connect(this.ctx.destination);

      osc.start();
      osc.stop(now + 1.4);
    } catch (e) {
      // ignore audio glitch
    }
  }

  public stop() {
    if (this.masterGain && this.ctx) {
      try {
        const now = this.ctx.currentTime;
        this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 1.0);

        setTimeout(() => {
          try {
            this.waveSource?.stop();
            this.waveSource?.disconnect();
            this.waveLfo?.stop();
            this.waveLfo?.disconnect();
            this.waveFilter?.disconnect();
            this.waveGain?.disconnect();

            this.windSource?.stop();
            this.windSource?.disconnect();
            this.windLfo?.stop();
            this.windLfo?.disconnect();
            this.windFilter?.disconnect();
            this.windGain?.disconnect();

            this.subOsc1?.stop();
            this.subOsc1?.disconnect();
            this.subOsc2?.stop();
            this.subOsc2?.disconnect();
            this.subFilter?.disconnect();
            this.subGain?.disconnect();

            this.masterGain?.disconnect();
          } catch {}

          this.waveSource = null;
          this.waveFilter = null;
          this.waveGain = null;
          this.waveLfo = null;
          this.waveLfoGain = null;

          this.windSource = null;
          this.windFilter = null;
          this.windGain = null;
          this.windLfo = null;
          this.windLfoGain = null;

          this.subOsc1 = null;
          this.subOsc2 = null;
          this.subGain = null;
          this.subFilter = null;
          this.masterGain = null;
        }, 1000);
      } catch (e) {
        // cleanup
      }
    }
  }
}

export const audioEngine = new AmbientAudioEngine();
