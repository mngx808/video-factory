import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import {
  AnimatedSticker,
  FONT_AR,
  LIGHT_THEME,
  LightCanvas,
  Ltr,
  MusicBed,
  SceneStage,
  SfxCue,
  SurfaceCard,
  UniversalChrome,
} from "../lib";
import {
  BurstBadgeSticker,
  DoodleBracket,
  GuideOrbTrail,
  HandDrawnArrow,
  HandDrawnCircle,
  HandDrawnUnderline,
  HandTapGesture,
  HighlighterSwipe,
  MetricPopCard,
  NotificationToastSticker,
  PointerTapSticker,
  ReactionSticker,
  RibbonBannerSticker,
  SparkleCluster,
  SpeechBubbleSticker,
  StampSticker,
  StickerPillTag,
  StickyNoteSticker,
  TapeSticker,
} from "../lib/stickers";

const TOTAL_FRAMES = 300; // 10s @ 30fps (5 x 2.0s visual beats)

const ShowcaseLayerOverlay = () => {
  const frame = useCurrentFrame();
  const noiseSvg = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)' opacity='0.3'/%3E%3C/svg%3E")`;

  return (
    <>
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background:
            "linear-gradient(180deg, rgba(79,70,229,0.04) 0%, transparent 28%, transparent 78%, rgba(15,23,42,0.06) 100%)",
        }}
      />
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          backgroundImage: noiseSvg,
          backgroundSize: "180px 180px",
          backgroundPosition: `${(frame * 5) % 180}px ${(frame * 7) % 180}px`,
          opacity: 0.03,
        }}
      />
    </>
  );
};

const ShowcaseOrbitalGeometry = () => {
  const frame = useCurrentFrame();
  const rot = (frame * 0.25) % 360;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      <svg
        width="720"
        height="900"
        viewBox="0 0 720 900"
        style={{ position: "absolute", inset: 0, opacity: 0.16 }}
      >
        <g transform={`rotate(${rot} 360 450)`}>
          <circle
            cx="360"
            cy="450"
            r="300"
            fill="none"
            stroke="#4F46E5"
            strokeWidth="1.5"
            strokeDasharray="8 14"
          />
          <circle
            cx="360"
            cy="450"
            r="390"
            fill="none"
            stroke="#10B981"
            strokeWidth="1.2"
            strokeDasharray="4 12"
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/**
 * Self-contained 10s (300f @ 30fps, 720x900 4:5) showcase exercising the Canva-Style
 * Animated Sticker & Hand-Drawn Arrow Kit across 5 Visual-DNA-paced 2s beats.
 */
export const StickerKitShowcase = () => {
  const frame = useCurrentFrame();
  const beat = Math.min(4, Math.floor(frame / 60));
  const mood =
    beat === 0
      ? "hook_excited"
      : beat === 1
      ? "concept_thinking"
      : beat === 2
      ? "aha_surprised"
      : beat === 3
      ? "warning_pitfall"
      : "quiz_challenge";

  return (
    <AbsoluteFill>
      {/* Audio Layer: seamless VO-safe music bed + beat-synced SFX cues */}
      <MusicBed
        name="canva_playful_bounce"
        volume={0.1}
        fadeInFrames={18}
        fadeOutFrames={24}
        totalFrames={TOTAL_FRAMES}
      />
      <SfxCue name="whoosh_fast" at={4} leadFrames={2} volume={0.16} />
      <SfxCue name="pop_bubble" at={36} leadFrames={2} volume={0.17} />
      <SfxCue name="notify_whatsapp" at={122} leadFrames={2} volume={0.17} />
      <SfxCue name="ui_confirm_1" at={152} leadFrames={2} volume={0.18} />
      <SfxCue name="stamp_thud" at={205} leadFrames={2} volume={0.18} />
      <SfxCue name="confetti_pop" at={210} leadFrames={2} volume={0.17} />

      {/* Layers 1 & 2: Modern Light animated dot-grid + orbital depth arcs */}
      <LightCanvas mood={mood} dotSpeed={0.32} />
      <ShowcaseOrbitalGeometry />
      <GuideOrbTrail
        waypoints={[
          { x: 640, y: 150 },
          { x: 110, y: 310 },
          { x: 590, y: 510 },
          { x: 140, y: 740 },
        ]}
        startFrame={6}
        durationFrames={270}
        color="#F45D5D"
        trailColor="#FCA5A5"
      />

      <UniversalChrome
        mood={mood}
        lessonLabel="مكتبة الملصقات والصوتيات"
        sectionTitle="Canva Sticker & Audio Kit v2"
        footerLabel="Visual DNA v2 · 85 Lottie · 95 SFX · 8 Beds"
        sceneNum={beat + 1}
        totalScenes={5}
        globalFrame={frame}
        totalFrames={TOTAL_FRAMES}
        fps={30}
      />

      <SceneStage gap={12} top={78} bottom={66}>
        {/* Headline with RTL HighlighterSwipe + HandDrawnUnderline */}
        <SurfaceCard padding="14px 18px" borderAccent="#4F46E544">
          <div
            dir="rtl"
            lang="ar"
            style={{
              fontFamily: FONT_AR,
              textAlign: "right",
              display: "flex",
              flexDirection: "column",
              gap: 6,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <StickerPillTag
                label="إيقاع بصري كل ثانيتين"
                icon="zap"
                bg="#4F46E5"
                delay={2}
                idle="boil"
                rotateDeg={-2}
              />
              <ReactionSticker type="idea" size={46} delay={6} idle="wiggle" rotateDeg={8} />
            </div>

            <div
              style={{
                fontSize: 25,
                fontWeight: 900,
                color: LIGHT_THEME.textPrimary,
                lineHeight: 1.35,
              }}
            >
              ملصقات{" "}
              <HighlighterSwipe color="#FEF08A" delay={10} duration={14} rtl>
                حركية جاهزة
              </HighlighterSwipe>{" "}
              وأسهم مرسومة يدوياً
            </div>

            <div style={{ display: "flex", justifyContent: "flex-start" }}>
              <HandDrawnUnderline
                width={250}
                height={18}
                variant="double"
                color="#F59E0B"
                delay={14}
                drawDuration={16}
                rtl
              />
            </div>
          </div>
        </SurfaceCard>

        {/* Beat 1 & 2 (0-120f): Sticky Note + Tape + Speech Bubble + Hand-Drawn Arrows */}
        <Sequence from={0} durationInFrames={130} layout="none">
          <div style={{ position: "relative", height: 270 }}>
            <div style={{ position: "absolute", right: 4, top: 14 }}>
              <StickyNoteSticker
                title="قاعدة التفاعل الأولى"
                palette="sunburst"
                width={275}
                rotateDeg={-2.2}
                delay={16}
                exitFrame={118}
              >
                استخدم <Ltr accent="#B45309">StickyNote</Ltr> مع شريط لاصق لجذب العين فوراً.
              </StickyNoteSticker>
            </div>

            <div style={{ position: "absolute", left: 6, top: 88 }}>
              <SpeechBubbleSticker
                tail="bottom-right"
                accentBadge="شرح سريع"
                accentColor="#0284C7"
                maxWidth={270}
                delay={36}
                exitFrame={118}
              >
                أسهم متدرجة الرسم تتبع اتجاه القراءة <Ltr accent="#0284C7">RTL</Ltr> بدقة.
              </SpeechBubbleSticker>
            </div>

            <div style={{ position: "absolute", left: 12, top: 4 }}>
              <AnimatedSticker name="rocket" size={64} delay={18} exitFrame={118} entrance="tumble" />
            </div>

            <div style={{ position: "absolute", right: 20, top: 196 }}>
              <RibbonBannerSticker
                text="مكتبة كانفا متكاملة"
                subtext="v2.0"
                palette="larkPrism"
                delay={54}
                exitFrame={118}
              />
            </div>

            <div style={{ position: "absolute", left: 165, top: 6, width: 220 }}>
              <HandDrawnArrow
                x1={190}
                y1={28}
                x2={22}
                y2={84}
                variant="loop"
                curveOffset={-36}
                color="#4F46E5"
                strokeWidth={4}
                delay={28}
                drawDuration={20}
                label="ربط الفكرة"
                width={220}
                height={110}
              />
            </div>
          </div>
        </Sequence>

        {/* Beat 3 (120-210f): KPI Circle + DoodleBracket + BurstBadge + PointerTap */}
        <Sequence from={118} durationInFrames={182} layout="none">
          <SurfaceCard padding="14px 16px" borderAccent="#10B98155">
            <div
              dir="rtl"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <DoodleBracket height={106} width={28} side="right" color="#059669" delay={6} />
                <div style={{ display: "flex", flexDirection: "column", gap: 6, fontFamily: FONT_AR }}>
                  <span style={{ fontSize: 15, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>
                    عناصر تفاعلية عالية التباين:
                  </span>
                  <span style={{ fontSize: 13.5, fontWeight: 700, color: LIGHT_THEME.textSecondary }}>
                    حواف واضحة + ظلال صلبة + وقفات قراءة
                  </span>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <ReactionSticker type="check" size={38} delay={16} idle="none" rotateDeg={-4} />
                    <ReactionSticker type="fire" size={38} delay={22} idle="wiggle" rotateDeg={5} />
                    <ReactionSticker type="star" size={38} delay={28} idle="breathe" rotateDeg={-3} />
                  </div>
                </div>
              </div>

              <div style={{ position: "relative", width: 170, height: 105, flexShrink: 0 }}>
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Ltr accent="#EF4444" bg="#FEF2F2" style={{ fontSize: 24, padding: "4px 14px" }}>
                    +240%
                  </Ltr>
                </div>
                <HandDrawnCircle
                  width={170}
                  height={105}
                  color="#EF4444"
                  strokeWidth={4}
                  delay={14}
                  drawDuration={20}
                />
                <div style={{ position: "absolute", right: 12, bottom: -6 }}>
                  <PointerTapSticker tapFrame={34} delay={18} color="#4F46E5" size={38} />
                </div>
              </div>
            </div>
          </SurfaceCard>
          <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, marginTop: 10 }}>
            <NotificationToastSticker
              appName="WhatsApp Bot"
              title="رد فوري على العميل"
              message="تم تأكيد الطلب تلقائياً"
              badgeCount={3}
              delay={12}
              exitFrame={74}
            />
            <MetricPopCard
              label="سرعة الاستجابة"
              value="0.8s"
              delta="+92%"
              palette="stakeCoral"
              delay={20}
              exitFrame={74}
            />
            <HandTapGesture x={28} y={14} tapFrame={38} delay={16} color="#4F46E5" size={46} />
          </div>
        </Sequence>

        {/* Beat 4 & 5 (175-300f): Curved/S-Curve Arrows + Burst Badge + Stamp + Sparkles + Tape */}
        <Sequence from={175} durationInFrames={125} layout="none">
          <div style={{ position: "relative", height: 230 }}>
            <HandDrawnArrow
              x1={560}
              y1={30}
              x2={120}
              y2={135}
              variant="sCurve"
              curveOffset={-48}
              color="#0284C7"
              strokeWidth={4.2}
              arrowStyle="filled_sketch"
              delay={4}
              drawDuration={20}
              label="مسار التحويل"
              width={650}
              height={170}
            />

            <div style={{ position: "absolute", right: 8, bottom: 8 }}>
              <BurstBadgeSticker
                label="الأكثر وضوحاً"
                sublabel="4:5 PRO"
                size={122}
                bg="#4F46E5"
                delay={14}
                spinSpeed={0.35}
              />
            </div>

            <div style={{ position: "absolute", left: 16, bottom: 18 }}>
              <StampSticker
                text="جاهز للإنتاج"
                subtext="READY · CI"
                color="#059669"
                icon="check"
                rotateDeg={-7}
                delay={30}
              />
              <div style={{ position: "absolute", left: 14, top: -38 }}>
                <SparkleCluster
                  triggerFrame={32}
                  durationFrames={28}
                  variant="confetti"
                  radius={62}
                  color="#10B981"
                  accent="#F59E0B"
                />
              </div>
            </div>

            <div style={{ position: "absolute", left: 250, bottom: 48 }}>
              <TapeSticker width={96} height={24} color="#BAE6FD" rotateDeg={5} delay={22} />
            </div>
          </div>
        </Sequence>
      </SceneStage>

      {/* Layers 4 & 5: Studio light grade + subtle grain */}
      <ShowcaseLayerOverlay />
    </AbsoluteFill>
  );
};
