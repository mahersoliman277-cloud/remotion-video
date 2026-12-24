import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export type Props = {
  brandTitle?: string;
};

type IconKind =
  | "search"
  | "links"
  | "garage"
  | "mail"
  | "map"
  | "video"
  | "phone"
  | "grid"
  | "ai";

type Item =
  | {
      kind: "scene";
      year: string;
      headline: string;
      detail: string;
      accent: string;
      icon: IconKind;
      durationInFrames: number;
    }
  | {
      kind: "flash";
      tag: string;
      accent: string;
      durationInFrames: number;
    };

const TIMELINE: Item[] = [
  {
    kind: "scene",
    year: "1995",
    headline: "لقاء في ستانفورد",
    detail: "لاري بيج وسيرجي برين يبدآن التفكير في تنظيم الويب",
    accent: "#38bdf8",
    icon: "links",
    durationInFrames: 210,
  },
  { kind: "flash", tag: "POP", accent: "#38bdf8", durationInFrames: 24 },
  {
    kind: "scene",
    year: "1996–1997",
    headline: "ترتيب الروابط بذكاء",
    detail: "قياس قيمة الصفحة حسب من يربط بها، ثم ولادة اسم Google",
    accent: "#60a5fa",
    icon: "search",
    durationInFrames: 210,
  },
  { kind: "flash", tag: "1998", accent: "#34d399", durationInFrames: 24 },
  {
    kind: "scene",
    year: "1998",
    headline: "البداية من مرآب صغير",
    detail: "تأسيس الشركة وتجارب سريعة تغيّر شكل محركات البحث",
    accent: "#34d399",
    icon: "garage",
    durationInFrames: 210,
  },
  {
    kind: "scene",
    year: "2000",
    headline: "بساطة الصفحة الرئيسية",
    detail: "شريط بحث واحد وسرعة فورية وسط زحام البوابات القديمة",
    accent: "#fbbf24",
    icon: "search",
    durationInFrames: 195,
  },
  { kind: "flash", tag: "MAIL", accent: "#f87171", durationInFrames: 24 },
  {
    kind: "scene",
    year: "2004",
    headline: "Gmail والبورصة",
    detail: "قفزة في البريد الإلكتروني والطرح العام كشركة عملاقة",
    accent: "#f87171",
    icon: "mail",
    durationInFrames: 210,
  },
  {
    kind: "scene",
    year: "2005",
    headline: "خرائط العالم الرقمية",
    detail: "Google Maps تحوّل الملاحة واستكشاف المدن إلى تجربة لحظية",
    accent: "#a78bfa",
    icon: "map",
    durationInFrames: 195,
  },
  { kind: "flash", tag: "PLAY", accent: "#c084fc", durationInFrames: 24 },
  {
    kind: "scene",
    year: "2006",
    headline: "الاستحواذ على YouTube",
    detail: "الفيديو يصبح لغة أساسية للتعلم والترفيه وصناعة المحتوى",
    accent: "#c084fc",
    icon: "video",
    durationInFrames: 225,
  },
  {
    kind: "scene",
    year: "2008",
    headline: "أندرويد وكروم",
    detail: "نقل الويب إلى الهواتف الذكية ومتصفح سريع يفتح آفاقاً جديدة",
    accent: "#4ade80",
    icon: "phone",
    durationInFrames: 225,
  },
  { kind: "flash", tag: "ABC", accent: "#38bdf8", durationInFrames: 24 },
  {
    kind: "scene",
    year: "2015",
    headline: "إعادة الهيكلة",
    detail: "تأسيس Alphabet لفصل البحث الأساسي عن المشاريع بعيدة المدى",
    accent: "#38bdf8",
    icon: "grid",
    durationInFrames: 240,
  },
  {
    kind: "scene",
    year: "2016–2019",
    headline: "الذكاء الحسابي العميق",
    detail: "تطور الترجمة وفهم اللغة والنماذج الذكية في الخلفية",
    accent: "#60a5fa",
    icon: "links",
    durationInFrames: 210,
  },
  { kind: "flash", tag: "AI", accent: "#22d3ee", durationInFrames: 24 },
  {
    kind: "scene",
    year: "2020s–اليوم",
    headline: "بنية تحتية للمعلومة",
    detail: "من فكرة طالبين إلى منظومة عالمية تخدم المليارات يومياً",
    accent: "#facc15",
    icon: "ai",
    durationInFrames: 336,
  },
];

const VisualBadge: React.FC<{ icon: IconKind; accent: string }> = ({
  icon,
  accent,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({
    frame,
    fps,
    config: { damping: 11, stiffness: 190 },
  });

  const pulse = 1 + Math.sin(frame / 10) * 0.04;

  const strokeProps = {
    stroke: accent,
    strokeWidth: 7,
    fill: "none",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  const renderSvg = () => {
    switch (icon) {
      case "search":
        return (
          <svg viewBox="0 0 120 120" width="120" height="120">
            <circle cx="52" cy="52" r="28" {...strokeProps} />
            <line x1="74" y1="74" x2="100" y2="100" {...strokeProps} />
          </svg>
        );
      case "links":
        return (
          <svg viewBox="0 0 120 120" width="120" height="120">
            <circle cx="30" cy="60" r="14" {...strokeProps} />
            <circle cx="90" cy="30" r="14" {...strokeProps} />
            <circle cx="90" cy="90" r="14" {...strokeProps} />
            <line x1="43" y1="53" x2="77" y2="37" {...strokeProps} />
            <line x1="43" y1="67" x2="77" y2="83" {...strokeProps} />
          </svg>
        );
      case "garage":
        return (
          <svg viewBox="0 0 120 120" width="120" height="120">
            <path d="M16 58 L60 22 L104 58" {...strokeProps} />
            <rect x="28" y="58" width="64" height="42" {...strokeProps} />
            <line x1="28" y1="76" x2="92" y2="76" {...strokeProps} />
          </svg>
        );
      case "mail":
        return (
          <svg viewBox="0 0 120 120" width="120" height="120">
            <rect x="18" y="28" width="84" height="64" rx="10" {...strokeProps} />
            <path d="M22 34 L60 66 L98 34" {...strokeProps} />
          </svg>
        );
      case "map":
        return (
          <svg viewBox="0 0 120 120" width="120" height="120">
            <path
              d="M60 18 C38 18 24 34 24 54 C24 80 60 104 60 104 C60 104 96 80 96 54 C96 34 82 18 60 18 Z"
              {...strokeProps}
            />
            <circle cx="60" cy="54" r="12" {...strokeProps} />
          </svg>
        );
      case "video":
        return (
          <svg viewBox="0 0 120 120" width="120" height="120">
            <rect x="18" y="24" width="84" height="72" rx="18" {...strokeProps} />
            <polygon points="48,38 82,60 48,82" fill={accent} />
          </svg>
        );
      case "phone":
        return (
          <svg viewBox="0 0 120 120" width="120" height="120">
            <rect x="34" y="16" width="52" height="88" rx="12" {...strokeProps} />
            <circle cx="60" cy="88" r="5" fill={accent} />
          </svg>
        );
      case "grid":
        return (
          <svg viewBox="0 0 120 120" width="120" height="120">
            <rect x="22" y="22" width="32" height="32" rx="6" {...strokeProps} />
            <rect x="66" y="22" width="32" height="32" rx="6" {...strokeProps} />
            <rect x="22" y="66" width="32" height="32" rx="6" {...strokeProps} />
            <rect x="66" y="66" width="32" height="32" rx="6" {...strokeProps} />
          </svg>
        );
      case "ai":
        return (
          <svg viewBox="0 0 120 120" width="120" height="120">
            <polygon points="60,16 72,48 104,60 72,72 60,104 48,72 16,60 48,48" {...strokeProps} />
          </svg>
        );
    }
  };

  return (
    <div
      style={{
        width: 210,
        height: 210,
        borderRadius: 36,
        backgroundColor: "rgba(15, 23, 42, 0.85)",
        border: `2px solid ${accent}55`,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        transform: `scale(${pop * pulse})`,
        flexShrink: 0,
      }}
    >
      {renderSvg()}
    </div>
  );
};

const SceneView: React.FC<{
  scene: Extract<Item, { kind: "scene" }>;
  sceneNumber: number;
}> = ({ scene, sceneNumber }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 170 },
  });

  const fadeOut = interpolate(
    frame,
    [durationInFrames - 10, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const yOffset = interpolate(enter, [0, 1], [36, 0]);

  return (
    <AbsoluteFill
      dir="rtl"
      style={{
        opacity: fadeOut,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 88px",
        gap: 44,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 20, flex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              backgroundColor: scene.accent,
              color: "#090d16",
              fontWeight: 900,
              fontSize: 32,
              padding: "6px 22px",
              borderRadius: 999,
              transform: `translateY(${yOffset}px)`,
            }}
          >
            {scene.year}
          </div>
          <div style={{ color: "#94a3b8", fontSize: 24, fontWeight: 700 }}>
            مشهد {String(sceneNumber).padStart(2, "0")}
          </div>
        </div>

        <div
          style={{
            color: "#f8fafc",
            fontSize: 70,
            fontWeight: 800,
            lineHeight: 1.15,
            transform: `translateY(${yOffset}px)`,
          }}
        >
          {scene.headline}
        </div>

        <div
          style={{
            color: "#cbd5e1",
            fontSize: 36,
            fontWeight: 500,
            lineHeight: 1.45,
            opacity: interpolate(frame, [5, 16], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {scene.detail}
        </div>
      </div>

      <VisualBadge icon={scene.icon} accent={scene.accent} />
    </AbsoluteFill>
  );
};

const FlashView: React.FC<{ flash: Extract<Item, { kind: "flash" }> }> = ({
  flash,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const scale = interpolate(frame, [0, durationInFrames], [1.22, 0.94], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: flash.accent,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          color: "#090d16",
          fontSize: 112,
          fontWeight: 900,
          letterSpacing: 3,
          transform: `scale(${scale})`,
        }}
      >
        {flash.tag}
      </div>
    </AbsoluteFill>
  );
};

export const MyComponent: React.FC<Props> = ({
  brandTitle = "قصة جوجل — إيقاع ورسوم",
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  let cursor = 0;
  let sceneCounter = 0;
  const seconds = (frame / fps).toFixed(1);
  const progress = Math.min(1, Math.max(0, frame / durationInFrames));

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 20% 20%, #1e293b 0%, #090d16 72%)",
        fontFamily: "'Noto Sans Arabic', system-ui, -apple-system, sans-serif",
      }}
    >
      <div
        dir="rtl"
        style={{
          position: "absolute",
          top: 32,
          right: 88,
          color: "#64748b",
          fontSize: 24,
          fontWeight: 700,
          zIndex: 10,
        }}
      >
        {brandTitle}
      </div>

      <div
        style={{
          position: "absolute",
          top: 32,
          left: 88,
          color: "#64748b",
          fontSize: 24,
          fontWeight: 700,
          zIndex: 10,
        }}
      >
        {seconds}s
      </div>

      {TIMELINE.map((item, idx) => {
        const from = cursor;
        cursor += item.durationInFrames;

        if (item.kind === "flash") {
          return (
            <Sequence
              key={`flash-${idx}`}
              from={from}
              durationInFrames={item.durationInFrames}
            >
              <FlashView flash={item} />
            </Sequence>
          );
        }

        sceneCounter += 1;
        return (
          <Sequence
            key={`scene-${sceneCounter}`}
            from={from}
            durationInFrames={item.durationInFrames}
          >
            <SceneView scene={item} sceneNumber={sceneCounter} />
          </Sequence>
        );
      })}

      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 8,
          backgroundColor: "rgba(148, 163, 184, 0.2)",
          zIndex: 10,
        }}
      >
        <div
          style={{
            width: `${progress * 100}%`,
            height: "100%",
            backgroundColor: "#38bdf8",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
