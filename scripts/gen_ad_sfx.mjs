// Procedural 16-bit mono WAV SFX generator (zero external assets, zero leading silence).
// Outputs into remotion/public/sfx/ (kept strictly separate from remotion/public/audio/ VO QC).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DEFAULT_OUT = resolve(__dirname, "..", "remotion", "public", "sfx");

const argIdx = process.argv.indexOf("--sfx-dir");
const OUT_DIR = argIdx !== -1 && process.argv[argIdx + 1] ? resolve(process.argv[argIdx + 1]) : DEFAULT_OUT;
mkdirSync(OUT_DIR, { recursive: true });

const SR = 44100;
const secs = (s) => Math.round(s * SR);

function encodeWav(samples) {
  const n = samples.length;
  const buf = Buffer.alloc(44 + n * 2);
  buf.write("RIFF", 0);
  buf.writeUInt32LE(36 + n * 2, 4);
  buf.write("WAVE", 8);
  buf.write("fmt ", 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 2, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write("data", 36);
  buf.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) {
    const v = Math.max(-1, Math.min(1, samples[i]));
    buf.writeInt16LE(Math.round(v * 32767), 44 + i * 2);
  }
  return buf;
}

// Deterministic PRNG so SFX outputs are reproducible across CI builds
let seed = 20261205;
const nextRand = () => {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return (seed / 4294967296) * 2 - 1;
};

// 1. whoosh.wav — soft bandpass-swept air swoosh (0.28s)
{
  const N = secs(0.28);
  const out = new Float32Array(N);
  let lp = 0;
  let hpPrev = 0;
  let hpOut = 0;
  for (let i = 0; i < N; i++) {
    const t = i / N;
    const raw = nextRand();
    lp += (raw - lp) * (0.04 + 0.14 * Math.sin(Math.PI * t));
    hpOut = 0.86 * (hpOut + lp - hpPrev);
    hpPrev = lp;
    const env = Math.sin(Math.PI * t) ** 1.4;
    out[i] = hpOut * env * 0.72;
  }
  writeFileSync(join(OUT_DIR, "whoosh.wav"), encodeWav(out));
}

// 2. pop.wav — crisp rounded UI pop (0.11s)
{
  const N = secs(0.11);
  const out = new Float32Array(N);
  let phase = 0;
  for (let i = 0; i < N; i++) {
    const t = i / N;
    const freq = 660 - 310 * t;
    phase += (2 * Math.PI * freq) / SR;
    const attack = Math.min(1, i / (0.004 * SR));
    out[i] = Math.sin(phase) * attack * Math.exp(-t * 8.5) * 0.75;
  }
  writeFileSync(join(OUT_DIR, "pop.wav"), encodeWav(out));
}

// 3. tick.wav — light UI checklist tick (0.05s)
{
  const N = secs(0.05);
  const out = new Float32Array(N);
  let phase = 0;
  for (let i = 0; i < N; i++) {
    const t = i / N;
    phase += (2 * Math.PI * 1650) / SR;
    const attack = Math.min(1, i / (0.002 * SR));
    out[i] = Math.sin(phase) * attack * Math.exp(-t * 13) * 0.55;
  }
  writeFileSync(join(OUT_DIR, "tick.wav"), encodeWav(out));
}

// 4. chime.wav — soft harmonic confirmation chime (0.55s)
{
  const N = secs(0.55);
  const out = new Float32Array(N);
  const freqs = [523.25, 659.25, 783.99];
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    let sum = 0;
    for (let k = 0; k < freqs.length; k++) {
      const onset = k * 0.04;
      if (t >= onset) {
        const dt = t - onset;
        const attack = Math.min(1, dt / 0.012);
        sum += Math.sin(2 * Math.PI * freqs[k] * dt) * attack * Math.exp(-dt * 5.2);
      }
    }
    out[i] = (sum / freqs.length) * 0.8;
  }
  writeFileSync(join(OUT_DIR, "chime.wav"), encodeWav(out));
}

console.log(`SFX_NODE_DONE: wrote 4 WAVs to ${OUT_DIR}`);
