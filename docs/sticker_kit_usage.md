# Canva-Style Animated Sticker & Hand-Drawn Arrow Kit (`remotion/src/lib/stickers/`)

Reusable, zero-extra-dependency Remotion 4.x component library calibrated to the Visual DNA extracted from `~/storage/shared/Download/refs/` (`config/visual_dna_profile.json`).

- **Import Surface:** `import { HandDrawnArrow, StickyNoteSticker, ... } from "../lib";` (or `"../lib/stickers"`).
- **Showcase Composition:** `StickerKitShowcase` (`300f @ 30fps`, `720x900` 4:5) registered in `remotion/src/Root.jsx`.
- **Engineering Guarantees:** Deterministic Mulberry32 PRNG (`pathMath.js`), clamped Bezier/Spring curves, zero `Math.random()`, zero CSS `@keyframes`/`transition`, zero heavy `blur()`, zero `scaleX` text stretching, zero emojis, and RTL Arabic `CairoLocal` + BiDi `<Ltr>` compatibility.

---

## 1. Component Reference

| Component | Module | Purpose | Key Props |
| --- | --- | --- | --- |
| `StickerMotion` | `CanvaMotion.jsx` | Canva entrance/idle/exit wrapper | `entrance` (`pop`, `rise`, `tumble`, `stomp`, `slideLeft`, `slideRight`, `none`), `idle` (`none`, `breathe`, `float`, `wiggle`, `boil`), `delay`, `exitFrame`, `tiltDeg`, `boilFps`, `seed` |
| `HandDrawnArrow` | `HandDrawnArrows.jsx` | Progressive ink-drawn connector arrow | `x1, y1, x2, y2`, `variant` (`curved`, `sCurve`, `loop`, `elbow`, `double`), `arrowStyle` (`open_v`, `filled_sketch`, `double_chevron`), `curveOffset`, `doubleStroke`, `boil`, `label`, `labelRtl`, `delay`, `drawDuration` |
| `HandDrawnUnderline` | `HandDrawnArrows.jsx` | Animated marker underline (RTL/LTR) | `width, height`, `variant` (`single`, `double`, `wave`, `brush`), `color`, `rtl`, `delay`, `drawDuration` |
| `HandDrawnCircle` | `HandDrawnArrows.jsx` | Overlapping marker oval callout | `width, height`, `color`, `strokeWidth`, `doubleStroke`, `delay`, `drawDuration` |
| `HighlighterSwipe` | `HandDrawnArrows.jsx` | Translucent marker wipe behind text | `color`, `rtl`, `skewDeg`, `delay`, `duration`, `children` |
| `DoodleBracket` | `HandDrawnArrows.jsx` | Curly hand-drawn grouping brace | `height, width`, `side` (`right`, `left`), `color`, `delay`, `drawDuration` |
| `TapeSticker` | `CanvaStickers.jsx` | Torn-edge masking/washi tape strip | `width, height`, `color`, `rotateDeg`, `delay`, `entrance` |
| `StickyNoteSticker` | `CanvaStickers.jsx` | Folded-corner sticky note + optional tape | `title`, `palette` (`sunburst`, `modernLight`, `violetPop`, `skyUi`, `coralAlert`, `mintDark`), `showTape`, `rotateDeg`, `rtl`, `delay` |
| `BurstBadgeSticker` | `CanvaStickers.jsx` | Multi-point scalloped starburst seal | `label`, `sublabel`, `size`, `points`, `bg`, `spinSpeed`, `delay` |
| `SpeechBubbleSticker` | `CanvaStickers.jsx` | Crisp comic/explainer bubble with tail | `tail` (`bottom-right`, `bottom-left`, `top-right`, `top-left`), `accentBadge`, `maxWidth`, `rtl`, `delay` |
| `StampSticker` | `CanvaStickers.jsx` | Rubber stamp (`stomp` + damped shake) | `text`, `subtext`, `color`, `icon`, `rotateDeg`, `delay` |
| `SparkleCluster` | `CanvaStickers.jsx` | Window-gated accent burst doodles | `triggerFrame`, `durationFrames`, `variant` (`sparkles`, `accentRays`, `confetti`), `count`, `radius` |
| `ReactionSticker` | `CanvaStickers.jsx` | Die-cut reaction icon badge (no emojis) | `type` (`check`, `cross`, `idea`, `fire`, `alert`, `heart`, `zap`, `star`), `size`, `idle`, `delay` |
| `StickerPillTag` | `CanvaStickers.jsx` | Tilted die-cut pill badge | `label`, `icon`, `bg`, `rotateDeg`, `idle`, `rtl`, `delay` |
| `PointerTapSticker` | `CanvaStickers.jsx` | Hand-drawn cursor + tap ripple ring | `tapFrame`, `delay`, `color`, `size` |

---

## 2. Arabic RTL Lesson / Explainer Snippet

```jsx
import {
  HandDrawnArrow,
  HandDrawnUnderline,
  HighlighterSwipe,
  StickyNoteSticker,
  StampSticker,
  Ltr,
} from "../lib";

// Inside a Remotion Scene (Arabic RTL + BiDi-safe English tokens)
<div dir="rtl" lang="ar">
  <h2>
    أتمتة تقارير{" "}
    <HighlighterSwipe color="#FEF08A" delay={8} rtl>
      بايثون
    </HighlighterSwipe>{" "}
    بدون أخطاء
  </h2>
  <HandDrawnUnderline width={220} variant="double" color="#F59E0B" delay={12} rtl />

  <StickyNoteSticker title="تذكير مهم" palette="sunburst" delay={18}>
    استخدم <Ltr accent="#B45309">timeout=5</Ltr> دائماً مع طلبات الشبكة.
  </StickyNoteSticker>

  <HandDrawnArrow
    x1={520} y1={40} x2={140} y2={120}
    variant="loop"
    color="#4F46E5"
    label="الخطوة التالية"
    delay={28}
  />

  <StampSticker text="مُعتمد" subtext="QC PASSED" color="#059669" delay={48} />
</div>
```

---

## 3. SaaS Ad Callout & Payoff Snippet

```jsx
import {
  BurstBadgeSticker,
  HandDrawnCircle,
  PointerTapSticker,
  ReactionSticker,
  SparkleCluster,
  SpeechBubbleSticker,
} from "../lib/stickers";

<div style={{ position: "relative" }}>
  <SpeechBubbleSticker tail="bottom-right" accentBadge="أسرع 3×" delay={6}>
    الرد التلقائي على عملاء واتساب خلال ثانية واحدة!
  </SpeechBubbleSticker>

  <BurstBadgeSticker label="عرض خاص" sublabel="-40%" bg="#4F46E5" spinSpeed={0.35} delay={16} />
  <ReactionSticker type="fire" idle="wiggle" delay={20} />
  <PointerTapSticker tapFrame={34} delay={18} color="#10B981" />
  <SparkleCluster triggerFrame={34} variant="confetti" color="#10B981" accent="#F59E0B" />
</div>
```
