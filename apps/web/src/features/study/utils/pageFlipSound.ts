const SOUND_PREF_KEY = 'tradedia:study:sound';

let sharedAudioCtx: AudioContext | null = null;
let cachedNoiseBuffer: AudioBuffer | null = null;

export function readSoundPreference(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const raw = window.localStorage.getItem(SOUND_PREF_KEY);
    return raw === null ? true : raw === '1';
  } catch {
    return true;
  }
}

export function saveSoundPreference(enabled: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SOUND_PREF_KEY, enabled ? '1' : '0');
  } catch {
    // Ignore storage errors
  }
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new Ctor();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function getPinkNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (cachedNoiseBuffer && cachedNoiseBuffer.sampleRate === ctx.sampleRate) {
    return cachedNoiseBuffer;
  }
  const durationSec = 0.55;
  const length = Math.floor(ctx.sampleRate * durationSec);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  // Voss-McCartney style pink-weighted noise for warm paper texture instead of harsh hiss
  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.997 * b0 + white * 0.029;
    b1 = 0.985 * b1 + white * 0.032;
    b2 = 0.95 * b2 + white * 0.048;
    data[i] = (b0 + b1 + b2 + white * 0.18) * 1.4;
  }
  cachedNoiseBuffer = buffer;
  return buffer;
}

/**
 * Synthesizes a subtle, organic paper page-turn sound using Web Audio API.
 * Zero network audio files, zero bundle bloat, and natural micro-variation on every flip.
 */
export function playPageFlipSound(direction: 'next' | 'prev' = 'next'): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const noiseBuffer = getPinkNoiseBuffer(ctx);
    const pitchJitter = 0.94 + Math.random() * 0.12;
    const dirShift = direction === 'next' ? 1.0 : 0.93;

    // 1. Paper lift & sweep across spine (crisp rustle)
    const sweepSrc = ctx.createBufferSource();
    sweepSrc.buffer = noiseBuffer;

    const sweepBand = ctx.createBiquadFilter();
    sweepBand.type = 'bandpass';
    sweepBand.Q.setValueAtTime(1.4, now);
    sweepBand.frequency.setValueAtTime(1250 * pitchJitter * dirShift, now);
    sweepBand.frequency.exponentialRampToValueAtTime(2550 * pitchJitter, now + 0.11);
    sweepBand.frequency.exponentialRampToValueAtTime(880 * pitchJitter, now + 0.32);

    const sweepHighpass = ctx.createBiquadFilter();
    sweepHighpass.type = 'highpass';
    sweepHighpass.frequency.setValueAtTime(420, now);

    const sweepGain = ctx.createGain();
    sweepGain.gain.setValueAtTime(0.0001, now);
    sweepGain.gain.linearRampToValueAtTime(0.16, now + 0.045);
    sweepGain.gain.exponentialRampToValueAtTime(0.085, now + 0.16);
    sweepGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);

    sweepSrc.connect(sweepBand);
    sweepBand.connect(sweepHighpass);
    sweepHighpass.connect(sweepGain);
    sweepGain.connect(ctx.destination);

    sweepSrc.start(now);
    sweepSrc.stop(now + 0.36);

    // 2. Soft page landing puff on the opposing page stack
    const settleStart = now + 0.17;
    const settleSrc = ctx.createBufferSource();
    settleSrc.buffer = noiseBuffer;

    const settleFilter = ctx.createBiquadFilter();
    settleFilter.type = 'lowpass';
    settleFilter.frequency.setValueAtTime(620 * pitchJitter, settleStart);
    settleFilter.frequency.exponentialRampToValueAtTime(220, settleStart + 0.18);

    const settleGain = ctx.createGain();
    settleGain.gain.setValueAtTime(0.0001, settleStart);
    settleGain.gain.linearRampToValueAtTime(0.08, settleStart + 0.04);
    settleGain.gain.exponentialRampToValueAtTime(0.0001, settleStart + 0.21);

    settleSrc.connect(settleFilter);
    settleFilter.connect(settleGain);
    settleGain.connect(ctx.destination);

    settleSrc.start(settleStart);
    settleSrc.stop(settleStart + 0.23);
  } catch {
    // Gracefully ignore audio errors in restricted environments
  }
}
