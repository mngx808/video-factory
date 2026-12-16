import React, { useMemo } from "react";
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
import { normalizeAr, useSync } from "./wordSync";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" };

/**
 * Keyword -> animated sticker dictionary.
 * A sticker pops next to the spoken word, stays for a short life, then leaves
 * with a slide/fade. Names prefixed with "regular:" are Twemoji SVG stickers;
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
    if (frame < 34 || frame > dur - 64) continue;
    if (frame - lastFrame < 56) continue;
    const pick = hit.names[k % hit.names.length];
    const regular = pick.startsWith("regular:");
    const kind = regular ? "regular" : "lottie";
    const name = regular ? pick.slice(8) : pick;
    events.push({ frame, word: tok, kind, name, size: regular ? 54 : 64 });
    lastFrame = frame;
    k++;
  }
  return events;
};

const WordSticker = ({ spec, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - spec.frame;
  const life = spec.life ?? 84;
  if (local < 0 || local > life) return null;

  const p = spring({ frame: local, fps, config: { damping: 11, stiffness: 190, mass: 0.65 } });
  const exitP = interpolate(local, [life - 18, life], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const dir = spec.side === "left" ? -1 : 1;
  const baseRot = spec.side === "left" ? -9 : 9;
  const rot = baseRot + (1 - p) * dir * 26 + Math.sin(local * 0.13) * 5 + exitP * dir * 30;
  const bob = Math.sin(local * 0.085 + 1.1) * 5;
  const tx = dir * exitP * 40;
  const ty = bob - exitP * 30;
  const sc = interpolate(p, [0, 1], [0.2, 1]) * (1 - 0.5 * exitP);
  const op = Math.min(1, p * 1.7) * (1 - exitP);
  const size = spec.size;
  const burst = local < 14 ? interpolate(local, [0, 14], [0, 1], clamp) : 1;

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
          left: spec.side === "left" ? -14 : 604,
          top: spec.y,
          width: size,
          height: size,
          opacity: op,
          transform: `translate(${tx}px, ${ty}px) rotate(${rot}deg) scale(${sc})`,
          transformOrigin: "center center",
          pointerEvents: "none",
          zIndex: 9,
        }}
      >
        {local < 14 && (
          <div
            style={{
              position: "absolute",
              inset: -14,
              borderRadius: "50%",
              border: `3px solid ${theme.accent}`,
              opacity: 1 - burst,
              transform: `scale(${0.5 + burst * 0.9})`,
            }}
          />
        )}
        {spec.kind === "regular" ? (
          <Img
            src={staticFile(`stickers/regular/${spec.name}.svg`)}
            style={{ width: size, height: size, filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.35))" }}
          />
        ) : (
          <AnimatedSticker
            name={spec.name}
            size={size}
            entrance="none"
            loop
            playbackRate={1.05}
            style={{ filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.35))" }}
          />
        )}
      </div>
    </>
  );
};

/**
 * Renders keyword stickers inside a scene. Each sticker appears next to its
 * spoken word, then leaves before the speech moves far ahead.
 */
export const WordStickers = ({ text, dur, theme, seed = 0, maxEvents = 9, padFrames = 16 }) => {
  const { fps } = useSync();
  const events = useMemo(() => {
    const evs = findKeywordEvents(text, dur, padFrames, fps, maxEvents);
    const placed = [];
    evs.forEach((ev, i) => {
      let side = i % 2 === 0 ? "right" : "left";
      if (i > 0 && ev.frame - evs[i - 1].frame < 92) {
        side = placed[i - 1].side === "right" ? "left" : "right";
      }
      let y = 78 + ((i * 137 + seed * 59 + 41) % 520);
      const near = placed.filter((p) => Math.abs(p.frame - ev.frame) < 92 && p.side === side);
      if (near.length) {
        y = Math.min(530, Math.max(70, near[0].y + 190));
      }
      placed.push({
        ...ev,
        side,
        y,
        rotateDeg: side === "left" ? -9 : 9,
        sfx: i % 3 === 0 ? "sfx/pop_bubble.mp3" : null,
      });
    });
    return placed;
  }, [text, dur, padFrames, fps, maxEvents, seed]);

  if (!events.length) return null;
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 9 }}>
      {events.map((ev, i) => (
        <WordSticker key={`${ev.name}-${i}`} spec={ev} theme={theme} />
      ))}
    </div>
  );
};
