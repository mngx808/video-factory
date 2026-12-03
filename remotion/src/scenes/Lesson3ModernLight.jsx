import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import {
  LIGHT_THEME,
  MOOD_PALETTES,
  SPRING_CFG,
  FONT_AR,
  FONT_MONO,
  Ltr,
  LightCanvas,
  SceneSpringStage,
  TopAndBottomChrome,
  HeroTitle,
  SurfaceCard,
  LiveCodePanel,
  LiveOutputPanel,
} from "../components/MasterLightUI";
import timings from "../timings.json";

const S = LIGHT_THEME.syntax;
const TOTAL_SCENES = 9;

// =========================================================================
// SCENE 1: HOOK & RESTAURANT ANALOGY (Animated SVG Data Flow)
// =========================================================================
const Scene1RestaurantFlow = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = MOOD_PALETTES.hook_excited;

  const progress = frame / Math.max(1, duration);
  const activeStage = progress < 0.25 ? 0 : progress < 0.5 ? 1 : progress < 0.75 ? 2 : 3;
  const dashOffset = -(frame * 2.2) % 24;
  const packetX = interpolate((frame % 48) / 48, [0, 1], [110, 510]);
  const returnX = interpolate((frame % 48) / 48, [0, 1], [510, 110]);
  const badgeP = spring({ frame: frame - Math.floor(duration * 0.52), fps, config: SPRING_CFG });

  const stages = [
    { icon: "👤", ar: "العميل (كود بايثون)", en: "Client", col: "#4F46E5" },
    { icon: "🤵", ar: "النادل (مرسل الطلب)", en: "requests.get(url)", col: "#0284C7" },
    { icon: "🍳", ar: "المطبخ (الخادم)", en: "api.agify.io/?name=mohamed", col: "#D97706" },
    { icon: "🍽️", ar: "الوجبة الجاهزة", en: "response.json() -> data['age']", col: "#059669" },
  ];

  return (
    <AbsoluteFill>
      <LightCanvas mood="hook_excited" />
      <TopAndBottomChrome
        mood="hook_excited"
        sectionTitle="الـ APIs و JSON (تشبيه المطعم)"
        sceneNum={1}
        totalScenes={TOTAL_SCENES}
        globalFrame={from + frame}
        totalFrames={timings.totalFrames}
        fps={timings.fps}
      />
      <SceneSpringStage>
        <HeroTitle
          badge="الدرس 3 · ربط بايثون بالعالم الخارجي"
          title="الدرس 3: الـ APIs و JSON وبناء الكود الصلب"
          subtitle={
            <>
              تخيّل الـ <Ltr accent="#4F46E5">API</Ltr> مثل المطعم تماماً: نرسل طلباً عبر{" "}
              <Ltr accent="#0284C7">requests.get</Ltr> ونستلم وجبة بيانات <Ltr accent="#059669">JSON</Ltr> جاهزة!
            </>
          }
          accent={p.accent}
          badgeBg={p.badgeBg}
        />

        {/* Animated SVG Restaurant Data Flow */}
        <SurfaceCard borderAccent={`${p.accent}44`} padding="12px 14px">
          <svg viewBox="0 0 620 205" style={{ width: "100%", height: 196, display: "block" }}>
            <path
              d="M 105 64 L 515 64"
              stroke="#4F46E5"
              strokeWidth="4"
              strokeDasharray="8 6"
              strokeDashoffset={dashOffset}
              fill="none"
            />
            <polygon points="515,56 530,64 515,72" fill="#4F46E5" />
            <circle cx={packetX} cy="64" r="7" fill="#0284C7" />

            <rect x="215" y="16" width="190" height="32" rx="10" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.8" />
            <text x="310" y="37" textAnchor="middle" fontFamily="Liberation Mono, monospace" fontSize="13.5" fontWeight="700" fill="#0369A1">
              requests.get(url)
            </text>

            <path
              d="M 515 144 L 105 144"
              stroke="#059669"
              strokeWidth="4"
              strokeDasharray="8 6"
              strokeDashoffset={dashOffset}
              fill="none"
            />
            <polygon points="105,136 90,144 105,152" fill="#059669" />
            <circle cx={returnX} cy="144" r="7" fill="#059669" />

            <rect x="195" y="158" width="230" height="34" rx="10" fill="#D1FAE5" stroke="#059669" strokeWidth="1.8" />
            <text x="310" y="180" textAnchor="middle" fontFamily="Liberation Mono, monospace" fontSize="13.2" fontWeight="700" fill="#065F46">
              {"{\"age\": 32} -> data['age']"}
            </text>

            <rect
              x="12"
              y="44"
              width="96"
              height="118"
              rx="18"
              fill={activeStage === 0 ? "#EEF2FF" : "#FFFFFF"}
              stroke="#4F46E5"
              strokeWidth={activeStage === 0 ? "3" : "2"}
            />
            <text x="60" y="88" textAnchor="middle" fontSize="28">🐍</text>
            <text x="60" y="118" textAnchor="middle" fontFamily="Liberation Mono, monospace" fontSize="13" fontWeight="700" fill="#312E81">Client</text>
            <text x="60" y="140" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="13" fontWeight="700" fill="#4F46E5">العميل</text>

            <rect
              x="512"
              y="44"
              width="98"
              height="118"
              rx="18"
              fill={activeStage === 2 ? "#FEF3C7" : "#FFFFFF"}
              stroke="#D97706"
              strokeWidth={activeStage === 2 ? "3" : "2"}
            />
            <text x="561" y="88" textAnchor="middle" fontSize="28">🌐</text>
            <text x="561" y="116" textAnchor="middle" fontFamily="Liberation Mono, monospace" fontSize="12" fontWeight="700" fill="#92400E">agify.io</text>
            <text x="561" y="140" textAnchor="middle" fontFamily="CairoLocal, sans-serif" fontSize="13" fontWeight="700" fill="#B45309">المطبخ API</text>
          </svg>
        </SurfaceCard>

        <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, fontFamily: FONT_AR }}>
          {stages.map((st, idx) => {
            const isNow = activeStage === idx;
            const stP = spring({ frame: frame - (8 + idx * 14), fps, config: SPRING_CFG });
            return (
              <SurfaceCard
                key={idx}
                padding="11px 13px"
                borderAccent={isNow ? st.col : LIGHT_THEME.cardBorder}
                bg={isNow ? `${st.col}12` : "#FFFFFF"}
                style={{
                  transform: `translateY(${interpolate(stP, [0, 1], [16, 0])}px) scale(${isNow ? 1.02 : 1})`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                  <span style={{ fontSize: 19 }}>{st.icon}</span>
                  <span style={{ fontSize: 15, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>{st.ar}</span>
                </div>
                <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 12, fontWeight: 700, color: st.col, background: "#FFFFFF", border: `1px solid ${st.col}44`, borderRadius: 8, padding: "4px 8px" }}>
                  {st.en}
                </div>
              </SurfaceCard>
            );
          })}
        </div>

        <SurfaceCard
          borderAccent="#059669"
          bg="#ECFDF5"
          padding="10px 14px"
          style={{
            transform: `translateY(${interpolate(badgeP, [0, 1], [14, 0])}px)`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 14.5, fontWeight: 900, color: "#065F46" }}>
            رابط الاختبار العملي:
          </span>
          <Ltr accent="#059669" bg="#FFFFFF">https://api.agify.io/?name=mohamed</Ltr>
        </SurfaceCard>
      </SceneSpringStage>
      <Audio src={staticFile("audio/scene1.wav")} />
    </AbsoluteFill>
  );
};

// =========================================================================
// SCENE 2: JSON FORMAT & KEY:VALUE EXTRACTION
// =========================================================================
const Scene2JsonDict = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = MOOD_PALETTES.concept_thinking;
  const beat = Math.floor((frame / Math.max(1, duration)) * 3);
  const arrowP = spring({ frame: frame - Math.floor(duration * 0.35), fps, config: SPRING_CFG });
  const extractP = spring({ frame: frame - Math.floor(duration * 0.62), fps, config: SPRING_CFG });

  const kvRows = [
    { k: '"count"', v: "21540", desc: "عدد العينات في قاعدة البيانات", hi: beat === 0 },
    { k: '"name"', v: '"mohamed"', desc: "الاسم الذي أرسلناه في الرابط", hi: beat === 1 },
    { k: '"age"', v: "32", desc: "العمر المتوقع — القيمة المطلوبة!", hi: beat >= 2 },
  ];

  return (
    <AbsoluteFill>
      <LightCanvas mood="concept_thinking" />
      <TopAndBottomChrome
        mood="concept_thinking"
        sectionTitle="صيغة JSON واستخراج Key:Value"
        sceneNum={2}
        totalScenes={TOTAL_SCENES}
        globalFrame={from + frame}
        totalFrames={timings.totalFrames}
        fps={timings.fps}
      />
      <SceneSpringStage>
        <HeroTitle
          badge="لغة التطبيقات العالمية"
          title="كيف نقرأ رد الـ JSON كقاموس بايثون؟"
          subtitle={
            <>
              دالة <Ltr accent="#0284C7">response.json()</Ltr> تحوّل النص القادم من الخادم إلى{" "}
              <Ltr accent="#4F46E5">dict</Ltr> من أزواج <Ltr accent="#059669">Key:Value</Ltr>.
            </>
          }
          accent={p.accent}
          badgeBg={p.badgeBg}
        />

        <SurfaceCard borderAccent="#0284C755" bg="#0F172A" padding="14px 16px">
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontFamily: FONT_MONO, fontSize: 12, color: "#38BDF8", fontWeight: 700 }}>
            <span>RAW HTTP RESPONSE (JSON)</span>
            <span style={{ color: "#34D399" }}>200 OK</span>
          </div>
          <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 15.5, lineHeight: 1.7, color: "#F8FAFC" }}>
            <div>{"{"}</div>
            {kvRows.map((row, idx) => (
              <div
                key={idx}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "4px 10px",
                  margin: "3px 0",
                  borderRadius: 9,
                  background: row.hi ? "#0284C733" : "transparent",
                  borderLeft: row.hi ? "3px solid #38BDF8" : "3px solid transparent",
                }}
              >
                <span>
                  {"  "}
                  <span style={{ color: "#FBBF24", fontWeight: 700 }}>{row.k}</span>
                  <span style={{ color: "#94A3B8" }}>: </span>
                  <span style={{ color: idx === 2 ? "#34D399" : "#38BDF8", fontWeight: 700 }}>{row.v}</span>
                  {idx < 2 ? "," : ""}
                </span>
                <span dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 12.5, color: "#CBD5E1" }}>
                  {row.desc}
                </span>
              </div>
            ))}
            <div>{"}"}</div>
          </div>
        </SurfaceCard>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 10,
            transform: `scale(${interpolate(arrowP, [0, 1], [0.9, 1])})`,
          }}
        >
          <div style={{ background: "#E0F2FE", border: "2px solid #0284C7", borderRadius: 999, padding: "7px 18px", fontFamily: FONT_MONO, fontSize: 14.5, fontWeight: 900, color: "#0369A1" }}>
            ↓ data = response.json() ↓
          </div>
        </div>

        <SurfaceCard
          borderAccent="#059669"
          bg="#ECFDF5"
          padding="16px 18px"
          style={{ transform: `translateY(${interpolate(extractP, [0, 1], [18, 0])}px)` }}
        >
          <div dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 15, fontWeight: 700, color: "#065F46", marginBottom: 10 }}>
            استخراج القيمة مباشرة عبر المفتاح <Ltr accent="#059669" bg="#FFFFFF">"age"</Ltr>:
          </div>
          <div dir="ltr" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#0F172A", borderRadius: 14, padding: "14px 18px", fontFamily: FONT_MONO }}>
            <span style={{ fontSize: 18, color: "#F8FAFC", fontWeight: 700 }}>
              data[<span style={{ color: "#34D399" }}>"age"</span>]
            </span>
            <span style={{ fontSize: 18, color: "#94A3B8" }}>==&gt;</span>
            <span style={{ fontSize: 28, fontWeight: 900, color: "#34D399", background: "#05966933", padding: "3px 16px", borderRadius: 10, border: "1.5px solid #34D399" }}>
              32
            </span>
          </div>
        </SurfaceCard>
      </SceneSpringStage>
      <Audio src={staticFile("audio/scene2.wav")} />
    </AbsoluteFill>
  );
};

// =========================================================================
// SCENE 3: LIVE CODE TYPING + TERMINAL OUTPUT (32)
// =========================================================================
const Scene3FirstApiCall = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = MOOD_PALETTES.aha_surprised;

  const codeLines = [
    [{ t: "import ", c: S.keyword, b: true }, { t: "requests", c: S.func, b: true }],
    [
      { t: "url", c: S.plain },
      { t: " = ", c: S.keyword },
      { t: '"https://api.agify.io/?name=mohamed"', c: S.string },
    ],
    [
      { t: "response", c: S.plain },
      { t: " = ", c: S.keyword },
      { t: "requests", c: S.func },
      { t: ".", c: S.plain },
      { t: "get", c: S.func, b: true },
      { t: "(url, ", c: S.plain },
      { t: "timeout", c: S.param },
      { t: "=", c: S.keyword },
      { t: "5", c: S.param, b: true },
      { t: ")", c: S.plain },
    ],
    [
      { t: "data", c: S.plain },
      { t: " = ", c: S.keyword },
      { t: "response", c: S.plain },
      { t: ".", c: S.plain },
      { t: "json", c: S.func, b: true },
      { t: "()", c: S.plain },
    ],
    [
      { t: "print", c: S.func, b: true },
      { t: "(data[", c: S.plain },
      { t: '"age"', c: S.string, b: true },
      { t: "])", c: S.plain },
    ],
  ];

  const showOutput = frame > Math.floor(duration * 0.45);
  const outP = spring({ frame: frame - Math.floor(duration * 0.45), fps, config: SPRING_CFG });

  return (
    <AbsoluteFill>
      <LightCanvas mood="aha_surprised" />
      <TopAndBottomChrome
        mood="aha_surprised"
        sectionTitle="أول اتصال عملي بالـ API"
        sceneNum={3}
        totalScenes={TOTAL_SCENES}
        globalFrame={from + frame}
        totalFrames={timings.totalFrames}
        fps={timings.fps}
      />
      <SceneSpringStage>
        <HeroTitle
          badge="تطبيق حي خطوة بخطوة"
          title="اتصال حقيقي بالإنترنت في ٥ أسطر فقط!"
          subtitle={
            <>
              نرسل الطلب عبر <Ltr accent="#059669">requests.get</Ltr> ونطبع قيمة <Ltr accent="#0284C7">data["age"]</Ltr> في الطرفية.
            </>
          }
          accent={p.accent}
          badgeBg={p.badgeBg}
        />

        <LiveCodePanel
          filename="age_api.py"
          lines={codeLines}
          charsPerFrame={1.85}
          startFrame={6}
          accent={p.accent}
          fontSize={14.8}
        />

        <div style={{ transform: `translateY(${interpolate(outP, [0, 1], [18, 0])}px)`, opacity: showOutput ? 1 : 0.25 }}>
          <LiveOutputPanel
            title="TERMINAL · Termux / Python 3"
            badge="HTTP 200 OK"
            accent="#059669"
            fontSize={14.5}
            rows={[
              { t: "$ python3 age_api.py", c: "#94A3B8" },
              { t: showOutput ? "GET https://api.agify.io/?name=mohamed -> 200 OK" : "Waiting for code execution...", c: showOutput ? "#38BDF8" : "#64748B" },
              { t: showOutput ? "32" : "", c: "#34D399", b: true },
            ]}
          />
        </div>

        <SurfaceCard borderAccent="#05966944" bg="#ECFDF5" padding="11px 14px">
          <div dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 14.5, fontWeight: 700, color: "#065F46" }}>
            ✓ النتيجة الفورية: رقم <Ltr accent="#059669" bg="#FFFFFF">32</Ltr> جاء مباشرة من خادم خارجي حقيقي خلال أقل من ثانية!
          </div>
        </SurfaceCard>
      </SceneSpringStage>
      <Audio src={staticFile("audio/scene3.wav")} />
    </AbsoluteFill>
  );
};

// =========================================================================
// SCENE 4: DEFENSIVE CODING PART 1 (while True + isalpha)
// =========================================================================
const Scene4DefensiveInput = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = MOOD_PALETTES.warning_pitfall;

  const codeLines = [
    [{ t: "while ", c: S.keyword, b: true }, { t: "True", c: S.param, b: true }, { t: ":", c: S.plain }],
    [
      { t: "    name = ", c: S.plain },
      { t: "input", c: S.func, b: true },
      { t: '("Enter name: ").', c: S.string },
      { t: "strip", c: S.func },
      { t: "()", c: S.plain },
    ],
    [
      { t: "    ", c: S.plain },
      { t: "if not ", c: S.keyword, b: true },
      { t: "name.", c: S.plain },
      { t: "isalpha", c: S.danger, b: true },
      { t: "():", c: S.plain },
    ],
    [
      { t: "        ", c: S.plain },
      { t: "print", c: S.func },
      { t: '("Error: letters only!")', c: S.danger },
    ],
    [{ t: "        ", c: S.plain }, { t: "continue", c: S.keyword, b: true }],
    [{ t: "    ", c: S.plain }, { t: "break", c: S.keyword, b: true }],
  ];

  const rejected = frame > Math.floor(duration * 0.48);
  const accepted = frame > Math.floor(duration * 0.72);
  const shieldP = spring({ frame: frame - Math.floor(duration * 0.28), fps, config: SPRING_CFG });

  return (
    <AbsoluteFill>
      <LightCanvas mood="warning_pitfall" />
      <TopAndBottomChrome
        mood="warning_pitfall"
        sectionTitle="الكود الصلب: حلقة الأمان و isalpha"
        sceneNum={4}
        totalScenes={TOTAL_SCENES}
        globalFrame={from + frame}
        totalFrames={timings.totalFrames}
        fps={timings.fps}
      />
      <SceneSpringStage>
        <HeroTitle
          badge="الدرع ١ و ٢ · تنظيف المدخلات"
          title="ماذا لو كتب المستخدم الرقم 60 بدل اسمه؟"
          subtitle={
            <>
              نحمي المدخلات بحلقة الأمان <Ltr accent="#DC2626">while True:</Ltr> وشرط{" "}
              <Ltr accent="#DC2626">if not name.isalpha():</Ltr>
            </>
          }
          accent={p.accent}
          badgeBg={p.badgeBg}
        />

        <LiveCodePanel
          filename="solid_input.py"
          lines={codeLines}
          charsPerFrame={1.7}
          startFrame={6}
          accent={p.accent}
          fontSize={14.4}
        />

        <LiveOutputPanel
          title="TERMINAL · Live Sanitization Test"
          badge={accepted ? "CLEAN INPUT ✓" : "GUARD ACTIVE"}
          accent={accepted ? "#059669" : "#DC2626"}
          fontSize={14}
          rows={[
            { t: "Enter name: 60", c: "#FBBF24", b: true },
            { t: rejected ? "Error: letters only! (Re-asking safely...)" : "...", c: "#FB7185", b: rejected },
            { t: accepted ? "Enter name: mohmad" : "", c: "#F8FAFC" },
            { t: accepted ? "✓ Valid alphabetic name -> Proceeding to API" : "", c: "#34D399", b: true },
          ]}
        />

        <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, fontFamily: FONT_AR, transform: `translateY(${interpolate(shieldP, [0, 1], [12, 0])}px)` }}>
          <SurfaceCard borderAccent="#DC262644" bg="#FEF2F2" padding="10px 12px">
            <div style={{ fontSize: 14, fontWeight: 900, color: "#991B1B" }}>🛡️ 1) حلقة <Ltr accent="#DC2626">while True:</Ltr></div>
            <div style={{ fontSize: 13, color: LIGHT_THEME.textSecondary, marginTop: 3 }}>تعيد السؤال تلقائياً دون إنهاء البرنامج.</div>
          </SurfaceCard>
          <SurfaceCard borderAccent="#DC262644" bg="#FEF2F2" padding="10px 12px">
            <div style={{ fontSize: 14, fontWeight: 900, color: "#991B1B" }}>🧹 2) <Ltr accent="#DC2626">name.isalpha()</Ltr></div>
            <div style={{ fontSize: 13, color: LIGHT_THEME.textSecondary, marginTop: 3 }}>تسمح بالحروف فقط وترفض الأرقام والرموز.</div>
          </SurfaceCard>
        </div>
      </SceneSpringStage>
      <Audio src={staticFile("audio/scene4.wav")} />
    </AbsoluteFill>
  );
};

// =========================================================================
// SCENE 5: DEFENSIVE CODING PART 2 (is None + try/except timeout=5)
// =========================================================================
const Scene5DefensiveApi = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = MOOD_PALETTES.concept_thinking;

  const codeLines = [
    [{ t: "try", c: S.keyword, b: true }, { t: ":", c: S.plain }],
    [
      { t: "    res = requests.", c: S.plain },
      { t: "get", c: S.func, b: true },
      { t: "(url, ", c: S.plain },
      { t: "timeout", c: S.param, b: true },
      { t: "=", c: S.keyword },
      { t: "5", c: S.param, b: true },
      { t: ")", c: S.plain },
    ],
    [
      { t: "    age = res.", c: S.plain },
      { t: "json", c: S.func },
      { t: "().", c: S.plain },
      { t: "get", c: S.func },
      { t: '("age")', c: S.string },
    ],
    [
      { t: "    ", c: S.plain },
      { t: "if ", c: S.keyword, b: true },
      { t: "age ", c: S.plain },
      { t: "is None", c: S.danger, b: true },
      { t: ":", c: S.plain },
    ],
    [
      { t: "        ", c: S.plain },
      { t: "print", c: S.func },
      { t: '("Name not found in API.")', c: S.string },
    ],
    [{ t: "    ", c: S.plain }, { t: "else", c: S.keyword, b: true }, { t: ":", c: S.plain }],
    [
      { t: "        ", c: S.plain },
      { t: "print", c: S.func },
      { t: '(f"Estimated age: {age}")', c: S.string },
    ],
    [
      { t: "except ", c: S.keyword, b: true },
      { t: "requests.exceptions.RequestException", c: S.danger, b: true },
      { t: ":", c: S.plain },
    ],
    [
      { t: "    ", c: S.plain },
      { t: "print", c: S.func },
      { t: '("Network error! Check internet.")', c: S.danger },
    ],
  ];

  const card3P = spring({ frame: frame - Math.floor(duration * 0.35), fps, config: SPRING_CFG });
  const card4P = spring({ frame: frame - Math.floor(duration * 0.65), fps, config: SPRING_CFG });

  return (
    <AbsoluteFill>
      <LightCanvas mood="concept_thinking" />
      <TopAndBottomChrome
        mood="concept_thinking"
        sectionTitle="حماية None وانقطاع الشبكة"
        sceneNum={5}
        totalScenes={TOTAL_SCENES}
        globalFrame={from + frame}
        totalFrames={timings.totalFrames}
        fps={timings.fps}
      />
      <SceneSpringStage>
        <HeroTitle
          badge="الدرع ٣ و ٤ · صمود ضد أعطال الشبكة"
          title="لا تجعل خطأ الخادم يُسقط برنامجك!"
          subtitle={
            <>
              نلتقط البيانات المفقودة عبر <Ltr accent="#DC2626">if age is None:</Ltr> ونحمي الشبكة بـ{" "}
              <Ltr accent="#0284C7">try/except</Ltr> و <Ltr accent="#D97706">timeout=5</Ltr>.
            </>
          }
          accent={p.accent}
          badgeBg={p.badgeBg}
        />

        <LiveCodePanel
          filename="solid_api.py"
          lines={codeLines}
          charsPerFrame={2.2}
          startFrame={5}
          accent={p.accent}
          fontSize={13.5}
        />

        <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, fontFamily: FONT_AR }}>
          <SurfaceCard
            borderAccent="#D9770666"
            bg="#FFFBEB"
            padding="12px 13px"
            style={{ transform: `translateY(${interpolate(card3P, [0, 1], [16, 0])}px)` }}
          >
            <div style={{ fontSize: 14.5, fontWeight: 900, color: "#92400E" }}>
              🔍 3) <Ltr accent="#D97706" bg="#FFFFFF">if age is None:</Ltr>
            </div>
            <div style={{ fontSize: 13.2, color: LIGHT_THEME.textSecondary, marginTop: 4, lineHeight: 1.45 }}>
              عندما يعيد الـ API قيمة فارغة <Ltr accent="#D97706">null</Ltr> لاسم غريب، نعرض رسالة ودّية بدون خطأ.
            </div>
          </SurfaceCard>

          <SurfaceCard
            borderAccent="#0284C766"
            bg="#F0F9FF"
            padding="12px 13px"
            style={{ transform: `translateY(${interpolate(card4P, [0, 1], [16, 0])}px)` }}
          >
            <div style={{ fontSize: 14.5, fontWeight: 900, color: "#075985" }}>
              ⏱️ 4) <Ltr accent="#0284C7" bg="#FFFFFF">try/except + timeout=5</Ltr>
            </div>
            <div style={{ fontSize: 13.2, color: LIGHT_THEME.textSecondary, marginTop: 4, lineHeight: 1.45 }}>
              يمنع تجمّد السكريبت للأبد عند ضعف الشبكة ويعالج انقطاع الـ API بهدوء.
            </div>
          </SurfaceCard>
        </div>
      </SceneSpringStage>
      <Audio src={staticFile("audio/scene5.wav")} />
    </AbsoluteFill>
  );
};

// =========================================================================
// SCENE 6: 3-SCENARIO ANIMATED TEST BOARD (mohmad, 60, mngx)
// =========================================================================
const Scene6TestBoard = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = MOOD_PALETTES.aha_surprised;

  const t1 = Math.floor(duration * 0.16);
  const t2 = Math.floor(duration * 0.44);
  const t3 = Math.floor(duration * 0.7);
  const allDone = frame >= Math.floor(duration * 0.84);

  const scenarios = [
    {
      num: "١",
      input: "mohmad",
      guard: "requests.get -> 200 OK",
      output: "Estimated age: 32",
      arDesc: "اسم سليم -> اتصال ناجح وإرجاع العمر",
      startF: t1,
      accent: "#059669",
    },
    {
      num: "٢",
      input: "60",
      guard: "not name.isalpha() -> Rejected",
      output: "Error: letters only! (Re-ask)",
      arDesc: "رقم بدل اسم -> رُفض وأُعيد الطلب بأمان",
      startF: t2,
      accent: "#D97706",
    },
    {
      num: "٣",
      input: "mngx",
      guard: "age is None -> Safe Fallback",
      output: "Name not found in API.",
      arDesc: "حروف عشوائية -> معالجة None دون انهيار",
      startF: t3,
      accent: "#0284C7",
    },
  ];

  const passedSoFar = scenarios.filter((sc) => frame >= sc.startF + 14).length;

  return (
    <AbsoluteFill>
      <LightCanvas mood="aha_surprised" />
      <TopAndBottomChrome
        mood="aha_surprised"
        sectionTitle="لوحة الاختبار (٣ سيناريوهات)"
        sceneNum={6}
        totalScenes={TOTAL_SCENES}
        globalFrame={from + frame}
        totalFrames={timings.totalFrames}
        fps={timings.fps}
      />
      <SceneSpringStage>
        <HeroTitle
          badge="اختبار الكود الصلب عملياً"
          title="لوحة اختبار السيناريوهات الثلاثة"
          subtitle={
            <>
              نختبر البوت بـ <Ltr accent="#059669">mohmad</Ltr> و <Ltr accent="#D97706">60</Ltr> و{" "}
              <Ltr accent="#0284C7">mngx</Ltr> قبل الإطلاق!
            </>
          }
          accent={p.accent}
          badgeBg={p.badgeBg}
        />

        <div style={{ background: "#0F172A", borderRadius: 18, border: "2px solid #05966966", overflow: "hidden", boxShadow: "0 14px 28px -8px rgba(15, 23, 42, 0.25)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "9px 15px", background: "#1E293B", borderBottom: "1px solid #334155", fontFamily: FONT_MONO, fontSize: 12.2 }}>
            <span style={{ color: "#E2E8F0", fontWeight: 700 }}>TEST MATRIX · age_bot_solid.py</span>
            <span style={{ color: "#34D399", fontWeight: 900 }}>{passedSoFar} / 3 PASSED</span>
          </div>

          <div style={{ padding: "12px 14px", display: "flex", flexDirection: "column", gap: 11 }}>
            {scenarios.map((sc, idx) => {
              const active = frame >= sc.startF;
              const passed = frame >= sc.startF + 14;
              const rowP = spring({ frame: frame - sc.startF, fps, config: SPRING_CFG });
              return (
                <div
                  key={idx}
                  style={{
                    background: passed ? "#05966922" : active ? "#1E293B" : "#0B1220",
                    border: `1.5px solid ${passed ? "#34D399" : active ? sc.accent : "#334155"}`,
                    borderRadius: 14,
                    padding: "11px 13px",
                    opacity: active ? 1 : 0.4,
                    transform: active ? `translateY(${interpolate(rowP, [0, 1], [14, 0])}px)` : "none",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 5 }}>
                    <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 14.5, fontWeight: 900, color: "#F8FAFC" }}>
                      CASE {idx + 1}: input = <span style={{ color: "#FBBF24" }}>"{sc.input}"</span>
                    </div>
                    <div
                      dir="ltr"
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: 12.5,
                        fontWeight: 900,
                        padding: "3px 10px",
                        borderRadius: 999,
                        background: passed ? "#059669" : "#334155",
                        color: passed ? "#FFFFFF" : "#CBD5E1",
                      }}
                    >
                      {passed ? "PASS ✓" : active ? "RUN..." : "WAIT"}
                    </div>
                  </div>
                  <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 12.5, color: "#38BDF8", marginBottom: 4 }}>
                    {sc.guard} → <span style={{ color: "#34D399" }}>{sc.output}</span>
                  </div>
                  <div dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 13.5, fontWeight: 700, color: "#E2E8F0" }}>
                    السيناريو {sc.num}: {sc.arDesc}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <SurfaceCard
          borderAccent={allDone ? "#059669" : LIGHT_THEME.cardBorder}
          bg={allDone ? "#D1FAE5" : "#FFFFFF"}
          padding="11px 16px"
        >
          <div dir="rtl" style={{ textAlign: "center", fontFamily: FONT_AR, fontSize: 15.5, fontWeight: 900, color: allDone ? "#065F46" : LIGHT_THEME.textSecondary }}>
            {allDone ? "✓ اكتمل الاختبار: ٣ من ٣ ناجحة — كودك جاهز للإنتاج!" : "جارٍ تنفيذ اختبارات الصلابة التلقائية..."}
          </div>
        </SurfaceCard>
      </SceneSpringStage>
      <Audio src={staticFile("audio/scene6.wav")} />
    </AbsoluteFill>
  );
};

// =========================================================================
// SCENE 7: GOLDEN PILLARS & REAL-WORLD AUTOMATION TOOLS
// =========================================================================
const Scene7GoldenRules = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = MOOD_PALETTES.concept_thinking;

  const pillars = [
    { n: "١", code: "requests.get(url)", ar: "إرسال الطلب واستلام الاستجابة من الـ API", col: "#4F46E5" },
    { n: "٢", code: "response.json()", ar: "تحويل النص إلى قاموس بايثون Key:Value", col: "#0284C7" },
    { n: "٣", code: "while True + isalpha()", ar: "منع الأرقام والمدخلات الفاسدة وإعادة السؤال", col: "#DC2626" },
    { n: "٤", code: "is None + try/except", ar: "حماية القيم الفارغة وانقطاع الشبكة مع timeout=5", col: "#059669" },
  ];

  const toolsP = spring({ frame: frame - Math.floor(duration * 0.56), fps, config: SPRING_CFG });

  return (
    <AbsoluteFill>
      <LightCanvas mood="concept_thinking" />
      <TopAndBottomChrome
        mood="concept_thinking"
        sectionTitle="وصفة الكود الصلب وتطبيقاته"
        sceneNum={7}
        totalScenes={TOTAL_SCENES}
        globalFrame={from + frame}
        totalFrames={timings.totalFrames}
        fps={timings.fps}
      />
      <SceneSpringStage>
        <HeroTitle
          badge="الخلاصة العملية"
          title="الركائز الأربع لكل أداة أتمتة حقيقية"
          subtitle="نفس النمط البرمجي يشغّل البوتات ووكلاء الذكاء الاصطناعي على مدار الساعة."
          accent={p.accent}
          badgeBg={p.badgeBg}
        />

        <div dir="rtl" style={{ display: "flex", flexDirection: "column", gap: 10, fontFamily: FONT_AR }}>
          {pillars.map((pl, idx) => {
            const cP = spring({ frame: frame - (6 + idx * 14), fps, config: SPRING_CFG });
            return (
              <SurfaceCard
                key={idx}
                padding="12px 14px"
                borderAccent={`${pl.col}55`}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 10,
                  transform: `translateY(${interpolate(cP, [0, 1], [16, 0])}px)`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 32, height: 32, borderRadius: 10, background: `${pl.col}1A`, color: pl.col, fontWeight: 900, fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    {pl.n}
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: LIGHT_THEME.textPrimary }}>{pl.ar}</div>
                </div>
                <Ltr accent={pl.col}>{pl.code}</Ltr>
              </SurfaceCard>
            );
          })}
        </div>

        <SurfaceCard
          borderAccent="#4F46E555"
          bg="#EEF2FF"
          padding="13px 15px"
          style={{ transform: `translateY(${interpolate(toolsP, [0, 1], [18, 0])}px)` }}
        >
          <div dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 14.5, fontWeight: 900, color: "#312E81", marginBottom: 8 }}>
            أدوات حقيقية تُبنى بهذه القواعد نفسها:
          </div>
          <div dir="rtl" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, fontFamily: FONT_AR, textAlign: "center" }}>
            {[
              { icon: "🤖", t: "بوتات تيليجرام" },
              { icon: "📈", t: "مراقب الأسعار" },
              { icon: "🧠", t: "وكلاء Gemini AI" },
            ].map((item, i) => (
              <div key={i} style={{ background: "#FFFFFF", border: "1.5px solid #C7D2FE", borderRadius: 12, padding: "9px 6px" }}>
                <div style={{ fontSize: 22 }}>{item.icon}</div>
                <div style={{ fontSize: 13.5, fontWeight: 700, color: "#1E293B", marginTop: 3 }}>{item.t}</div>
              </div>
            ))}
          </div>
        </SurfaceCard>
      </SceneSpringStage>
      <Audio src={staticFile("audio/scene7.wav")} />
    </AbsoluteFill>
  );
};

// =========================================================================
// SCENE 8: 5 PROGRESSIVE INTERACTIVE QUIZZES (4-SECOND COUNTDOWN)
// =========================================================================
const QuizCardLight = ({
  numLabel,
  question,
  options,
  correctIdx,
  takeaway,
  qFrames,
  cdFrames,
  globalStart,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = MOOD_PALETTES.quiz_challenge;

  const isCounting = frame >= qFrames && frame < qFrames + cdFrames;
  const isRevealed = frame >= qFrames + cdFrames;
  const cdElapsed = Math.max(0, Math.min(cdFrames, frame - qFrames));
  const secLeft = isRevealed ? 0 : isCounting ? Math.max(0, 4.0 * (1 - cdElapsed / Math.max(1, cdFrames))) : 4.0;
  const cdRatio = isRevealed ? 0 : isCounting ? Math.max(0, 1 - cdElapsed / Math.max(1, cdFrames)) : 1;
  const revealP = spring({ frame: frame - (qFrames + cdFrames), fps, config: SPRING_CFG });

  return (
    <AbsoluteFill>
      <LightCanvas mood="quiz_challenge" />
      <TopAndBottomChrome
        mood="quiz_challenge"
        sectionTitle="تحدّي الفهم التفاعلي (٥ أسئلة)"
        sceneNum={8}
        totalScenes={TOTAL_SCENES}
        globalFrame={globalStart + frame}
        totalFrames={timings.totalFrames}
        fps={timings.fps}
      />
      <SceneSpringStage>
        <div dir="rtl" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: FONT_AR }}>
          <div>
            <div style={{ display: "inline-block", background: p.badgeBg, color: p.accent, border: `1.5px solid ${p.accent}44`, borderRadius: 999, padding: "4px 14px", fontSize: 13.5, fontWeight: 900, marginBottom: 5 }}>
              تحدّي الفهم السريع · السؤال {numLabel} من ٥
            </div>
            <h1 style={{ margin: 0, fontSize: 24.5, fontWeight: 900, color: LIGHT_THEME.textPrimary }}>
              {isRevealed ? "الإجابة الصحيحة!" : "فكّر سريعاً قبل انتهاء العدّاد!"}
            </h1>
          </div>

          <div
            style={{
              background: isRevealed ? "#ECFDF5" : "#FFFFFF",
              border: `2px solid ${isRevealed ? "#059669" : p.accent}`,
              borderRadius: 16,
              padding: "8px 16px",
              textAlign: "center",
              minWidth: 98,
            }}
          >
            <div dir="ltr" style={{ fontFamily: FONT_MONO, fontSize: 24, fontWeight: 900, color: isRevealed ? "#059669" : p.accent, lineHeight: 1 }}>
              {isRevealed ? "DONE ✓" : `${secLeft.toFixed(1)}s`}
            </div>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: LIGHT_THEME.textSecondary, marginTop: 3 }}>
              {isRevealed ? "تم الكشف" : "عدّاد ٤ ثوانٍ"}
            </div>
          </div>
        </div>

        <div style={{ height: 9, borderRadius: 999, background: "#E2E8F0", overflow: "hidden" }}>
          <div
            style={{
              width: `${cdRatio * 100}%`,
              height: "100%",
              background: isRevealed ? "#059669" : `linear-gradient(90deg, ${p.accent}, #4F46E5)`,
              borderRadius: 999,
            }}
          />
        </div>

        <SurfaceCard borderAccent={`${p.accent}66`} bg="#FFFFFF" padding="17px 19px">
          <div dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 19.5, fontWeight: 900, color: LIGHT_THEME.textPrimary, lineHeight: 1.5 }}>
            {question}
          </div>
        </SurfaceCard>

        <div dir="rtl" style={{ display: "flex", flexDirection: "column", gap: 10, fontFamily: FONT_AR }}>
          {options.map((opt, idx) => {
            const isWin = isRevealed && idx === correctIdx;
            const isDim = isRevealed && idx !== correctIdx;
            return (
              <SurfaceCard
                key={opt.k}
                padding="13px 16px"
                borderAccent={isWin ? "#059669" : LIGHT_THEME.cardBorder}
                bg={isWin ? "#ECFDF5" : "#FFFFFF"}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  opacity: isDim ? 0.45 : 1,
                  transform: isWin ? `scale(${interpolate(revealP, [0, 1], [0.97, 1.02])})` : "none",
                }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 11,
                    background: isWin ? "#059669" : p.badgeBg,
                    color: isWin ? "#FFFFFF" : p.accent,
                    fontWeight: 900,
                    fontSize: 17,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {isWin ? "✓" : opt.k}
                </div>
                <div style={{ fontSize: 16.2, fontWeight: 700, color: isWin ? "#065F46" : LIGHT_THEME.textPrimary, lineHeight: 1.4 }}>
                  {opt.t}
                </div>
              </SurfaceCard>
            );
          })}
        </div>

        <div
          dir="rtl"
          style={{
            textAlign: "center",
            fontFamily: FONT_AR,
            fontSize: 14.5,
            fontWeight: 700,
            color: isRevealed ? "#065F46" : p.accent,
            background: isRevealed ? "#D1FAE5" : p.bgTint,
            border: `1.5px solid ${isRevealed ? "#059669" : `${p.accent}55`}`,
            borderRadius: 14,
            padding: "10px 14px",
          }}
        >
          {isRevealed ? takeaway : "استمع للسؤال واختر إجابتك قبل انتهاء الـ ٤ ثوانٍ..."}
        </div>
      </SceneSpringStage>
    </AbsoluteFill>
  );
};

const Scene8Quizzes = ({ cfg }) => {
  const p = MOOD_PALETTES.quiz_challenge;
  const cd = cfg.cdFrames;

  const quizzes = [
    {
      id: 1, num: "١", qF: cfg.q1Frames, aF: cfg.a1Frames, correct: 1,
      q: <>في تشبيه المطعم، ما وظيفة الدالة <Ltr accent="#0284C7" bg="#E0F2FE">requests.get(url)</Ltr> عند التواصل مع أي <Ltr accent="#4F46E5" bg="#E0E7FF">API</Ltr>؟</>,
      opts: [
        { k: "أ", t: "تحفظ البيانات تلقائياً في ملف نصي على الهاتف." },
        { k: "ب", t: "تعمل كالنادل الذي يرسل طلبك إلى الرابط ويعيد لك الاستجابة." },
        { k: "ج", t: "تحذف الاتصال بالإنترنت بعد كل عملية تشغيل." },
      ],
      takeaway: "requests.get(url) هي النادل الذي يجلب البيانات من خادم الـ API!",
    },
    {
      id: 2, num: "٢", qF: cfg.q2Frames, aF: cfg.a2Frames, correct: 0,
      q: <>لماذا نستدعي الدالة <Ltr accent="#059669" bg="#D1FAE5">response.json()</Ltr> بعد استلام الرد من الخادم؟</>,
      opts: [
        { k: "أ", t: "لتحويل نص JSON إلى قاموس بايثون (Key:Value) يسهل قراءته." },
        { k: "ب", t: "لتغيير سرعة الإنترنت إلى ضعف السرعة العادية." },
        { k: "ج", t: "لإغلاق المتصفح ومنع استقبال أي استجابة." },
      ],
      takeaway: "response.json() تحوّل رد الخادم لقاموس بايثون لتقرأ data['age'] فوراً!",
    },
    {
      id: 3, num: "٣", qF: cfg.q3Frames, aF: cfg.a3Frames, correct: 2,
      q: <>ما فائدة الشرط <Ltr accent="#DC2626" bg="#FEE2E2">if not name.isalpha():</Ltr> داخل حلقة <Ltr accent="#4F46E5" bg="#E0E7FF">while True:</Ltr>؟</>,
      opts: [
        { k: "أ", t: "يسمح بإدخال الأرقام فقط ويرفض الحروف." },
        { k: "ب", t: "يغلق البرنامج مباشرة فور كتابة أي اسم." },
        { k: "ج", t: "يتحقق أن الإدخال حروف فقط، ويرفض الأرقام مثل 60 ويعيد السؤال." },
      ],
      takeaway: "isalpha() مع while True تحمي البوت من المدخلات الفاسدة مثل 60!",
    },
    {
      id: 4, num: "٤", qF: cfg.q4Frames, aF: cfg.a4Frames, correct: 1,
      q: <>متى نستخدم الشرط <Ltr accent="#D97706" bg="#FEF3C7">if age is None:</Ltr> بعد قراءة النتيجة من الـ API؟</>,
      opts: [
        { k: "أ", t: "عندما يكون العمر المتوقع أكبر من 30 سنة فقط." },
        { k: "ب", t: "للتعامل الآمن مع الأسماء غير المعروفة مثل mngx حين يعيد الخادم قيمة فارغة." },
        { k: "ج", t: "لإعادة تثبيت مكتبة requests من جديد." },
      ],
      takeaway: "فحص if age is None يحمي تطبيقك عند غياب البيانات عن الخادم!",
    },
    {
      id: 5, num: "٥", qF: cfg.q5Frames, aF: cfg.a5Frames, correct: 0,
      q: <>لماذا نضيف <Ltr accent="#0284C7" bg="#E0F2FE">timeout=5</Ltr> داخل كتلة <Ltr accent="#059669" bg="#D1FAE5">try / except</Ltr> عند استدعاء الـ API؟</>,
      opts: [
        { k: "أ", t: "لمنع تجمّد البرنامج للأبد عند انقطاع أو بطء الشبكة ومعالجة الخطأ بهدوء." },
        { k: "ب", t: "لإجبار الكود على الانتظار 5 دقائق قبل طباعة العمر." },
        { k: "ج", t: "لحذف مفتاح الـ API بعد خمس ثوانٍ." },
      ],
      takeaway: "try/except مع timeout=5 قاعدة ذهبية لصمود أي سكريبت يتصل بالإنترنت!",
    },
  ];

  let cursor = cfg.introFrames;
  const blocks = quizzes.map((qz) => {
    const start = cursor;
    const dur = qz.qF + cd + qz.aF;
    cursor += dur;
    return { ...qz, start, dur };
  });

  return (
    <AbsoluteFill>
      <Sequence from={0} durationInFrames={cfg.introFrames}>
        <LightCanvas mood="quiz_challenge" />
        <TopAndBottomChrome
          mood="quiz_challenge"
          sectionTitle="تحدّي الفهم التفاعلي (٥ أسئلة)"
          sceneNum={8}
          totalScenes={TOTAL_SCENES}
          globalFrame={cfg.from}
          totalFrames={timings.totalFrames}
          fps={timings.fps}
        />
        <SceneSpringStage>
          <div style={{ margin: "auto 0", textAlign: "center", fontFamily: FONT_AR }} dir="rtl">
            <div style={{ display: "inline-block", background: p.badgeBg, color: p.accent, border: `2px solid ${p.accent}55`, borderRadius: 999, padding: "7px 20px", fontSize: 16, fontWeight: 900, marginBottom: 16 }}>
              اختبار الكود الصلب والـ APIs
            </div>
            <h1 style={{ fontSize: 34, fontWeight: 900, color: LIGHT_THEME.textPrimary, margin: "0 0 12px 0", lineHeight: 1.3 }}>
              ٥ أسئلة متدرجة · عدّاد ٤ ثوانٍ!
            </h1>
            <p style={{ fontSize: 18, color: LIGHT_THEME.textSecondary, margin: 0, lineHeight: 1.6 }}>
              نختبر فهمك لـ <Ltr accent="#0284C7">requests.get</Ltr> و <Ltr accent="#059669">response.json()</Ltr> و{" "}
              <Ltr accent="#DC2626">isalpha()</Ltr> و <Ltr accent="#D97706">is None</Ltr> و <Ltr accent="#7C3AED">timeout=5</Ltr>
            </p>
          </div>
        </SceneSpringStage>
        <Audio src={staticFile("audio/scene8_intro.wav")} />
      </Sequence>

      {blocks.map((b) => (
        <Sequence key={b.id} from={b.start} durationInFrames={b.dur}>
          <QuizCardLight
            numLabel={b.num}
            question={b.q}
            options={b.opts}
            correctIdx={b.correct}
            takeaway={b.takeaway}
            qFrames={b.qF}
            cdFrames={cd}
            globalStart={cfg.from + b.start}
          />
          <Sequence from={0} durationInFrames={b.qF}>
            <Audio src={staticFile(`audio/scene8_q${b.id}.wav`)} />
          </Sequence>
          <Sequence from={b.qF} durationInFrames={cd}>
            <Audio src={staticFile("audio/countdown_4s.mp3")} />
          </Sequence>
          <Sequence from={b.qF + cd} durationInFrames={b.aF}>
            <Audio src={staticFile("audio/chime.mp3")} volume={0.55} />
            <Audio src={staticFile(`audio/scene8_a${b.id}.wav`)} />
          </Sequence>
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

// =========================================================================
// SCENE 9: PRACTICAL CHALLENGE & OUTRO
// =========================================================================
const Scene9Challenge = ({ from, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = MOOD_PALETTES.hook_excited;

  const steps = [
    { n: "1", t: <>افتح مشروع <Ltr accent="#4F46E5">age_bot.py</Ltr> على هاتفك في <Ltr accent="#0284C7">Acode / Termux</Ltr>.</> },
    { n: "2", t: <>أضف الدروع الأربعة: <Ltr accent="#DC2626">while True</Ltr> و <Ltr accent="#DC2626">isalpha()</Ltr> و <Ltr accent="#D97706">is None</Ltr> و <Ltr accent="#059669">try/except timeout=5</Ltr>.</> },
    { n: "3", t: <>شغّل الاختبار الثلاثي: <Ltr accent="#059669">mohmad</Ltr> ثم <Ltr accent="#D97706">60</Ltr> ثم <Ltr accent="#0284C7">mngx</Ltr> وتأكد من <Ltr accent="#059669">3/3 PASS</Ltr>!</> },
  ];

  const nextP = spring({ frame: frame - Math.floor(duration * 0.58), fps, config: SPRING_CFG });

  return (
    <AbsoluteFill>
      <LightCanvas mood="hook_excited" />
      <TopAndBottomChrome
        mood="hook_excited"
        sectionTitle="تحدّيك العملي والخطوة القادمة"
        sceneNum={9}
        totalScenes={TOTAL_SCENES}
        globalFrame={from + frame}
        totalFrames={timings.totalFrames}
        fps={timings.fps}
      />
      <SceneSpringStage>
        <HeroTitle
          badge="مهمتك العملية اليوم"
          title="حوّل بوت العمر إلى كود صلب لا ينهار!"
          subtitle="التطبيق العملي على Termux هو ما يثبّت المهارة."
          accent={p.accent}
          badgeBg={p.badgeBg}
        />

        <div dir="rtl" style={{ display: "flex", flexDirection: "column", gap: 12, fontFamily: FONT_AR }}>
          {steps.map((st, idx) => {
            const sP = spring({ frame: frame - (8 + idx * 14), fps, config: SPRING_CFG });
            return (
              <SurfaceCard
                key={idx}
                borderAccent={`${p.accent}44`}
                padding="14px 16px"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 13,
                  transform: `translateY(${interpolate(sP, [0, 1], [16, 0])}px)`,
                }}
              >
                <div dir="ltr" style={{ width: 38, height: 38, borderRadius: 12, background: p.accent, color: "#FFFFFF", fontFamily: FONT_MONO, fontWeight: 900, fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  {st.n}
                </div>
                <div style={{ fontSize: 16, fontWeight: 700, color: LIGHT_THEME.textPrimary, lineHeight: 1.5 }}>{st.t}</div>
              </SurfaceCard>
            );
          })}
        </div>

        <SurfaceCard
          borderAccent="#059669"
          bg="#ECFDF5"
          padding="15px 18px"
          style={{
            marginTop: "auto",
            transform: `translateY(${interpolate(nextP, [0, 1], [16, 0])}px)`,
            textAlign: "center",
          }}
        >
          <div dir="rtl" style={{ fontFamily: FONT_AR, fontSize: 17, fontWeight: 900, color: "#065F46" }}>
            🚀 القادم في الدرس الرابع: بناء المشروع التطبيقي المتكامل!
          </div>
        </SurfaceCard>
      </SceneSpringStage>
      <Audio src={staticFile("audio/scene9.wav")} />
    </AbsoluteFill>
  );
};

// =========================================================================
// ROOT COMPOSITION (9 SCENES)
// =========================================================================
export const Lesson3ModernLight = () => {
  const sc = timings.scenes;
  return (
    <AbsoluteFill style={{ backgroundColor: LIGHT_THEME.baseBg }}>
      <Sequence from={sc.scene1.from} durationInFrames={sc.scene1.duration}>
        <Scene1RestaurantFlow from={sc.scene1.from} duration={sc.scene1.duration} />
      </Sequence>
      <Sequence from={sc.scene2.from} durationInFrames={sc.scene2.duration}>
        <Scene2JsonDict from={sc.scene2.from} duration={sc.scene2.duration} />
      </Sequence>
      <Sequence from={sc.scene3.from} durationInFrames={sc.scene3.duration}>
        <Scene3FirstApiCall from={sc.scene3.from} duration={sc.scene3.duration} />
      </Sequence>
      <Sequence from={sc.scene4.from} durationInFrames={sc.scene4.duration}>
        <Scene4DefensiveInput from={sc.scene4.from} duration={sc.scene4.duration} />
      </Sequence>
      <Sequence from={sc.scene5.from} durationInFrames={sc.scene5.duration}>
        <Scene5DefensiveApi from={sc.scene5.from} duration={sc.scene5.duration} />
      </Sequence>
      <Sequence from={sc.scene6.from} durationInFrames={sc.scene6.duration}>
        <Scene6TestBoard from={sc.scene6.from} duration={sc.scene6.duration} />
      </Sequence>
      <Sequence from={sc.scene7.from} durationInFrames={sc.scene7.duration}>
        <Scene7GoldenRules from={sc.scene7.from} duration={sc.scene7.duration} />
      </Sequence>
      <Sequence from={sc.scene8.from} durationInFrames={sc.scene8.duration}>
        <Scene8Quizzes cfg={sc.scene8} />
      </Sequence>
      <Sequence from={sc.scene9.from} durationInFrames={sc.scene9.duration}>
        <Scene9Challenge from={sc.scene9.from} duration={sc.scene9.duration} />
      </Sequence>
    </AbsoluteFill>
  );
};
