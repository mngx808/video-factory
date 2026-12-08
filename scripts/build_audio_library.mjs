#!/usr/bin/env node
/**
 * Studio Motion-Graphics DSP SFX (35 stereo MP3s) & VO-Safe Music Bed (8 seamless loop MP3s) Builder.
 *
 * Uses deterministic Node.js Float32Array stereo synthesis + ffmpeg mastering:
 *   - SFX: 44.1 kHz stereo 128 kbps MP3s in remotion/public/sfx/*.mp3 (peak-limited -1.5 dBFS)
 *   - Music: 44.1 kHz stereo 96 kbps seamless loop MP3s in remotion/public/music/*.mp3
 *            with a -3 dB speech pocket around 1800 Hz for crystal-clear Arabic VO.
 *   - Merges remotion/public/sfx/kenney_manifest.json into remotion/public/sfx/catalog.json
 *     and writes remotion/public/music/catalog.json.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, unlinkSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(__dirname, "..");
const SFX_DIR = resolve(REPO_ROOT, "remotion", "public", "sfx");
const MUSIC_DIR = resolve(REPO_ROOT, "remotion", "public", "music");
const TMP_DIR = resolve(REPO_ROOT, ".tmp_audio_build");

mkdirSync(SFX_DIR, { recursive: true });
mkdirSync(MUSIC_DIR, { recursive: true });
mkdirSync(TMP_DIR, { recursive: true });

const SR = 44100;
const TAU = Math.PI * 2;
const secs = (s) => Math.round(s * SR);

// Deterministic PRNG (Mulberry32)
function makeRng(seedVal) {
  let a = seedVal >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeStereoBuffer(durationSec) {
  const n = secs(durationSec);
  return { n, L: new Float32Array(n), R: new Float32Array(n) };
}

function writeStereoWav(wavPath, L, R) {
  const n = L.length;
  const buf = Buffer.alloc(44 + n * 4);
  buf.write("RIFF", 0);
  buf.writeUInt32LE(36 + n * 4, 4);
  buf.write("WAVE", 8);
  buf.write("fmt ", 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(2, 22);
  buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 4, 28);
  buf.writeUInt16LE(4, 32);
  buf.writeUInt16LE(16, 34);
  buf.write("data", 36);
  buf.writeUInt32LE(n * 4, 40);
  for (let i = 0; i < n; i++) {
    const l = Math.max(-1, Math.min(1, L[i]));
    const r = Math.max(-1, Math.min(1, R[i]));
    buf.writeInt16LE(Math.round(l * 32767), 44 + i * 4);
    buf.writeInt16LE(Math.round(r * 32767), 44 + i * 4 + 2);
  }
  writeFileSync(wavPath, buf);
}

function encodeMp3(id, wavPath, outPath, filterStr, bitrate) {
  execFileSync(
    "ffmpeg",
    [
      "-y",
      "-v",
      "error",
      "-i",
      wavPath,
      "-af",
      filterStr,
      "-ar",
      String(SR),
      "-ac",
      "2",
      "-codec:a",
      "libmp3lame",
      "-b:a",
      bitrate,
      outPath,
    ],
    { stdio: "inherit" }
  );
  const durOut = execFileSync(
    "ffprobe",
    ["-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", outPath],
    { encoding: "utf8" }
  ).trim();
  const statBytes = readFileSync(outPath).length;
  unlinkSync(wavPath);
  return { durationSec: Number(Number(durOut).toFixed(3)), bytes: statBytes };
}

function synthNoiseSwipe(dur, fStart, fEnd, shapeFn, seed = 101) {
  const { n, L, R } = makeStereoBuffer(dur);
  const rng = makeRng(seed);
  let lpL = 0;
  let lpR = 0;
  let hpL = 0;
  let hpR = 0;
  let prevL = 0;
  let prevR = 0;
  for (let i = 0; i < n; i++) {
    const u = i / (n - 1);
    const freq = fStart + (fEnd - fStart) * shapeFn(u);
    const alpha = Math.min(0.85, (TAU * freq) / (SR + TAU * freq));
    const nL = rng() * 2 - 1;
    const nR = rng() * 2 - 1;
    lpL += (nL - lpL) * alpha;
    lpR += (nR - lpR) * alpha;
    hpL = 0.88 * (hpL + lpL - prevL);
    hpR = 0.88 * (hpR + lpR - prevR);
    prevL = lpL;
    prevR = lpR;
    const env = Math.sin(Math.PI * u) ** 1.3;
    const pan = 0.5 + 0.15 * Math.sin(u * Math.PI * 2);
    L[i] = hpL * env * (1 - pan * 0.25) * 0.9;
    R[i] = hpR * env * (0.75 + pan * 0.25) * 0.9;
  }
  return { L, R };
}

function addTone(L, R, startSec, durSec, f0, f1, amp, pan = 0, harmonic = 0) {
  const i0 = Math.max(0, secs(startSec));
  const len = secs(durSec);
  let ph = 0;
  const gL = amp * Math.cos(((pan + 1) * Math.PI) / 4);
  const gR = amp * Math.sin(((pan + 1) * Math.PI) / 4);
  for (let k = 0; k < len; k++) {
    const idx = i0 + k;
    if (idx >= L.length) break;
    const u = k / len;
    const f = f0 + (f1 - f0) * u;
    ph += (TAU * f) / SR;
    const att = Math.min(1, k / (0.005 * SR));
    const dec = Math.exp(-u * 5.2);
    const s = (Math.sin(ph) + harmonic * Math.sin(ph * 2)) * att * dec;
    L[idx] += s * gL;
    R[idx] += s * gR;
  }
}

function addNoteToLoop(L, R, startSec, durSec, freq, amp, pan = 0, warmth = 0.25) {
  const n = L.length;
  const i0 = secs(startSec);
  const len = secs(durSec);
  const gL = amp * Math.cos(((pan + 1) * Math.PI) / 4);
  const gR = amp * Math.sin(((pan + 1) * Math.PI) / 4);
  for (let k = 0; k < len; k++) {
    const idx = (i0 + k) % n; // Wrap-around circular buffer for click-free loop seam!
    const u = k / len;
    const t = k / SR;
    const att = Math.min(1, k / (0.014 * SR));
    const rel = Math.exp(-u * 4.2) * (1 - u * 0.25);
    const body =
      Math.sin(TAU * freq * t) +
      warmth * 0.45 * Math.sin(TAU * freq * 2 * t) * Math.exp(-u * 6.0) +
      warmth * 0.18 * Math.sin(TAU * freq * 3 * t) * Math.exp(-u * 9.0);
    const val = body * att * rel;
    L[idx] += val * gL;
    R[idx] += val * gR;
  }
}

function addDrumToLoop(L, R, startSec, kind, amp, rng) {
  const n = L.length;
  const i0 = secs(startSec);
  if (kind === "kick") {
    const len = secs(0.22);
    let ph = 0;
    for (let k = 0; k < len; k++) {
      const idx = (i0 + k) % n;
      const u = k / len;
      const f = 145 * Math.exp(-u * 10) + 46;
      ph += (TAU * f) / SR;
      const env = Math.min(1, k / (0.003 * SR)) * Math.exp(-u * 6.5);
      const s = Math.sin(ph) * env * amp;
      L[idx] += s * 0.72;
      R[idx] += s * 0.72;
    }
  } else if (kind === "hat") {
    const len = secs(0.055);
    let prev = 0;
    for (let k = 0; k < len; k++) {
      const idx = (i0 + k) % n;
      const u = k / len;
      const w = rng() * 2 - 1;
      const hp = w - prev * 0.92;
      prev = w;
      const env = Math.exp(-u * 12) * Math.min(1, k / (0.002 * SR));
      L[idx] += hp * env * amp * 0.55;
      R[idx] += hp * env * amp * 0.65;
    }
  } else if (kind === "rim") {
    const len = secs(0.08);
    for (let k = 0; k < len; k++) {
      const idx = (i0 + k) % n;
      const u = k / len;
      const t = k / SR;
      const s =
        (Math.sin(TAU * 420 * t) * 0.5 + Math.sin(TAU * 1120 * t) * 0.4 + (rng() * 2 - 1) * 0.25) *
        Math.exp(-u * 14) *
        amp;
      L[idx] += s * 0.75;
      R[idx] += s * 0.65;
    }
  }
}

// ---------- PART A: 35 STUDIO MOTION-GRAPHICS SFX ----------
const sfxDefs = [
  // Whooshes & Transitions (8)
  {
    id: "whoosh_soft",
    cat: "whooshes",
    vol: 0.16,
    gen: () => synthNoiseSwipe(0.32, 350, 1450, (u) => Math.sin(u * Math.PI), 11),
  },
  {
    id: "whoosh_fast",
    cat: "whooshes",
    vol: 0.17,
    gen: () => synthNoiseSwipe(0.21, 500, 2900, (u) => u * u, 12),
  },
  {
    id: "whoosh_deep",
    cat: "whooshes",
    vol: 0.17,
    gen: () => {
      const b = synthNoiseSwipe(0.42, 160, 820, (u) => Math.sin(u * Math.PI), 13);
      addTone(b.L, b.R, 0.05, 0.34, 95, 58, 0.35, 0, 0.1);
      return b;
    },
  },
  {
    id: "whoosh_reverse",
    cat: "whooshes",
    vol: 0.16,
    gen: () => synthNoiseSwipe(0.36, 260, 2600, (u) => Math.pow(u, 2.2), 14),
  },
  {
    id: "swipe_card",
    cat: "whooshes",
    vol: 0.16,
    gen: () => synthNoiseSwipe(0.18, 900, 2400, (u) => Math.sin(u * Math.PI * 0.8), 15),
  },
  {
    id: "page_flip",
    cat: "whooshes",
    vol: 0.16,
    gen: () => {
      const b = synthNoiseSwipe(0.24, 1100, 3200, (u) => u, 16);
      addTone(b.L, b.R, 0.04, 0.06, 480, 620, 0.15, -0.2);
      return b;
    },
  },
  {
    id: "zoom_in",
    cat: "whooshes",
    vol: 0.16,
    gen: () => {
      const b = synthNoiseSwipe(0.30, 300, 2200, (u) => u * u, 17);
      addTone(b.L, b.R, 0.02, 0.26, 220, 560, 0.28, 0.1, 0.15);
      return b;
    },
  },
  {
    id: "zoom_out",
    cat: "whooshes",
    vol: 0.16,
    gen: () => {
      const b = synthNoiseSwipe(0.30, 2100, 280, (u) => u, 18);
      addTone(b.L, b.R, 0.01, 0.26, 540, 190, 0.28, -0.1, 0.15);
      return b;
    },
  },
  // Canva Pops & Stickers (6)
  {
    id: "pop_bubble",
    cat: "pops_stickers",
    vol: 0.18,
    gen: () => {
      const b = makeStereoBuffer(0.13);
      addTone(b.L, b.R, 0.0, 0.11, 380, 920, 0.72, 0.1, 0.1);
      return b;
    },
  },
  {
    id: "pop_double",
    cat: "pops_stickers",
    vol: 0.17,
    gen: () => {
      const b = makeStereoBuffer(0.19);
      addTone(b.L, b.R, 0.0, 0.08, 440, 860, 0.65, -0.25);
      addTone(b.L, b.R, 0.075, 0.09, 580, 1140, 0.68, 0.25);
      return b;
    },
  },
  {
    id: "sticker_peel",
    cat: "pops_stickers",
    vol: 0.16,
    gen: () => {
      const b = synthNoiseSwipe(0.16, 1400, 3400, (u) => u, 21);
      addTone(b.L, b.R, 0.08, 0.07, 720, 1280, 0.36, 0);
      return b;
    },
  },
  {
    id: "sticker_slap",
    cat: "pops_stickers",
    vol: 0.18,
    gen: () => {
      const b = synthNoiseSwipe(0.12, 700, 2400, (u) => 1 - u, 22);
      addTone(b.L, b.R, 0.0, 0.10, 240, 90, 0.72, 0, 0.2);
      return b;
    },
  },
  {
    id: "spring_boing",
    cat: "pops_stickers",
    vol: 0.16,
    gen: () => {
      const b = makeStereoBuffer(0.32);
      const { n, L, R } = { n: b.L.length, L: b.L, R: b.R };
      let ph = 0;
      for (let i = 0; i < n; i++) {
        const t = i / SR;
        const u = i / n;
        const f = 340 + 180 * Math.sin(t * 48) * Math.exp(-u * 3);
        ph += (TAU * f) / SR;
        const env = Math.min(1, i / (0.008 * SR)) * Math.exp(-u * 4.5);
        const s = Math.sin(ph) * env * 0.68;
        L[i] = s;
        R[i] = s;
      }
      return b;
    },
  },
  {
    id: "bloop_up",
    cat: "pops_stickers",
    vol: 0.17,
    gen: () => {
      const b = makeStereoBuffer(0.15);
      addTone(b.L, b.R, 0.0, 0.14, 320, 1180, 0.7, 0.15);
      return b;
    },
  },
  // Impacts & Stamps (5)
  {
    id: "impact_sub",
    cat: "impacts",
    vol: 0.18,
    gen: () => {
      const b = makeStereoBuffer(0.45);
      addTone(b.L, b.R, 0.0, 0.42, 130, 44, 0.85, 0, 0.12);
      return b;
    },
  },
  {
    id: "impact_punch",
    cat: "impacts",
    vol: 0.18,
    gen: () => {
      const b = synthNoiseSwipe(0.18, 900, 220, (u) => u, 31);
      addTone(b.L, b.R, 0.0, 0.24, 190, 58, 0.8, 0, 0.2);
      return b;
    },
  },
  {
    id: "stamp_thud",
    cat: "impacts",
    vol: 0.18,
    gen: () => {
      const b = synthNoiseSwipe(0.14, 1500, 350, (u) => u, 32);
      addTone(b.L, b.R, 0.0, 0.18, 165, 65, 0.82, 0, 0.15);
      addTone(b.L, b.R, 0.01, 0.08, 420, 260, 0.35, 0);
      return b;
    },
  },
  {
    id: "slam_cinematic",
    cat: "impacts",
    vol: 0.18,
    gen: () => {
      const b = synthNoiseSwipe(0.45, 1800, 250, (u) => Math.sqrt(u), 33);
      addTone(b.L, b.R, 0.0, 0.55, 120, 38, 0.85, 0, 0.22);
      return b;
    },
  },
  {
    id: "boom_reveal",
    cat: "impacts",
    vol: 0.18,
    gen: () => {
      const b = makeStereoBuffer(0.62);
      addTone(b.L, b.R, 0.0, 0.60, 95, 36, 0.82, 0, 0.1);
      addTone(b.L, b.R, 0.02, 0.45, 220, 220, 0.22, -0.2);
      return b;
    },
  },
  // Risers & Sweeps (5)
  {
    id: "riser_short",
    cat: "risers",
    vol: 0.16,
    gen: () => {
      const b = synthNoiseSwipe(0.65, 320, 3200, (u) => u * u, 41);
      addTone(b.L, b.R, 0.0, 0.64, 220, 880, 0.42, 0, 0.18);
      return b;
    },
  },
  {
    id: "riser_cinematic",
    cat: "risers",
    vol: 0.16,
    gen: () => {
      const b = synthNoiseSwipe(1.15, 240, 3800, (u) => u * u, 42);
      addTone(b.L, b.R, 0.0, 1.12, 160, 740, 0.45, -0.15, 0.25);
      addTone(b.L, b.R, 0.1, 1.02, 240, 1110, 0.30, 0.15, 0.15);
      return b;
    },
  },
  {
    id: "riser_sparkle",
    cat: "risers",
    vol: 0.16,
    gen: () => {
      const b = makeStereoBuffer(0.8);
      [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98].forEach((f, idx) => {
        addTone(b.L, b.R, idx * 0.09, 0.28, f, f * 1.02, 0.38, (idx % 2 === 0 ? -1 : 1) * 0.35);
      });
      return b;
    },
  },
  {
    id: "sweep_bright",
    cat: "risers",
    vol: 0.16,
    gen: () => synthNoiseSwipe(0.45, 700, 4200, (u) => Math.sin(u * Math.PI * 0.7), 44),
  },
  {
    id: "countdown_beep",
    cat: "risers",
    vol: 0.16,
    gen: () => {
      const b = makeStereoBuffer(0.14);
      addTone(b.L, b.R, 0.0, 0.12, 880, 880, 0.65, 0);
      return b;
    },
  },
  // Notifications & Payoffs (5)
  {
    id: "notify_whatsapp",
    cat: "notifications",
    vol: 0.17,
    gen: () => {
      const b = makeStereoBuffer(0.28);
      addTone(b.L, b.R, 0.0, 0.14, 987.77, 987.77, 0.52, -0.15);
      addTone(b.L, b.R, 0.075, 0.18, 1318.51, 1318.51, 0.56, 0.15);
      return b;
    },
  },
  {
    id: "notify_soft",
    cat: "notifications",
    vol: 0.16,
    gen: () => {
      const b = makeStereoBuffer(0.32);
      addTone(b.L, b.R, 0.0, 0.28, 659.25, 659.25, 0.5, 0, 0.1);
      addTone(b.L, b.R, 0.06, 0.25, 987.77, 987.77, 0.38, 0.2);
      return b;
    },
  },
  {
    id: "coin_cash",
    cat: "notifications",
    vol: 0.17,
    gen: () => {
      const b = makeStereoBuffer(0.36);
      addTone(b.L, b.R, 0.0, 0.14, 1174.66, 1174.66, 0.48, -0.2);
      addTone(b.L, b.R, 0.065, 0.28, 1567.98, 1567.98, 0.58, 0.2, 0.15);
      return b;
    },
  },
  {
    id: "level_up",
    cat: "notifications",
    vol: 0.17,
    gen: () => {
      const b = makeStereoBuffer(0.48);
      [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
        addTone(b.L, b.R, idx * 0.075, 0.24, f, f, 0.46, (idx - 1.5) * 0.22);
      });
      return b;
    },
  },
  {
    id: "sparkle_magic",
    cat: "notifications",
    vol: 0.16,
    gen: () => {
      const b = makeStereoBuffer(0.52);
      [1046.5, 1318.5, 1567.98, 2093.0, 2637.02].forEach((f, idx) => {
        addTone(b.L, b.R, idx * 0.055, 0.26, f, f * 1.01, 0.36, (idx % 2 === 0 ? -1 : 1) * 0.45);
      });
      return b;
    },
  },
  // Organic Foley & Typing (6)
  {
    id: "marker_draw",
    cat: "foley",
    vol: 0.16,
    gen: () => synthNoiseSwipe(0.28, 1600, 2800, (u) => Math.sin(u * Math.PI * 3) * 0.5 + 0.5, 61),
  },
  {
    id: "highlighter_swipe",
    cat: "foley",
    vol: 0.16,
    gen: () => synthNoiseSwipe(0.24, 1200, 2200, (u) => u, 62),
  },
  {
    id: "paper_rustle",
    cat: "foley",
    vol: 0.15,
    gen: () => synthNoiseSwipe(0.26, 2200, 4400, (u) => Math.sin(u * Math.PI * 4) ** 2, 63),
  },
  {
    id: "confetti_pop",
    cat: "foley",
    vol: 0.17,
    gen: () => {
      const b = synthNoiseSwipe(0.22, 1800, 4200, (u) => 1 - u, 64);
      addTone(b.L, b.R, 0.0, 0.1, 310, 880, 0.62, 0);
      addTone(b.L, b.R, 0.05, 0.14, 1480, 1480, 0.25, 0.3);
      return b;
    },
  },
  {
    id: "typewriter_burst",
    cat: "foley",
    vol: 0.15,
    gen: () => {
      const b = makeStereoBuffer(0.32);
      const rng = makeRng(65);
      [0.0, 0.055, 0.11, 0.175, 0.23].forEach((t, idx) => {
        addDrumToLoop(b.L, b.R, t, "rim", 0.55 + (idx % 2) * 0.15, rng);
      });
      return b;
    },
  },
  {
    id: "camera_shutter",
    cat: "foley",
    vol: 0.16,
    gen: () => {
      const b = makeStereoBuffer(0.16);
      const rng = makeRng(66);
      addDrumToLoop(b.L, b.R, 0.0, "rim", 0.72, rng);
      addDrumToLoop(b.L, b.R, 0.055, "hat", 0.78, rng);
      return b;
    },
  },
];

// ---------- PART B: 8 SEAMLESS VO-SAFE MUSIC BEDS ----------
const musicDefs = [
  {
    id: "corporate_clean_light",
    bpm: 108,
    bars: 14,
    key: "C maj",
    mood: "Bright corporate explainer / clean SaaS light mode",
    recommendedFor: "Arabic explainers, Python & automation tutorials",
    vol: 0.11,
    chords: [
      [261.63, 329.63, 392.0, 493.88],
      [220.0, 261.63, 329.63, 392.0],
      [174.61, 220.0, 261.63, 329.63],
      [196.0, 246.94, 293.66, 392.0],
    ],
    bassRoot: [130.81, 110.0, 87.31, 98.0],
    arpPattern: [0, 1, 2, 3, 2, 1, 2, 3],
    drums: "soft",
    seed: 1001,
  },
  {
    id: "saas_upbeat_promo",
    bpm: 120,
    bars: 16,
    key: "G maj",
    mood: "Upbeat modern SaaS ad & product launch",
    recommendedFor: "WhatsApp / CRM automation ads & promos",
    vol: 0.11,
    chords: [
      [196.0, 246.94, 293.66, 392.0],
      [293.66, 369.99, 440.0, 587.33],
      [329.63, 392.0, 493.88, 659.25],
      [261.63, 329.63, 392.0, 523.25],
    ],
    bassRoot: [98.0, 146.83, 164.81, 130.81],
    arpPattern: [0, 2, 1, 3, 2, 3, 1, 2],
    drums: "groove",
    seed: 1002,
  },
  {
    id: "fintech_dark_pulse",
    bpm: 114,
    bars: 14,
    key: "A min",
    mood: "Sleek dark-tech / fintech & crypto analytics pulse",
    recommendedFor: "Dark-mode trading, AI & data hubs (Refs 1, 8, 10)",
    vol: 0.1,
    chords: [
      [220.0, 261.63, 329.63, 392.0],
      [174.61, 220.0, 261.63, 349.23],
      [261.63, 329.63, 392.0, 493.88],
      [196.0, 246.94, 293.66, 392.0],
    ],
    bassRoot: [110.0, 87.31, 130.81, 98.0],
    arpPattern: [0, 1, 3, 2, 0, 2, 3, 1],
    drums: "pulse",
    seed: 1003,
  },
  {
    id: "lofi_coding_focus",
    bpm: 86,
    bars: 10,
    key: "F maj7",
    mood: "Warm lo-fi Rhodes chill for coding & step-by-step lessons",
    recommendedFor: "Python coding walkthroughs & database lessons",
    vol: 0.11,
    chords: [
      [174.61, 220.0, 261.63, 329.63],
      [196.0, 246.94, 293.66, 349.23],
      [220.0, 261.63, 329.63, 392.0],
      [146.83, 174.61, 220.0, 261.63],
    ],
    bassRoot: [87.31, 98.0, 110.0, 73.42],
    arpPattern: [0, 2, 3, 1],
    drums: "chill",
    seed: 1004,
  },
  {
    id: "kinetic_ad_drive",
    bpm: 126,
    bars: 16,
    key: "E min",
    mood: "High-energy kinetic typography & B2B hook drive",
    recommendedFor: "Fast 15–30s hooks & problem agitation beats",
    vol: 0.1,
    chords: [
      [164.81, 196.0, 246.94, 293.66],
      [261.63, 329.63, 392.0, 493.88],
      [196.0, 246.94, 293.66, 392.0],
      [246.94, 293.66, 369.99, 440.0],
    ],
    bassRoot: [82.41, 130.81, 98.0, 123.47],
    arpPattern: [0, 1, 2, 1, 3, 2, 1, 0],
    drums: "drive",
    seed: 1005,
  },
  {
    id: "minimal_explainer_calm",
    bpm: 96,
    bars: 12,
    key: "D maj",
    mood: "Ultra-clean minimal piano/bell bed leaving wide space for dense Arabic VO",
    recommendedFor: "Academic economics, software design & dense narration",
    vol: 0.1,
    chords: [
      [293.66, 369.99, 440.0, 554.37],
      [220.0, 277.18, 329.63, 440.0],
      [246.94, 293.66, 369.99, 440.0],
      [196.0, 246.94, 293.66, 392.0],
    ],
    bassRoot: [146.83, 110.0, 123.47, 98.0],
    arpPattern: [0, 2, 3, 2],
    drums: "none",
    seed: 1006,
  },
  {
    id: "canva_playful_bounce",
    bpm: 116,
    bars: 14,
    key: "F maj",
    mood: "Playful Canva-style bouncy pizzicato & kalimba groove",
    recommendedFor: "Sticker-rich explainers, quizzes & showcase reels",
    vol: 0.11,
    chords: [
      [174.61, 220.0, 261.63, 349.23],
      [261.63, 329.63, 392.0, 523.25],
      [293.66, 349.23, 440.0, 523.25],
      [233.08, 293.66, 349.23, 466.16],
    ],
    bassRoot: [87.31, 130.81, 146.83, 116.54],
    arpPattern: [0, 2, 1, 3, 0, 3, 2, 1],
    drums: "groove",
    seed: 1007,
  },
  {
    id: "ambient_horizon_pad",
    bpm: 90,
    bars: 11,
    key: "C maj9",
    mood: "Beatless evolving warm ambient pad for B2B authority & outros",
    recommendedFor: "B2B executive ads, summaries & calm transitions",
    vol: 0.11,
    chords: [
      [261.63, 329.63, 392.0, 587.33],
      [174.61, 220.0, 261.63, 392.0],
      [220.0, 261.63, 329.63, 493.88],
      [196.0, 246.94, 293.66, 440.0],
    ],
    bassRoot: [130.81, 87.31, 110.0, 98.0],
    arpPattern: [0, 3],
    drums: "none",
    seed: 1008,
  },
];

function synthMusicTrack(spec) {
  const beatSec = 60.0 / spec.bpm;
  const barSec = beatSec * 4;
  const totalSec = spec.bars * barSec;
  const { L, R } = makeStereoBuffer(totalSec);
  const rng = makeRng(spec.seed);

  for (let bar = 0; bar < spec.bars; bar++) {
    const chord = spec.chords[bar % spec.chords.length];
    const bassF = spec.bassRoot[bar % spec.bassRoot.length];
    const barStart = bar * barSec;

    // Warm chord pad
    chord.forEach((freq, ci) => {
      addNoteToLoop(L, R, barStart, barSec * 0.95, freq, 0.11, (ci - 1.5) * 0.25, 0.15);
    });

    // Bass groove
    addNoteToLoop(L, R, barStart, beatSec * 1.8, bassF, 0.24, 0, 0.35);
    if (spec.drums !== "none") {
      addNoteToLoop(L, R, barStart + beatSec * 2.0, beatSec * 1.5, bassF, 0.19, 0, 0.3);
    }

    // Melodic arp steps
    const stepsPerBar = spec.arpPattern.length;
    const stepSec = barSec / stepsPerBar;
    for (let s = 0; s < stepsPerBar; s++) {
      const noteFreq = chord[spec.arpPattern[s] % chord.length] * 2;
      const pan = (s % 2 === 0 ? -1 : 1) * 0.32;
      addNoteToLoop(L, R, barStart + s * stepSec, stepSec * 1.4, noteFreq, 0.11, pan, 0.22);
    }

    // Drums
    if (spec.drums === "soft" || spec.drums === "chill") {
      addDrumToLoop(L, R, barStart, "kick", 0.32, rng);
      addDrumToLoop(L, R, barStart + beatSec * 2.0, "kick", 0.26, rng);
      addDrumToLoop(L, R, barStart + beatSec * 1.0, "rim", 0.16, rng);
      addDrumToLoop(L, R, barStart + beatSec * 3.0, "rim", 0.16, rng);
      for (let h = 0; h < 8; h++) {
        addDrumToLoop(L, R, barStart + h * (beatSec / 2), "hat", 0.08, rng);
      }
    } else if (spec.drums === "groove" || spec.drums === "pulse" || spec.drums === "drive") {
      for (let b = 0; b < 4; b++) {
        addDrumToLoop(L, R, barStart + b * beatSec, "kick", b % 2 === 0 ? 0.36 : 0.25, rng);
      }
      addDrumToLoop(L, R, barStart + beatSec * 1.0, "rim", 0.22, rng);
      addDrumToLoop(L, R, barStart + beatSec * 3.0, "rim", 0.22, rng);
      for (let h = 0; h < 8; h++) {
        addDrumToLoop(L, R, barStart + h * (beatSec / 2), "hat", h % 2 === 1 ? 0.13 : 0.07, rng);
      }
    }
  }
  return { L, R, totalSec: Number(totalSec.toFixed(3)) };
}

// ---------- RUN BUILD ----------
const dspEntries = [];
for (const def of sfxDefs) {
  const outMp3 = join(SFX_DIR, `${def.id}.mp3`);
  const tmpWav = join(TMP_DIR, `${def.id}.wav`);
  const { L, R } = def.gen();
  writeStereoWav(tmpWav, L, R);
  const meta = encodeMp3(
    def.id,
    tmpWav,
    outMp3,
    "silenceremove=start_periods=1:start_threshold=-55dB:start_silence=0.005,alimiter=limit=-1.5dB:level=disabled",
    "128k"
  );
  dspEntries.push({
    id: def.id,
    file: `${def.id}.mp3`,
    category: def.cat,
    durationSec: meta.durationSec,
    bytes: meta.bytes,
    recommendedVolume: def.vol,
    source: "node_dsp",
    license: "CC0-1.0 (Generated in video-factory)",
  });
}

const musicEntries = [];
for (const m of musicDefs) {
  const outMp3 = join(MUSIC_DIR, `${m.id}.mp3`);
  const tmpWav = join(TMP_DIR, `${m.id}.wav`);
  const { L, R } = synthMusicTrack(m);
  writeStereoWav(tmpWav, L, R);
  // Subtle -3 dB speech pocket around 1800 Hz + smooth limiting for Arabic VO clarity
  const meta = encodeMp3(
    m.id,
    tmpWav,
    outMp3,
    "highpass=f=45,equalizer=f=1800:t=q:w=1.1:g=-3.0,alimiter=limit=-2.0dB:level=disabled",
    "96k"
  );
  musicEntries.push({
    id: m.id,
    file: `${m.id}.mp3`,
    bpm: m.bpm,
    musicalKey: m.key,
    mood: m.mood,
    recommendedFor: m.recommendedFor,
    durationSec: meta.durationSec,
    bytes: meta.bytes,
    recommendedVolume: m.vol,
    seamlessLoop: true,
    license: "CC0-1.0 (Generated in video-factory)",
  });
}

// Merge Kenney manifest if present, then remove intermediate kenney_manifest.json
const kenneyPath = join(SFX_DIR, "kenney_manifest.json");
let kenneyEntries = [];
if (existsSync(kenneyPath)) {
  kenneyEntries = JSON.parse(readFileSync(kenneyPath, "utf8"));
  unlinkSync(kenneyPath);
}

const allSfx = [...kenneyEntries, ...dspEntries];
const sfxCategories = {};
for (const entry of allSfx) {
  if (!sfxCategories[entry.category]) sfxCategories[entry.category] = [];
  sfxCategories[entry.category].push(entry.id);
}

const totalSfxBytes = allSfx.reduce((acc, x) => acc + x.bytes, 0);
const totalMusicBytes = musicEntries.reduce((acc, x) => acc + x.bytes, 0);

writeFileSync(
  join(SFX_DIR, "catalog.json"),
  JSON.stringify(
    {
      version: "2.0.0",
      totalSfx: allSfx.length,
      totalBytes: totalSfxBytes,
      categories: sfxCategories,
      sfx: allSfx,
    },
    null,
    2
  ) + "\n",
  "utf8"
);

writeFileSync(
  join(MUSIC_DIR, "catalog.json"),
  JSON.stringify(
    {
      version: "2.0.0",
      totalTracks: musicEntries.length,
      totalBytes: totalMusicBytes,
      tracks: musicEntries,
    },
    null,
    2
  ) + "\n",
  "utf8"
);

rmSync(TMP_DIR, { recursive: true, force: true });
console.log(
  `AUDIO_LIBRARY_READY: sfx=${allSfx.length} (${(totalSfxBytes / 1024).toFixed(1)} KB), ` +
    `music=${musicEntries.length} (${(totalMusicBytes / 1024 / 1024).toFixed(2)} MB)`
);
