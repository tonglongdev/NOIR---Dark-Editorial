import { TrackItem } from '../data/noirData';

class NoirSynthEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private subOsc: OscillatorNode | null = null;
  private harmOsc: OscillatorNode | null = null;
  private lfo: OscillatorNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private noiseNode: AudioBufferSourceNode | null = null;
  private pulseInterval: number | null = null;
  private muted = false;
  private running = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public start(track: TrackItem): void {
    this.stop();
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.exponentialRampToValueAtTime(this.muted ? 0.0001 : 0.16, now + 0.65);
    masterGain.connect(ctx.destination);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(track.filterCutoff, now);
    filter.Q.setValueAtTime(4.2, now);
    filter.connect(masterGain);

    // Sub-bass drone
    const subOsc = ctx.createOscillator();
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(track.baseFreq, now);
    const subGain = ctx.createGain();
    subGain.gain.setValueAtTime(0.75, now);
    subOsc.connect(subGain);
    subGain.connect(filter);

    // Harmonic bowed metal texture
    const harmOsc = ctx.createOscillator();
    harmOsc.type = 'sawtooth';
    harmOsc.frequency.setValueAtTime(track.harmonicFreq, now);
    harmOsc.detune.setValueAtTime(-7, now);
    const harmGain = ctx.createGain();
    harmGain.gain.setValueAtTime(0.18, now);
    harmOsc.connect(harmGain);
    harmGain.connect(filter);

    // Slow LFO modulating cutoff frequency for nocturnal breathing
    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(track.pulseRate, now);
    const lfoGain = ctx.createGain();
    lfoGain.gain.setValueAtTime(track.filterCutoff * 0.45, now);
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);

    // Quarter-inch tape hiss texture
    const bufferSize = ctx.sampleRate * 2;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = (Math.random() * 2 - 1) * 0.12;
    }
    const noiseNode = ctx.createBufferSource();
    noiseNode.buffer = noiseBuffer;
    noiseNode.loop = true;
    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.setValueAtTime(1400, now);
    noiseFilter.Q.setValueAtTime(0.9, now);
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.08, now);
    noiseNode.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(masterGain);

    subOsc.start(now);
    harmOsc.start(now);
    lfo.start(now);
    noiseNode.start(now);

    // Subtle industrial pulse synchronized to track BPM
    const beatMs = Math.max(420, Math.round((60 / track.bpm) * 1000 * 2));
    const triggerPulse = () => {
      if (!this.ctx || !this.masterGain || this.muted) return;
      const t = this.ctx.currentTime;
      const kickOsc = this.ctx.createOscillator();
      const kickGain = this.ctx.createGain();
      kickOsc.type = 'triangle';
      kickOsc.frequency.setValueAtTime(track.baseFreq * 2.2, t);
      kickOsc.frequency.exponentialRampToValueAtTime(track.baseFreq * 0.85, t + 0.19);
      kickGain.gain.setValueAtTime(0.32, t);
      kickGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.36);
      kickOsc.connect(kickGain);
      kickGain.connect(this.masterGain);
      kickOsc.start(t);
      kickOsc.stop(t + 0.38);
    };

    triggerPulse();
    this.pulseInterval = window.setInterval(triggerPulse, beatMs);

    this.masterGain = masterGain;
    this.filter = filter;
    this.subOsc = subOsc;
    this.harmOsc = harmOsc;
    this.lfo = lfo;
    this.noiseNode = noiseNode;
    this.running = true;
  }

  public setMuted(mute: boolean): void {
    this.muted = mute;
    if (this.ctx && this.masterGain && this.running) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(mute ? 0.0001 : 0.16, now, 0.06);
    }
  }

  public stop(): void {
    if (this.pulseInterval !== null) {
      window.clearInterval(this.pulseInterval);
      this.pulseInterval = null;
    }

    const master = this.masterGain;
    const sub = this.subOsc;
    const harm = this.harmOsc;
    const lfo = this.lfo;
    const noise = this.noiseNode;
    const ctx = this.ctx;

    this.masterGain = null;
    this.filter = null;
    this.subOsc = null;
    this.harmOsc = null;
    this.lfo = null;
    this.noiseNode = null;
    this.running = false;

    if (ctx && master) {
      const now = ctx.currentTime;
      try {
        master.gain.cancelScheduledValues(now);
        master.gain.setTargetAtTime(0.0001, now, 0.08);
      } catch {
        // Ignore cleanup errors
      }
      window.setTimeout(() => {
        try {
          sub?.stop();
          harm?.stop();
          lfo?.stop();
          noise?.stop();
          master.disconnect();
        } catch {
          // Nodes may already be stopped
        }
      }, 280);
    }
  }
}

export const noirSynth = new NoirSynthEngine();
