// Procedural 16-bit mono WAV SFX (12 + legacy whoosh) & seamless ambient music loop (3) generator.
// Pure Node.js (zero external assets, zero external dependencies, deterministic PRNG).
// Outputs into remotion/public/sfx/ and remotion/public/music/ (kept strictly separate from remotion/public/audio/ VO QC).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DEFAULT_SFX_DIR = resolve(__dirname, "..", "remotion", "public", "sfx");
const DEFAULT_MUSIC_DIR = resolve(__dirname, "..", "remotion", "public", "music");

function readArg(flag, fallback) {
  const idx = process.argv.indexOf(flag);
  return idx !== -1 && process.argv[idx + 1] ? resolve(process.argv[idx + 1]) : fallback;
}

const SFX_DIR = readArg("--sfx-dir", DEFAULT_SFX_DIR);
const MUSIC_DIR = readArg("--music-dir", DEFAULT_MUSIC_DIR);
mkdirSync(SFX_DIR, { recursive: true });
mkdirSync(MUSIC_DIR, { recursive: true });

const TAU = Math.PI * 2;
const SR_SFX = 44100;
const SR_MUSIC = 22050;

function encodeWav(samples, sampleRate) {
  const n = samples.length;
  const buf = Buffer.alloc(44 + n * 2);
  buf.write("RIFF", 0);
  buf.writeUInt32LE(36 + n * 2, 4);
  buf.write("WAVE", 8);
  buf.write("fmt ", 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(sampleRate, 24);
  buf.writeUInt32LE(sampleRate * 2, 28);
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

function makeRng(seedInit) {
  let a = seedInit >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296 * 2 - 1;
  };
}

function addSweepTone(out, sr, startSec, durSec, f0, f1, amp, decayRate = 6.0, harmonic = 0) {
  const i0 = Math.max(0, Math.round(startSec * sr));
  const len = Math.round(durSec * sr);
  let phase = 0;
  for (let k = 0; k < len; k++) {
    const idx = i0 + k;
    if (idx >= out.length) break;
    const u = k / len;
    const f = f0 + (f1 - f0) * u;
    phase += (TAU * f) / sr;
    const att = Math.min(1, k / (0.004 * sr));
    const env = att * Math.exp(-u * decayRate);
    out[idx] += (Math.sin(phase) + harmonic * Math.sin(phase * 2)) * env * amp;
  }
}

function buildFilteredNoise(durSec, sr, cutoffFn, amp, seed) {
  const n = Math.round(durSec * sr);
  const out = new Float32Array(n);
  const rng = makeRng(seed);
  let lp = 0;
  let hpOut = 0;
  let hpPrev = 0;
  for (let i = 0; i < n; i++) {
    const u = i / (n - 1);
    const freq = cutoffFn(u);
    const alpha = Math.min(0.85, (TAU * freq) / (sr + TAU * freq));
    lp += (rng() - lp) * alpha;
    hpOut = 0.87 * (hpOut + lp - hpPrev);
    hpPrev = lp;
    const env = Math.sin(Math.PI * u) ** 1.35;
    out[i] = hpOut * env * amp;
  }
  return out;
}

// ---------- PART 1: 12 PROCEDURAL SFX (+ legacy whoosh.wav alias) ----------
const sfxWrites = [];
const writeSfx = (name, samples) => {
  writeFileSync(join(SFX_DIR, `${name}.wav`), encodeWav(samples, SR_SFX));
  sfxWrites.push(name);
};

// 1. whoosh_fast (0.20s)
writeSfx("whoosh_fast", buildFilteredNoise(0.20, SR_SFX, (u) => 550 + 2600 * u * u, 0.82, 20261201));

// 2. whoosh_soft (0.30s) + legacy whoosh.wav alias
{
  const soft = buildFilteredNoise(0.30, SR_SFX, (u) => 380 + 1150 * Math.sin(Math.PI * u), 0.72, 20261202);
  writeSfx("whoosh_soft", soft);
  writeFileSync(join(SFX_DIR, "whoosh.wav"), encodeWav(soft, SR_SFX));
}

// 3. swoosh_in (0.25s)
{
  const out = buildFilteredNoise(0.25, SR_SFX, (u) => 320 + 2100 * u, 0.65, 20261203);
  addSweepTone(out, SR_SFX, 0.01, 0.22, 240, 580, 0.26, 4.5, 0.12);
  writeSfx("swoosh_in", out);
}

// 4. pop (0.11s)
{
  const out = new Float32Array(Math.round(0.11 * SR_SFX));
  addSweepTone(out, SR_SFX, 0, 0.11, 660, 350, 0.75, 8.5, 0.08);
  writeSfx("pop", out);
}

// 5. bubble (0.13s)
{
  const out = new Float32Array(Math.round(0.13 * SR_SFX));
  addSweepTone(out, SR_SFX, 0, 0.12, 360, 940, 0.72, 6.2, 0.1);
  writeSfx("bubble", out);
}

// 6. tick (0.05s)
{
  const out = new Float32Array(Math.round(0.05 * SR_SFX));
  addSweepTone(out, SR_SFX, 0, 0.05, 1650, 1520, 0.56, 13.0, 0);
  writeSfx("tick", out);
}

// 7. click (0.04s)
{
  const out = new Float32Array(Math.round(0.04 * SR_SFX));
  const rng = makeRng(20261207);
  for (let i = 0; i < out.length; i++) {
    const u = i / out.length;
    const t = i / SR_SFX;
    out[i] =
      (Math.sin(TAU * 1250 * t) * 0.55 + Math.sin(TAU * 2800 * t) * 0.35 + rng() * 0.22) *
      Math.min(1, i / (0.0015 * SR_SFX)) *
      Math.exp(-u * 14);
  }
  writeSfx("click", out);
}

// 8. chime (0.55s)
{
  const out = new Float32Array(Math.round(0.55 * SR_SFX));
  [523.25, 659.25, 783.99].forEach((f, k) => {
    addSweepTone(out, SR_SFX, k * 0.04, 0.45, f, f, 0.28, 5.2, 0.08);
  });
  writeSfx("chime", out);
}

// 9. success (0.58s)
{
  const out = new Float32Array(Math.round(0.58 * SR_SFX));
  [523.25, 659.25, 783.99, 1046.5].forEach((f, k) => {
    addSweepTone(out, SR_SFX, k * 0.065, 0.34, f, f * 1.005, 0.27, 4.8, 0.1);
  });
  writeSfx("success", out);
}

// 10. alert (0.32s)
{
  const out = new Float32Array(Math.round(0.32 * SR_SFX));
  addSweepTone(out, SR_SFX, 0.0, 0.13, 880, 920, 0.48, 7.0, 0.1);
  addSweepTone(out, SR_SFX, 0.13, 0.18, 1174.66, 1174.66, 0.52, 6.0, 0.1);
  writeSfx("alert", out);
}

// 11. error_soft (0.28s)
{
  const out = new Float32Array(Math.round(0.28 * SR_SFX));
  addSweepTone(out, SR_SFX, 0.0, 0.14, 392.0, 349.23, 0.48, 6.5, 0.15);
  addSweepTone(out, SR_SFX, 0.11, 0.16, 311.13, 261.63, 0.48, 6.0, 0.15);
  writeSfx("error_soft", out);
}

// 12. shimmer (0.62s)
{
  const out = new Float32Array(Math.round(0.62 * SR_SFX));
  [1046.5, 1318.51, 1567.98, 1975.53, 2637.02].forEach((f, k) => {
    addSweepTone(out, SR_SFX, k * 0.055, 0.36, f, f * 1.01, 0.22, 4.4, 0.05);
  });
  writeSfx("shimmer", out);
}

// ---------- PART 2: 3 SEAMLESS AMBIENT BACKGROUND MUSIC LOOPS (16.0s circular WAV) ----------
function addLoopNote(out, startSec, durSec, freq, amp, warmth = 0.2) {
  const n = out.length;
  const i0 = Math.round(startSec * SR_MUSIC);
  const len = Math.round(durSec * SR_MUSIC);
  for (let k = 0; k < len; k++) {
    const idx = (i0 + k) % n; // Circular wrap-around guarantees zero loop seam click
    const u = k / len;
    const t = k / SR_MUSIC;
    const att = Math.min(1, k / (0.016 * SR_MUSIC));
    const rel = Math.exp(-u * 4.0) * (1 - u * 0.2);
    const tone =
      Math.sin(TAU * freq * t) +
      warmth * 0.35 * Math.sin(TAU * freq * 2 * t) * Math.exp(-u * 6.0);
    out[idx] += tone * att * rel * amp;
  }
}

function addLoopPulse(out, startSec, kind, amp, rng) {
  const n = out.length;
  const i0 = Math.round(startSec * SR_MUSIC);
  if (kind === "kick") {
    const len = Math.round(0.18 * SR_MUSIC);
    let ph = 0;
    for (let k = 0; k < len; k++) {
      const idx = (i0 + k) % n;
      const u = k / len;
      ph += (TAU * (120 * Math.exp(-u * 10) + 48)) / SR_MUSIC;
      out[idx] += Math.sin(ph) * Math.min(1, k / (0.003 * SR_MUSIC)) * Math.exp(-u * 7.0) * amp;
    }
  } else {
    const len = Math.round(0.045 * SR_MUSIC);
    let prev = 0;
    for (let k = 0; k < len; k++) {
      const idx = (i0 + k) % n;
      const u = k / len;
      const w = rng();
      const hp = w - prev * 0.9;
      prev = w;
      out[idx] += hp * Math.exp(-u * 12.0) * amp;
    }
  }
}

function softLimit(samples) {
  for (let i = 0; i < samples.length; i++) {
    samples[i] = Math.tanh(samples[i] * 0.85) * 0.78;
  }
  return samples;
}

const musicSpecs = [
  {
    id: "bg_tech_clean",
    bpm: 120,
    bars: 8, // 16.0s exact
    chords: [
      [220.0, 261.63, 329.63, 392.0],
      [174.61, 220.0, 261.63, 349.23],
      [261.63, 329.63, 392.0, 493.88],
      [196.0, 246.94, 293.66, 392.0],
    ],
    bass: [110.0, 87.31, 130.81, 98.0],
    arp: [0, 1, 2, 3, 2, 1, 2, 3],
    pulse: "soft",
    seed: 901,
  },
  {
    id: "bg_explainer_calm",
    bpm: 90,
    bars: 6, // 16.0s exact
    chords: [
      [261.63, 329.63, 392.0, 493.88],
      [220.0, 261.63, 329.63, 392.0],
      [174.61, 220.0, 261.63, 329.63],
    ],
    bass: [130.81, 110.0, 87.31],
    arp: [0, 2, 3, 2],
    pulse: "none",
    seed: 902,
  },
  {
    id: "bg_upbeat_ad",
    bpm: 120,
    bars: 8, // 16.0s exact
    chords: [
      [196.0, 246.94, 293.66, 392.0],
      [293.66, 369.99, 440.0, 587.33],
      [329.63, 392.0, 493.88, 659.25],
      [261.63, 329.63, 392.0, 523.25],
    ],
    bass: [98.0, 146.83, 164.81, 130.81],
    arp: [0, 2, 1, 3, 2, 3, 1, 2],
    pulse: "groove",
    seed: 903,
  },
];

const musicWrites = [];
for (const spec of musicSpecs) {
  const beatSec = 60.0 / spec.bpm;
  const barSec = beatSec * 4;
  const totalSec = spec.bars * barSec;
  const out = new Float32Array(Math.round(totalSec * SR_MUSIC));
  const rng = makeRng(spec.seed);

  for (let bar = 0; bar < spec.bars; bar++) {
    const chord = spec.chords[bar % spec.chords.length];
    const bassF = spec.bass[bar % spec.bass.length];
    const barStart = bar * barSec;

    chord.forEach((f) => addLoopNote(out, barStart, barSec * 0.96, f, 0.09, 0.1));
    addLoopNote(out, barStart, beatSec * 1.8, bassF, 0.18, 0.25);

    const stepSec = barSec / spec.arp.length;
    for (let s = 0; s < spec.arp.length; s++) {
      const f = chord[spec.arp[s] % chord.length] * 2;
      addLoopNote(out, barStart + s * stepSec, stepSec * 1.35, f, 0.08, 0.16);
    }

    if (spec.pulse === "soft") {
      addLoopPulse(out, barStart, "kick", 0.22, rng);
      addLoopPulse(out, barStart + beatSec * 2, "kick", 0.18, rng);
      for (let h = 0; h < 8; h++) addLoopPulse(out, barStart + h * (beatSec / 2), "hat", 0.04, rng);
    } else if (spec.pulse === "groove") {
      for (let b = 0; b < 4; b++) {
        addLoopPulse(out, barStart + b * beatSec, "kick", b % 2 === 0 ? 0.26 : 0.18, rng);
      }
      for (let h = 0; h < 8; h++) {
        addLoopPulse(out, barStart + h * (beatSec / 2), "hat", h % 2 === 1 ? 0.08 : 0.04, rng);
      }
    }
  }

  writeFileSync(join(MUSIC_DIR, `${spec.id}.wav`), encodeWav(softLimit(out), SR_MUSIC));
  musicWrites.push(`${spec.id}.wav`);
}

console.log(`SFX_NODE_DONE: wrote ${sfxWrites.length} SFX WAVs (+whoosh.wav) to ${SFX_DIR}`);
console.log(`MUSIC_NODE_DONE: wrote ${musicWrites.length} ambient loop WAVs to ${MUSIC_DIR}`);
