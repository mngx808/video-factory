import React, { createContext, useContext, useMemo } from "react";

/**
 * Word-level entrance sync for narration clips.
 *
 * We do not have forced-alignment timestamps per word, so we map the character
 * position of an Arabic keyword inside the clip script to the elapsed speech
 * time of that clip. This is deterministic and works in every CI render.
 */

const AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";

export const normalizeAr = (value) =>
  String(value || "")
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[ؤئ]/g, "ء")
    .replace(/[٠-٩]/g, (d) => String(AR_DIGITS.indexOf(d)))
    .replace(/[،,.؛;:!?؟"'«»()\[\]\-–—]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export const findPhraseRatio = (text, phrase, occurrence = 0) => {
  const hay = normalizeAr(text);
  const needle = normalizeAr(phrase);
  if (!needle) return null;
  let idx = -1;
  let from = 0;
  for (let k = 0; k <= Math.max(0, occurrence); k++) {
    idx = hay.indexOf(needle, from);
    if (idx < 0) return null;
    from = idx + 1;
  }
  return Math.max(0, Math.min(1, idx / Math.max(1, hay.length)));
};

const SyncCtx = createContext(null);

export const SyncProvider = ({
  text = "",
  dur = 600,
  padFrames = 16,
  fps = 30,
  children,
}) => {
  const value = useMemo(() => {
    const speechFrames = Math.max(30, dur - padFrames);
    const at = (phrase, fallbackFrame = 10, opts = {}) => {
      const { leadSec = 0.25, occurrence = 0 } = opts;
      const minFrame = 5;
      const maxFrame = Math.max(minFrame, dur - 24);
      const ratio = phrase ? findPhraseRatio(text, phrase, occurrence) : null;
      let frame;
      if (ratio !== null) {
        frame = Math.round(ratio * speechFrames - leadSec * fps);
      } else {
        frame = Math.max(5, Number(fallbackFrame) || 10);
      }
      return Math.max(minFrame, Math.min(maxFrame, frame));
    };
    return { at, dur, fps, text, padFrames };
  }, [text, dur, padFrames, fps]);

  return <SyncCtx.Provider value={value}>{children}</SyncCtx.Provider>;
};

export const useSync = () => {
  const ctx = useContext(SyncCtx);
  if (!ctx) {
    return {
      at: (_phrase, fallbackFrame = 10) => Math.max(0, Number(fallbackFrame) || 0),
      dur: 600,
      fps: 30,
      text: "",
      padFrames: 16,
    };
  }
  return ctx;
};
