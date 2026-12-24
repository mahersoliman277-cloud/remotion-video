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

type SceneItem = {
  year: string;
  headline: string;
  detail: string;
  accent: string;
};

const SCENES: SceneItem[] = [
  {
    year: "1995",
    headline: "البداية في ستانفورد",
    detail: "لاري بيج وسيرجي برين يلتقيان ويبدآن مشروع BackRub",
    accent: "#38bdf8",
  },
  {
    year: "1996",
    headline: "ترتيب الروابط بذكاء",
    detail: "فكرة PageRank التي تقيس أهمية الصفحة حسب من يربط بها",
    accent: "#60a5fa",
  },
  {
    year: "1998",
    headline: "ولادة Google",
    detail: "تأسيس الشركة رسمياً في مرآب صغير بكاليفورنيا",
    accent: "#34d399",
  },
  {
    year: "2000",
    headline: "بساطة الصفحة الرئيسية",
    detail: "واجهة بيضاء وشريط بحث واحد تفوق على المنافسين",
    accent: "#fbbf24",
  },
  {
    year: "2004",
    headline: "Gmail والطرح العام",
    detail: "بريد بمساحة غير مسبوقة ودخول جوجل للبورصة",
    accent: "#f87171",
  },
  {
    year: "2005–2006",
    headline: "الخرائط ويوتيوب",
    detail: "Google Maps تغيّر الملاحة والاستحواذ على YouTube",
    accent: "#c084fc",
  },
  {
    year: "2008",
    headline: "أندرويد وكروم",
    detail: "نظام تشغيل للهواتف ومتصفح غيّر شكل الويب",
    accent: "#4ade80",
  },
  {
    year: "2015",
    headline: "إعادة الهيكلة",
    detail: "تأسيس Alphabet لتنظيم المشاريع الكبرى تحت مظلة واحدة",
    accent: "#38bdf8",
  },
  {
    year: "2020s",
    headline: "عصر الذكاء الاصطناعي",
    detail: "دمج النماذج الذكية في البحث والأدوات اليومية",
    accent: "#2dd4bf",
  },
  {
    year: "اليوم",
    headline: "مليارات الاستفسارات يومياً",
    detail: "من فكرة طالبين إلى بنية تحتية للمعلومة حول العالم",
    accent: "#facc15",
  },
];

const SceneCard: React.FC<{ scene: SceneItem; index: number }> = ({
  scene,
  index,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 130 },
  });

  const fadeOut = interpolate(
    frame,
    [durationInFrames - 15, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const yOffset = interpolate(enter, [0, 1], [40, 0]);

  return (
    <AbsoluteFill
      dir="rtl"
      style={{
        opacity: fadeOut,
        justifyContent: "center",
        padding: "0 88px",
        gap: 22,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div
          style={{
            backgroundColor: scene.accent,
            color: "#090d16",
            fontWeight: 900,
            fontSize: 34,
            padding: "8px 22px",
            borderRadius: 999,
            transform: `translateY(${yOffset}px)`,
          }}
        >
          {scene.year}
        </div>
        <div style={{ color: "#94a3b8", fontSize: 28, fontWeight: 600 }}>
          {String(index + 1).padStart(2, "0")} / {String(SCENES.length).padStart(2, "0")}
        </div>
      </div>

      <div
        style={{
          color: "#f8fafc",
          fontSize: 76,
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
          fontSize: 40,
          fontWeight: 500,
          lineHeight: 1.4,
          maxWidth: 1050,
          opacity: interpolate(frame, [6, 20], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {scene.detail}
      </div>
    </AbsoluteFill>
  );
};

export const MyComponent: React.FC<Props> = ({
  brandTitle = "قصة جوجل",
}) => {
  const sceneDuration = 180; // 6 ثواني × 10 مشاهد = 1800 فريم (دقيقة)

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 20% 20%, #1e293b 0%, #090d16 70%)",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <div
        dir="rtl"
        style={{
          position: "absolute",
          top: 38,
          right: 88,
          color: "#64748b",
          fontSize: 26,
          fontWeight: 700,
          letterSpacing: 0.5,
        }}
      >
        {brandTitle}
      </div>

      {SCENES.map((scene, index) => (
        <Sequence
          key={scene.year}
          from={index * sceneDuration}
          durationInFrames={sceneDuration}
        >
          <SceneCard scene={scene} index={index} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
