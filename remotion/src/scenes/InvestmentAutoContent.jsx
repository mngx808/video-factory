import React from "react";
import { interpolate, useVideoConfig } from "remotion";
import { Num, Pill, Enter, Words, SceneTitle, AR, clamp, cycleFor } from "../lib/InvestmentStyleBaseFull";
import { useSync, normalizeAr } from "../lib/wordSync";
import { attachEventsToBullets, BulletStickerSlot, activeEventAt } from "../lib/keywordStickers";

const wrap = { display: "flex", flexDirection: "column", gap: 22, alignItems: "center" };

/** Split bullet text into tokens, highlighting the active spoken keyword. */
const BulletText = ({ text, activeWord, theme }) => {
  const parts = String(text).split(" ");
  return (
    <>
      {parts.map((tok, j) => {
        const on = activeWord && normalizeAr(tok) === activeWord;
        return (
          <span
            key={j}
            style={
              on
                ? {
                    background: theme.accent,
                    color: "#111111",
                    borderRadius: 6,
                    padding: "0 5px",
                  }
                : undefined
            }
          >
            {tok}
            {j < parts.length - 1 ? " " : ""}
          </span>
        );
      })}
    </>
  );
};

/** Auto scene: title + narration-derived bullets, each bullet enters at its spoken words.
 * Big keyword stickers appear under the sentence that contains the spoken word. */
export const AutoScene = ({ scene, f, text = "", dur = 600, theme }) => {
  const { at, fps, padFrames } = useSync();
  const bullets = scene.bullets || [];
  const totalChars = bullets.reduce((n, b) => n + b.text.length, 0);
  const fontSize = totalChars <= 420 ? 16.5 : totalChars <= 560 ? 15.5 : totalChars <= 680 ? 14.5 : 13.5;
  const gap = totalChars > 600 ? 7 : 9;
  const pad = totalChars > 600 ? "8px 12px" : "10px 14px";

  const entryFrames = bullets.map((b, i) => at(b.key, 10 + i * 20, { occurrence: b.occ || 0 }));
  const eventsByBullet = attachEventsToBullets({
    text,
    dur,
    padFrames,
    fps,
    bullets,
    entryFrames,
  });

  return (
    <div dir="rtl" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <SceneTitle
        text={scene.label}
        f={f}
        at={4}
        style={{ color: theme.ink, paddingLeft: 150, width: "100%" }}
      />
      <div dir="rtl" style={{ display: "flex", flexDirection: "column", gap, width: 500, margin: "0 auto" }}>
        {bullets.map((b, i) => {
          const events = eventsByBullet[i];
          const active = activeEventAt(events, f);
          return (
            <Enter key={i} f={f} at={entryFrames[i]} y={14} scale={0.98}>
              <div style={{ display: "flex", flexDirection: "column", width: 500 }}>
                <div
                  style={{
                    fontFamily: AR,
                    fontSize,
                    fontWeight: 700,
                    lineHeight: 1.45,
                    color: "#151515",
                    background: "#FFFFFF",
                    border: `2px solid ${theme.accent}`,
                    borderRadius: 10,
                    padding: pad,
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 9,
                    boxSizing: "border-box",
                  }}
                >
                  <span
                    style={{
                      width: 9,
                      height: 9,
                      borderRadius: "50%",
                      background: theme.accent,
                      flexShrink: 0,
                      marginTop: fontSize * 0.55,
                    }}
                  />
                  <span>
                    <BulletText text={b.text} activeWord={active ? active.word : null} theme={theme} />
                  </span>
                </div>
                <BulletStickerSlot events={events} theme={theme} />
              </div>
            </Enter>
          );
        })}
      </div>
    </div>
  );
};

const QUIZ_SLIDE_BORDER = (theme) => `2px solid ${theme.accent}`;

/** Generic quiz deck built from the lesson quiz clips. */
export const AutoQuizDeck = ({ f, theme, quiz, items }) => {
  const { fps } = useVideoConfig();
  const introFrames = quiz.introFrames || 150;
  const cdFrames = quiz.cdFrames || 120;
  const cdSec = Math.max(1, Math.round(cdFrames / fps));
  const count = quiz.questionCount || items.length;
  const safeItems = items.length ? items : [{ q: "", a: "" }];

  if (f < introFrames) {
    return (
      <div dir="rtl" style={{ ...wrap, justifyContent: "center", minHeight: 640 }}>
        <SceneTitle
          text={`اختبر فهمك: ${count} أسئلة سريعة`}
          f={f}
          at={0}
          style={{ color: theme.ink, paddingLeft: 126 }}
        />
        <Pill color={theme.bg} bg={theme.accent} style={{ fontSize: 20, padding: "10px 22px" }}>
          <Num>{cdSec}</Num> ثوانٍ لكل سؤال
        </Pill>
        <Words
          text="مراجعة تفاعلية لكل ما تعلمناه في هذه الحلقة"
          f={f}
          at={20}
          style={{ fontSize: 22, color: theme.sub, textAlign: "center", fontWeight: 700 }}
        />
      </div>
    );
  }

  let cursor = introFrames;
  let active = null;
  for (let i = 0; i < count; i++) {
    const qF = quiz[`q${i + 1}Frames`] || 150;
    const aF = quiz[`a${i + 1}Frames`] || 200;
    const dur = qF + cdFrames + aF;
    if (f >= cursor && f < cursor + dur) {
      active = { idx: i, local: f - cursor, qF, aF, dur };
      break;
    }
    cursor += dur;
  }
  if (!active) return null;

  const item = safeItems[active.idx] || safeItems[0];
  const inCountdown = active.local >= active.qF && active.local < active.qF + cdFrames;
  const revealed = active.local >= active.qF + cdFrames;
  const cdLeft = Math.max(0, cdFrames - (active.local - active.qF));
  const cdLeftSec = Math.max(1, Math.ceil(cdLeft / fps));
  const ring = interpolate(active.local - active.qF, [0, cdFrames], [0, 1], clamp);
  const themeCyc = cycleFor(theme);
  const qSize = item.q.length > 110 ? 22 : item.q.length > 80 ? 24 : 26;
  const aSize = item.a.length > 150 ? 18.5 : item.a.length > 110 ? 20 : item.a.length > 80 ? 21.5 : 23;

  return (
    <div dir="rtl" style={wrap}>
      <SceneTitle
        text={`السؤال ${active.idx + 1} من ${count}`}
        f={active.local}
        at={0}
        style={{ color: theme.ink, fontSize: 30 }}
      />
      <Enter f={active.local} at={6} y={18} scale={0.96}>
        <div
          dir="rtl"
          style={{
            width: 540,
            background: theme.card,
            border: QUIZ_SLIDE_BORDER(theme),
            borderRadius: 20,
            padding: "24px 22px",
            textAlign: "center",
            fontFamily: AR,
            fontSize: qSize,
            fontWeight: 900,
            lineHeight: 1.45,
            color: theme.ink,
          }}
        >
          {item.q}
        </div>
      </Enter>

      {inCountdown && (
        <Enter f={active.local} at={active.qF} y={12} scale={0.9}>
          <div dir="rtl" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 120,
                height: 120,
                borderRadius: "50%",
                background: `conic-gradient(${themeCyc[1]} ${(1 - ring) * 360}deg, ${theme.line} 0deg)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: 94,
                  height: 94,
                  borderRadius: "50%",
                  background: theme.card,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: AR,
                  fontSize: 40,
                  fontWeight: 900,
                  color: theme.ink,
                }}
              >
                <Num>{cdLeftSec}</Num>
              </div>
            </div>
            <div style={{ fontFamily: AR, fontSize: 20, fontWeight: 800, color: theme.sub }}>
              فكّر في الإجابة...
            </div>
          </div>
        </Enter>
      )}

      {revealed && (
        <Enter f={active.local} at={active.qF + cdFrames} y={18} scale={0.96}>
          <div
            dir="rtl"
            style={{
              width: 580,
              background: `${theme.accent}22`,
              border: `2px solid ${theme.accent}`,
              borderRadius: 20,
              padding: "20px 22px",
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: AR, fontSize: 19, fontWeight: 800, color: theme.accent, marginBottom: 8 }}>
              الإجابة الصحيحة
            </div>
            <div style={{ fontFamily: AR, fontSize: aSize, fontWeight: 800, lineHeight: 1.55, color: theme.ink }}>
              {item.a}
            </div>
          </div>
        </Enter>
      )}
    </div>
  );
};
