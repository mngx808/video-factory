import React from "react";
import {
  Audio,
  Easing,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AnimatedSticker } from "./CanvaMotionKit";
import { normalizeAr } from "./wordSync";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" };

/**
 * Keyword -> animated sticker dictionary.
 * A big sticker pops directly under the sentence (bullet) that contains the
 * spoken keyword, aligned with the word inside that sentence, then leaves when
 * the speech moves on. Names prefixed with "regular:" are Twemoji SVG stickers;
 * the rest are Noto Lottie animated stickers.
 */
export const KEYWORD_STICKERS = [
  { words: ["مخاطر", "مخاطره", "خطر", "خطرا", "خطيره"], names: ["warning", "double_exclamation", "regular:shield"] },
  { words: ["تضخم"], names: ["balloon", "chart_down"] },
  { words: ["فائده", "فوائد", "كوبون"], names: ["coin", "money_face"] },
  { words: ["سند", "سندات", "مديونيه", "دين", "ديون", "صكوك"], names: ["regular:receipt", "handshake"] },
  { words: ["سهم", "اسهم", "ملكيه", "حقوق"], names: ["regular:chart_increasing", "chart_up", "rocket"] },
  { words: ["خيارات", "خيار", "عقود", "مشتقات", "مستقبليه"], names: ["regular:handshake", "regular:briefcase", "writing_hand"] },
  { words: ["تجزئه", "تجزءه"], names: ["scissors", "regular:abacus"] },
  { words: ["بنك", "بنوك", "مصرف", "مصارف"], names: ["regular:bank", "regular:credit_card"] },
  { words: ["نقود", "اموال", "مال", "ماليه", "فلوس", "تمويل"], names: ["money_face", "money_wings", "regular:money_bag", "regular:banknote"] },
  { words: ["استثمار", "مستثمر", "استثمارات"], names: ["chart_up", "rocket", "magic_wand"] },
  { words: ["ارباح", "ربح", "عائد", "عوائد", "مكسب"], names: ["regular:chart_increasing", "money_mouth", "gem"] },
  { words: ["خساره", "خسائر", "هبوط", "انخفاض", "ينخفض", "خسر"], names: ["chart_down", "thumbs_down"] },
  { words: ["تفكير", "تفكر", "فكر", "قرار", "ذكي", "عقل"], names: ["thinking", "brain", "nerd"] },
  { words: ["هدف", "اهداف", "الهدف"], names: ["target", "regular:compass"] },
  { words: ["سيوله", "فوري", "سريع", "سرعه"], names: ["zap", "racing_car"] },
  { words: ["وقت", "مده", "سنوات", "سنه", "اشهر", "يوم", "زمن"], names: ["regular:stopwatch", "hourglass", "regular:calendar", "alarm_clock"] },
  { words: ["شركه", "شركات", "منشاه", "منشأه"], names: ["regular:briefcase", "regular:classical_building"] },
  { words: ["حكومه", "وزاره", "الدوله", "الحكومه"], names: ["regular:classical_building"] },
  { words: ["حمايه", "امان", "تأمين", "تحوط", "ضمان"], names: ["regular:shield", "regular:umbrella"] },
  { words: ["نجاح", "صحيح", "صواب", "ممتاز", "احسنت"], names: ["check_mark", "thumbs_up", "star_struck"] },
  { words: ["خطأ", "غلط", "فخ", "انتبه", "تحذير", "احذر"], names: ["cross_mark", "warning", "flushed"] },
  { words: ["فكره", "افكار", "مفتاح", "مهم"], names: ["lightbulb", "regular:key"] },
  { words: ["بحث", "تحليل", "افحص", "تدقيق", "راجع"], names: ["magnifying_glass", "monocle"] },
  { words: ["كتاب", "كتب", "محاضره", "سكشن", "مذكره", "ورقه"], names: ["books", "writing_hand"] },
  { words: ["بيانات", "معلومات", "معلومه", "خبر", "اخبار"], names: ["bar_chart", "speech_bubble", "regular:receipt"] },
  { words: ["صعود", "ارتفاع", "يرتفع", "نمو", "يزيد", "زياده", "يرتفع"], names: ["chart_up", "rocket", "plant_sprout"] },
  { words: ["ميزان", "توازن", "مقارنه", "فرق"], names: ["balance_scale", "regular:balance"] },
  { words: ["هاتف", "تطبيق", "رقمي", "الالكترونيه"], names: ["regular:mobile_phone", "laptop"] },
  { words: ["امتحان", "امتحانيه", "سؤال", "مسأله", "مسائل", "تريكه", "قاعده", "قانون"], names: ["pencil", "regular:graduation", "regular:compass"] },
];

const PREFIXES = ["وال", "فال", "بال", "كال", "ولل", "فلل", "لل", "ال", "و", "ف", "ب", "ك", "ل"];

const stems = (token) => {
  const out = new Set([token]);
  let t = token;
  let changed = true;
  let guard = 0;
  while (changed && guard < 3) {
    changed = false;
    guard++;
    for (const p of PREFIXES) {
      if (t.startsWith(p) && t.length - p.length >= 3) {
        t = t.slice(p.length);
        out.add(t);
        changed = true;
        break;
      }
    }
  }
  return [...out];
};

const STICKER_LIFE = 86;
const MIN_GAP = 78;
export const STICKER_SLOT_HEIGHT = 112;

/**
 * Find keyword events inside a narration clip.
 * Returns [{ frame, word, kind, name, size }] sorted by frame.
 */
export const findKeywordEvents = (text, dur, padFrames, fps, maxEvents = 9) => {
  const hay = normalizeAr(text);
  if (!hay) return [];
  const speech = Math.max(30, dur - padFrames);
  const events = [];
  let lastFrame = -999;
  let k = 0;
  const re = /\S+/g;
  let m;
  while ((m = re.exec(hay)) && events.length < maxEvents) {
    const tok = m[0];
    const variants = stems(tok);
    let hit = null;
    for (const entry of KEYWORD_STICKERS) {
      if (entry.words.some((w) => variants.some((v) => v.startsWith(w)))) {
        hit = entry;
        break;
      }
    }
    if (!hit) continue;
    const ratio = m.index / hay.length;
    const frame = Math.round(ratio * speech - 0.15 * fps);
    if (frame < 34 || frame > dur - 70) continue;
    if (frame - lastFrame < MIN_GAP) continue;
    const pick = hit.names[k % hit.names.length];
    const regular = pick.startsWith("regular:");
    const kind = regular ? "regular" : "lottie";
    const name = regular ? pick.slice(8) : pick;
    events.push({ frame, word: tok, kind, name, size: regular ? 92 : 104, life: STICKER_LIFE });
    lastFrame = frame;
    k++;
  }
  return events;
};

/** Character range [start, end] of a normalized token inside normalized text. */
const tokenRange = (norm, word) => {
  const re = /\S+/g;
  let m;
  while ((m = re.exec(norm))) {
    const tok = m[0];
    if (tok === word || (tok.length > 3 && (tok.startsWith(word) || tok.endsWith(word)))) {
      return [m.index, m.index + tok.length];
    }
  }
  return null;
};

/**
 * Map each keyword event to the bullet (sentence) that contains it and the
 * ratio of the spoken word inside that bullet (used to center the sticker
 * under the word).
 */
export const attachEventsToBullets = ({ text, dur, padFrames, fps, bullets, entryFrames, maxEvents = 9 }) => {
  const events = findKeywordEvents(text, dur, padFrames, fps, maxEvents);
  const normBullets = bullets.map((b) => normalizeAr(b.text || ""));
  const out = bullets.map(() => []);
  let placed = 0;
  for (const ev of events) {
    let best = -1;
    for (let i = 0; i < normBullets.length; i++) {
      const toks = normBullets[i].split(" ").filter(Boolean);
      const stemsAll = stems(ev.word);
      if (toks.some((t) => stemsAll.includes(t)) && ev.frame >= entryFrames[i] - 10) {
        best = i;
        break;
      }
    }
    if (best < 0) {
      for (let i = 0; i < normBullets.length; i++) {
        const toks = normBullets[i].split(" ").filter(Boolean);
        const stemsAll = stems(ev.word);
        if (toks.some((t) => stemsAll.includes(t))) {
          best = i;
          break;
        }
      }
    }
    if (best < 0) {
      for (let i = 0; i < entryFrames.length; i++) {
        if (entryFrames[i] <= ev.frame) best = i;
      }
      if (best < 0) best = 0;
    }
    const norm = normBullets[best];
    const range = tokenRange(norm, ev.word);
    const center = range ? (range[0] + (range[1] - range[0]) / 2) / Math.max(1, norm.length) : 0.5;
    // normalized text is read right-to-left, so invert the ratio for the x position
    const xPct = Math.max(0.1, Math.min(0.9, 1 - center));
    const same = out[best];
    if (same.length && ev.frame - same[same.length - 1].frame < 70) continue;
    same.push({
      ...ev,
      bulletIndex: best,
      xPct,
      sfx: placed % 3 === 0 ? "sfx/pop_bubble.mp3" : null,
    });
    placed++;
  }
  return out;
};

const WordSticker = ({ spec, theme, slotHeight }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - spec.frame;
  const life = spec.life ?? STICKER_LIFE;
  if (local < 0 || local > life) return null;

  const p = spring({ frame: local, fps, config: { damping: 11, stiffness: 190, mass: 0.65 } });
  const exitP = interpolate(local, [life - 18, life], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const rot = Math.sin(local * 0.13) * 4 + (1 - p) * 10;
  const bob = Math.sin(local * 0.085 + 1.1) * 4;
  const sc = interpolate(p, [0, 1], [0.25, 1]) * (1 - 0.45 * exitP);
  const op = Math.min(1, p * 1.7) * (1 - exitP);
  const size = spec.size;
  const burst = local < 16 ? interpolate(local, [0, 16], [0, 1], clamp) : 1;
  const leftPct = Math.max(0.11, Math.min(0.89, spec.xPct ?? 0.5)) * 100;

  return (
    <>
      {spec.sfx && (
        <Sequence from={spec.frame} durationInFrames={16}>
          <Audio src={staticFile(spec.sfx)} volume={0.05} />
        </Sequence>
      )}
      <div
        style={{
          position: "absolute",
          left: `${leftPct}%`,
          top: (slotHeight - size) / 2,
          width: size,
          height: size,
          marginLeft: -size / 2,
          opacity: op,
          transform: `translateY(${bob}px) rotate(${rot}deg) scale(${sc})`,
          transformOrigin: "center center",
          pointerEvents: "none",
          zIndex: 9,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: "-24%",
            borderRadius: "50%",
            background: `radial-gradient(circle, #FFFFFFE6 0%, ${theme.accent}55 52%, transparent 72%)`,
            opacity: 0.9 * (1 - exitP),
          }}
        />
        {local < 16 && (
          <div
            style={{
              position: "absolute",
              inset: -12,
              borderRadius: "50%",
              border: `4px solid ${theme.accent}`,
              opacity: 1 - burst,
              transform: `scale(${0.5 + burst * 0.95})`,
            }}
          />
        )}
        {spec.kind === "regular" ? (
          <Img
            src={staticFile(`stickers/regular/${spec.name}.svg`)}
            style={{ position: "relative", width: size, height: size, filter: "drop-shadow(0 8px 12px rgba(0,0,0,0.4))" }}
          />
        ) : (
          <div style={{ position: "relative", width: size, height: size }}>
            <AnimatedSticker
              name={spec.name}
              size={size}
              entrance="none"
              loop
              playbackRate={1.05}
              style={{ filter: "drop-shadow(0 8px 12px rgba(0,0,0,0.4))" }}
            />
          </div>
        )}
      </div>
    </>
  );
};

/**
 * Sticker slot placed directly under a bullet card. The slot opens and closes
 * smoothly with the spoken keyword, so the following bullets flow down while
 * the sticker is on screen.
 */
export const BulletStickerSlot = ({ events, theme, slotHeight = STICKER_SLOT_HEIGHT }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (!events || !events.length) return null;

  const live = [];
  let h = 0;
  for (const ev of events) {
    const life = ev.life ?? STICKER_LIFE;
    const local = frame - ev.frame;
    if (local < 0 || local > life) continue;
    live.push(ev);
    const grow = spring({ frame: local, fps, config: { damping: 14, stiffness: 180, mass: 0.7 } });
    const exit = interpolate(local, [life - 16, life], [0, 1], clamp);
    h = Math.max(h, slotHeight * grow * (1 - exit));
  }
  if (!live.length) return null;

  return (
    <div style={{ position: "relative", width: "100%", height: Math.max(0, h) }}>
      {live.map((ev, i) => (
        <WordSticker key={`${ev.name}-${ev.frame}-${i}`} spec={ev} theme={theme} slotHeight={slotHeight} />
      ))}
    </div>
  );
};

/** Active keyword event for a bullet at the current frame (for word highlight). */
export const activeEventAt = (events, frame) => {
  if (!events || !events.length) return null;
  let active = null;
  for (const ev of events) {
    const local = frame - ev.frame;
    if (local >= 0 && local <= (ev.life ?? STICKER_LIFE)) active = ev;
  }
  return active;
};

/** Legacy overlay export kept for compatibility; renders nothing by default. */
export const WordStickers = () => null;
