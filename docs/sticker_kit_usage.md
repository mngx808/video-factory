# Canva-Style Animated Sticker, Visual-DNA & Audio Kit (`remotion/src/lib/`)

Reusable, zero-extra-dependency Remotion 4.x component and asset library calibrated to the Visual DNA v2.0 extracted from all 10 unique reference videos in `~/storage/shared/Download/refs/` (`config/visual_dna_profile.json`).

- **Import Surface:** `import { HandDrawnArrow, StickyNoteSticker, GuideOrbTrail, AnimatedSticker, SfxCue, MusicBed, ... } from "../lib";` (or `"../lib/stickers"`).
- **Showcase Composition:** `StickerKitShowcase` (`300f @ 30fps`, `720x900` 4:5) registered in `remotion/src/Root.jsx`.
- **Engineering Guarantees:** Deterministic Mulberry32 PRNG (`pathMath.js`), clamped Bezier/Spring curves, zero `Math.random()`, zero CSS `@keyframes`/`transition`, zero heavy `blur()`, zero `scaleX` text stretching, zero hooks inside `.map()`, zero emojis, and RTL Arabic `CairoLocal` + BiDi `<Ltr>` compatibility.

---

## 1. Procedural Canva Stickers (`CanvaStickers.jsx` — 17 Components)

| Component | Purpose | Key Props |
| --- | --- | --- |
| `TapeSticker` | Torn-edge masking/washi tape strip | `width, height, color, rotateDeg, delay, entrance` |
| `StickyNoteSticker` | Folded-corner sticky note + optional tape | `title`, `palette` (9 palettes in `tokens.js`), `showTape, rotateDeg, rtl, delay` |
| `BurstBadgeSticker` | Multi-point scalloped starburst seal | `label, sublabel, size, points, bg, spinSpeed, delay` |
| `SpeechBubbleSticker` | Crisp comic/explainer bubble with tail | `tail` (`bottom-right`, `bottom-left`, `top-right`, `top-left`), `accentBadge, maxWidth, rtl, delay` |
| `StampSticker` | Rubber stamp (`stomp` + damped shake) | `text, subtext, color, icon, rotateDeg, delay` |
| `SparkleCluster` | Window-gated accent burst doodles | `triggerFrame, durationFrames, variant` (`sparkles`, `accentRays`, `confetti`), `count, radius` |
| `ReactionSticker` | Die-cut reaction icon badge (no emojis) | `type` (`check`, `cross`, `idea`, `fire`, `alert`, `heart`, `zap`, `star`), `size, idle, delay` |
| `StickerPillTag` | Tilted die-cut pill badge | `label, icon, bg, rotateDeg, idle, rtl, delay` |
| `PointerTapSticker` | Hand-drawn cursor + tap ripple ring | `tapFrame, delay, color, size` |
| `RibbonBannerSticker` | Angled Canva promo/section ribbon with folded tails | `text, subtext, palette, bg, rotateDeg, rtl, delay` |
| `PriceTagSticker` | Tilted offer tag with eyelet hole & struck old price | `value, label, oldValue, palette, rotateDeg, rtl, delay` |
| `ProgressRingSticker` | Animated SVG radial donut ring + count-up `%` | `percent, label, size, color, delay, duration, rtl` |
| `ChecklistCardSticker` | Crisp bordered checklist card with staggered rows | `title, items, palette, delay, stagger, rtl` |
| `CountdownBadgeSticker` | Live ticking urgency/quiz countdown pill (`00:04`) | `seconds, label, palette, delay, rtl` |
| `MetricPopCard` | Pop-out KPI card with animated SVG mini-sparkline | `label, value, delta, positive, sparkline, palette, delay, rtl` |
| `QuoteCardSticker` | Testimonial/insight card with quotation badge | `quote, author, role, palette, rotateDeg, delay, rtl` |
| `NotificationToastSticker` | Floating WhatsApp/SaaS notification banner + unread badge | `appName, title, message, time, badgeCount, accentColor, delay, rtl` |

## 2. Hand-Drawn RoughJS & Marker Tools (`HandDrawnArrows.jsx` & `CanvaMotion.jsx`)

| Component | Module | Purpose | Key Props |
| --- | --- | --- | --- |
| `StickerMotion` | `CanvaMotion.jsx` | Canva entrance/idle/exit wrapper | `entrance` (`pop`, `rise`, `tumble`, `stomp`, `slideLeft`, `slideRight`, `none`), `idle` (`none`, `breathe`, `float`, `wiggle`, `boil`), `delay, exitFrame, tiltDeg, seed` |
| `HandDrawnArrow` | `HandDrawnArrows.jsx` | Progressive ink-drawn connector arrow | `x1, y1, x2, y2`, `variant` (`curved`, `sCurve`, `loop`, `elbow`, `double`), `arrowStyle`, `label, rtl, delay, drawDuration` |
| `HandDrawnUnderline` | `HandDrawnArrows.jsx` | Animated marker underline (RTL/LTR) | `width, height`, `variant` (`single`, `double`, `wave`, `brush`), `color, rtl, delay, drawDuration` |
| `HandDrawnCircle` | `HandDrawnArrows.jsx` | Overlapping marker oval callout | `width, height, color, strokeWidth, doubleStroke, delay, drawDuration` |
| `HighlighterSwipe` | `HandDrawnArrows.jsx` | Translucent marker wipe behind text | `color, rtl, skewDeg, delay, duration, children` |
| `DoodleBracket` | `HandDrawnArrows.jsx` | Curly hand-drawn grouping brace | `height, width, side, color, delay, drawDuration` |

## 3. Deep-Pass Visual-DNA Primitives (`VisualDnaPrimitives.jsx` — 6 Components)

| Component | Inspired By | Purpose | Key Props |
| --- | --- | --- | --- |
| `GuideOrbTrail` | Refs 7 & 10 | Traveling comet sphere with tapered SVG tail | `waypoints, startFrame, durationFrames, color, trailColor, orbSize` |
| `IsometricUiStack` | Refs 9 & 10 | Exploded 3D-tilted translucent UI stack | `layers, delay, stagger, tiltX, tiltZ, spreadY` |
| `NetworkHubGrid` | Ref 10 | 3D perspective floor grid + hub + animated beams | `hubLabel, nodes, accentColor, dark, delay` |
| `HandTapGesture` | Ref 9 | Stylized translucent outlined hand tap + ripple | `x, y, tapFrame, delay, color, size` |
| `AvatarRailBadge` | Refs 7 & 9 | Circular team/customer avatar rail + online dot | `avatars, orientation, delay, stagger, accentColor` |
| `CircularSpotlightLoupe` | Ref 8 | Circular callout magnifier ring + label pill | `x, y, radius, label, color, delay, pulse, rtl` |

## 4. Curated Lottie Sticker Library (`176` Stickers in `remotion/public/stickers/`)

Use `<AnimatedSticker name="..." size={84} entrance="pop" delay={12} />` or query `STICKER_CATEGORIES` / `getStickersByCategory(cat)` (`CanvaMotionKit.jsx`). Machine-readable metadata is stored in `remotion/public/stickers/catalog.json`.

| Category | Count | Sample Sticker IDs (see `catalog.json` / `CanvaMotionKit.jsx` for full list) |
| --- | --- | --- |
| `education` | `24` | `lightbulb`, `books`, `graduation_cap`, `pencil`, `writing_hand`, `brain`, `magnifying_glass`, `laptop`, `bar_chart`, `alarm_clock`, `hourglass`, `question_mark`, `nerd`, `monocle`, `owl`, `globe_africa` |
| `tech_ai` | `26` | `robot`, `gear`, `zap`, `rocket`, `flying_saucer`, `electric_plug`, `battery_full`, `hammer_wrench`, `locked`, `broken_chain`, `magic_wand`, `crystal_ball`, `camera`, `cloud_lightning` |
| `business_money` | `27` | `money_wings`, `money_face`, `coin`, `treasure`, `gem`, `chart_up`, `chart_down`, `balance_scale`, `shopping_cart`, `package_box`, `megaphone`, `target`, `handshake`, `trophy`, `crown` |
| `reactions` | `53` | `clap`, `thumbs_up`, `thumbs_down`, `thinking`, `mind_blown`, `fire`, `hundred`, `eyes`, `muscle`, `wave`, `victory`, `snap_fingers`, `heart_hands`, `smile`, `sunglasses`, `salute`, `red_heart` |
| `alerts_ui` | `22` | `bell`, `police_light`, `exclamation`, `double_exclamation`, `check_mark`, `cross_mark`, `warning`, `stop_sign`, `sos_badge`, `new_badge`, `free_badge`, `up_badge`, `ok_badge`, `bomb` |
| `celebration` | `24` | `party_popper`, `partying_face`, `confetti_ball`, `sparkles`, `star`, `glowing_star`, `fireworks`, `balloon`, `wrapped_gift`, `disco_ball`, `sparkling_heart`, `comet`, `rainbow`, `musical_notes` |

## 5. Studio Palettes (`tokens.js` — 9 Clusters)

`modernLight`, `mintDark` (Ref 1), `violetPop` (Refs 3 & 7), `sunburst`, `coralAlert`, `skyUi` (Refs 2 & 5), `cobaltMesh` (Ref 8), `larkPrism` (Ref 9), `stakeCoral` (Ref 10).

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
