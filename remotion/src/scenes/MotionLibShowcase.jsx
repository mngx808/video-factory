import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import {
  LIGHT_THEME,
  Ltr,
  LightCanvas,
  SceneStage,
  UniversalChrome,
  HeroHeader,
  AnimatedFlowDiagram,
  LiveCodePanel,
  LiveOutputPanel,
  SplitCompare,
  CalloutBanner,
  useBeatIndex,
} from "../lib";

const S = LIGHT_THEME.syntax;
const TOTAL_FRAMES = 240;

/**
 * Self-contained 10-second showcase composition exercising the universal v4_modern_light library.
 */
export const MotionLibShowcase = () => {
  const frame = useCurrentFrame();
  const beat = useBeatIndex(TOTAL_FRAMES, 3);
  const mood = beat === 0 ? "hook_excited" : beat === 1 ? "aha_surprised" : "concept_thinking";

  const codeLines = [
    [
      { t: "import ", c: S.keyword, b: true },
      { t: "requests", c: S.plain },
    ],
    [
      { t: "res = ", c: S.plain },
      { t: "requests", c: S.plain },
      { t: ".", c: S.plain },
      { t: "get", c: S.func, b: true },
      { t: "(url, timeout=", c: S.plain },
      { t: "5", c: S.param },
      { t: ")", c: S.plain },
    ],
    [
      { t: "print", c: S.func },
      { t: "(res.", c: S.plain },
      { t: "json", c: S.func },
      { t: "()[", c: S.plain },
      { t: '"age"', c: S.string },
      { t: "])", c: S.plain },
    ],
  ];

  const outputRows = [
    { t: "$ python3 fetch_age.py", c: "#94A3B8" },
    { t: "HTTP 200 OK · JSON parsed cleanly", c: "#38BDF8" },
    { t: "-> age = 32 (Solid Automation!)", c: "#34D399", b: true },
  ];

  return (
    <AbsoluteFill>
      <LightCanvas mood={mood} />
      <UniversalChrome
        mood={mood}
        lessonLabel="مكتبة الرسوميات"
        sectionTitle="Motion Graphics Library v1"
        footerLabel="v4_modern_light · Universal Library Showcase"
        sceneNum={beat + 1}
        totalScenes={3}
        globalFrame={frame}
        totalFrames={TOTAL_FRAMES}
        fps={24}
      />

      <SceneStage gap={11}>
        <HeroHeader
          mood={mood}
          badge="Universal v4_modern_light Library"
          title="مكوّنات بايثون التفاعلية · جاهزة لكل الدروس"
          subtitle={
            <>
              تدفق <Ltr accent="#4F46E5">SVG</Ltr> + كود <Ltr accent="#059669">LiveCodePanel</Ltr> + مقارنة ثنائية{" "}
              <Ltr accent="#0284C7">SplitCompare</Ltr>
            </>
          }
        />

        <AnimatedFlowDiagram
          leftNode={{ icon: "🐍", title: "Python", subtitle: "العميل", color: "#4F46E5" }}
          rightNode={{ icon: "🌐", title: "API", subtitle: "الخادم", color: "#D97706" }}
          forwardLabel="requests.get(url)"
          returnLabel="response.json()"
          activeStage={beat === 0 ? 0 : 2}
        />

        <LiveCodePanel
          filename="fetch_age.py"
          lines={codeLines}
          charsPerFrame={1.8}
          startFrame={8}
          accent="#059669"
          fontSize={13}
        />

        <LiveOutputPanel
          title="TERMINAL · PYTHON 3"
          badge="200 OK"
          accent="#059669"
          rows={outputRows}
          startFrame={45}
          revealIntervalFrames={18}
          fontSize={12.5}
        />

        <SplitCompare
          delay={16}
          left={{
            badge: "✖ كود هش",
            title: "بدون حماية",
            accent: "#DC2626",
            bg: "#FEF2F2",
            items: ["يتجمّد عند انقطاع الشبكة", "ينهار عند غياب البيانات"],
          }}
          right={{
            badge: "✓ كود صلب",
            title: "بأسلوب المحترفين",
            accent: "#059669",
            bg: "#ECFDF5",
            items: ["timeout=5 + try/except", "فحص القيم بـ is None"],
          }}
        />

        <CalloutBanner
          icon="🚀"
          title="جاهز للتوليد والإنتاج عبر GitHub Actions"
          pill={<Ltr accent="#4F46E5" bg="#FFFFFF">mngx808/video-factory</Ltr>}
          accent="#4F46E5"
          bg="#EEF2FF"
          delay={24}
        />
      </SceneStage>
    </AbsoluteFill>
  );
};
