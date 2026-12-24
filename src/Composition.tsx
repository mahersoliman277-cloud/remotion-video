import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export type Props = {
  brandTitle?: string;
};

type Cut =
  | {
      kind: "graph";
      year: string;
      title: string;
      caption: string;
      accent: string;
      durationInFrames: number;
    }
  | {
      kind: "search";
      year: string;
      query: string;
      note: string;
      accent: string;
      durationInFrames: number;
    }
  | {
      kind: "stat";
      big: string;
      year: string;
      title: string;
      accent: string;
      durationInFrames: number;
    }
  | {
      kind: "split";
      leftLabel: string;
      rightLabel: string;
      year: string;
      accent: string;
      durationInFrames: number;
    }
  | {
      kind: "flash";
      tag: string;
      sfx: "click" | "sub";
      bg: string;
      fg: string;
      durationInFrames: number;
    };

const CUTS: Cut[] = [
  { kind: "flash", tag: "1995", sfx: "sub", bg: "#f8fafc", fg: "#090d16", durationInFrames: 18 },
  { kind: "graph", year: "1995–1996", title: "شبكة BackRub", caption: "ترتيب الروابط حسب ثقة الصفحات لا الكلمات فقط", accent: "#38bdf8", durationInFrames: 270 },
  { kind: "flash", tag: "CUT", sfx: "click", bg: "#38bdf8", fg: "#090d16", durationInFrames: 14 },
  { kind: "search", year: "1998", title: "", query: "google.com — garage startup", note: "لاري بيج وسيرجي برين يبدآن من مرآب صغير", accent: "#34d399", durationInFrames: 270 } as any,
  { kind: "stat", big: "01", year: "2000", title: "شريط واحد كسر بوابات الإنترنت المزدحمة", accent: "#fbbf24", durationInFrames: 240 },
  { kind: "flash", tag: "1GB", sfx: "click", bg: "#f87171", fg: "#090d16", durationInFrames: 16 },
  { kind: "search", year: "2004", query: "Gmail + IPO", note: "سعة غير مسبوقة ودخول جوجل للبورصة", accent: "#f87171", durationInFrames: 260 },
  { kind: "flash", tag: "MAPS", sfx: "click", bg: "#a78bfa", fg: "#090d16", durationInFrames: 15 },
  { kind: "stat", big: "2005", year: "MAPS", title: "تحويل الخرائط إلى ملاحة لحظية", accent: "#a78bfa", durationInFrames: 220 },
  { kind: "flash", tag: "PLAY", sfx: "sub", bg: "#ef4444", fg: "#ffffff", durationInFrames: 20 },
  { kind: "split", year: "2006", leftLabel: "YouTube", rightLabel: "VIDEO ERA", accent: "#ef4444", durationInFrames: 270 },
  { kind: "stat", big: "2008", year: "ANDROID & CHROME", title: "الهواتف والمتصفح يفتحان الباب للجميع", accent: "#4ade80", durationInFrames: 280 },
  { kind: "flash", tag: "ABC", sfx: "sub", bg: "#38bdf8", fg: "#090d16", durationInFrames: 18 },
  { kind: "split", year: "2015", leftLabel: "GOOGLE", rightLabel: "ALPHABET", accent: "#38bdf8", durationInFrames: 260 },
  { kind: "graph", year: "2016–2019", title: "طبقات الفهم العميق", caption: "ترجمة فورية وفهم للسياق خلف الكواليس", accent: "#c084fc", durationInFrames: 260 },
  { kind: "flash", tag: "AI", sfx: "sub", bg: "#22d3ee", fg: "#090d16", durationInFrames: 20 },
  { kind: "stat", big: "NOW", year: "2020s+", title: "من تجربة طالبين إلى بنية تحتية عالمية", accent: "#facc15", durationInFrames: 422 },
];

const GridBg: React.FC<{ shift: number }> = ({ shift }) => (
  <AbsoluteFill
    style={{
      backgroundColor: "#070b14",
      backgroundImage:
        "linear-gradient(to right, rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.08) 1px, transparent 1px)",
      backgroundSize: "64px 64px",
      backgroundPosition: `${shift}px ${shift * 0.5}px`,
    }}
  />
);

const GraphCut: React.FC<{ cut: Extract<Cut, { kind: "graph" }> }> = ({ cut }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const zoom = interpolate(frame, [0, durationInFrames], [1, 1.09]);
  const dash = interpolate(frame, [0, 45], [420, 0], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill dir="rtl" style={{ transform: `scale(${zoom})`, padding: "76px 96px", justifyContent: "space-between" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ color: cut.accent, fontSize: 30, fontWeight: 900 }}>{cut.year}</span>
        <span style={{ color: "#64748b", fontSize: 22, fontWeight: 700 }}>NODE GRAPH</span>
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 40 }}>
        <div style={{ maxWidth: 680 }}>
          <div style={{ color: "#f8fafc", fontSize: 78, fontWeight: 900, lineHeight: 1.08 }}>{cut.title}</div>
          <div style={{ color: "#cbd5e1", fontSize: 34, marginTop: 18, lineHeight: 1.4 }}>{cut.caption}</div>
        </div>
        <svg viewBox="0 0 320 220" width="340" height="240">
          <line x1="60" y1="110" x2="170" y2="55" stroke={cut.accent} strokeWidth="5" strokeDasharray="420" strokeDashoffset={dash} />
          <line x1="60" y1="110" x2="170" y2="165" stroke="#94a3b8" strokeWidth="4" strokeDasharray="420" strokeDashoffset={dash} />
          <line x1="170" y1="55" x2="270" y2="110" stroke={cut.accent} strokeWidth="5" strokeDasharray="420" strokeDashoffset={dash} />
          <line x1="170" y1="165" x2="270" y2="110" stroke={cut.accent} strokeWidth="5" strokeDasharray="420" strokeDashoffset={dash} />
          <circle cx="60" cy="110" r="22" fill="#0f172a" stroke="#f8fafc" strokeWidth="5" />
          <circle cx="170" cy="55" r="18" fill="#0f172a" stroke={cut.accent} strokeWidth="5" />
          <circle cx="170" cy="165" r="18" fill="#0f172a" stroke={cut.accent} strokeWidth="5" />
          <circle cx="270" cy="110" r="28" fill={cut.accent} />
        </svg>
      </div>
      <div style={{ height: 2, backgroundColor: "rgba(148,163,184,0.2)" }} />
    </AbsoluteFill>
  );
};

const SearchCut: React.FC<{ cut: Extract<Cut, { kind: "search" }> }> = ({ cut }) => {
  const frame = useCurrentFrame();
  const typedChars = Math.min(cut.query.length, Math.floor(frame / 2.2));
  const typed = cut.query.slice(0, typedChars);
  const lift = interpolate(frame, [0, 24], [50, 0], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill dir="rtl" style={{ justifyContent: "center", alignItems: "center", padding: "0 90px" }}>
      <div
        style={{
          width: "100%",
          maxWidth: 1020,
          backgroundColor: "rgba(15, 23, 42, 0.92)",
          border: `2px solid ${cut.accent}88`,
          borderRadius: 28,
          padding: "46px 52px",
          transform: `translateY(${lift}px)`,
          boxShadow: `0 24px 80px ${cut.accent}22`,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 24 }}>
          <span style={{ backgroundColor: cut.accent, color: "#090d16", fontWeight: 900, fontSize: 26, padding: "4px 18px", borderRadius: 999 }}>{cut.year}</span>
          <span style={{ color: "#94a3b8", fontSize: 22 }}>QUERY</span>
        </div>
        <div style={{ color: "#f8fafc", fontSize: 58, fontWeight: 800, fontFamily: "monospace", direction: "ltr", textAlign: "left" }}>
          {typed}
          <span style={{ color: cut.accent, opacity: frame % 16 < 8 ? 1 : 0 }}>|</span>
        </div>
        <div style={{ color: "#cbd5e1", fontSize: 34, marginTop: 28 }}>{cut.note}</div>
      </div>
    </AbsoluteFill>
  );
};

const StatCut: React.FC<{ cut: Extract<Cut, { kind: "stat" }> }> = ({ cut }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 12, stiffness: 180 } });
  const panX = interpolate(frame, [0, 180], [24, -24], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill dir="rtl" style={{ justifyContent: "center", padding: "0 88px", transform: `translateX(${panX}px)` }}>
      <div style={{ color: cut.accent, fontSize: 26, fontWeight: 800, letterSpacing: 2 }}>{cut.year}</div>
      <div style={{ color: "#f8fafc", fontSize: 210, fontWeight: 900, lineHeight: 0.92, transform: `scale(${0.7 + s * 0.3})` }}>{cut.big}</div>
      <div style={{ color: "#e2e8f0", fontSize: 48, fontWeight: 700, marginTop: 18, maxWidth: 980 }}>{cut.title}</div>
    </AbsoluteFill>
  );
};

const SplitCut: React.FC<{ cut: Extract<Cut, { kind: "split" }> }> = ({ cut }) => {
  const frame = useCurrentFrame();
  const slide = interpolate(frame, [0, 18], [160, 0], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ flexDirection: "row" }}>
      <div style={{ flex: 1, backgroundColor: "#0f172a", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", transform: `translateX(${-slide}px)` }}>
        <span style={{ color: "#94a3b8", fontSize: 24, fontWeight: 800 }}>{cut.year}</span>
        <span style={{ color: "#f8fafc", fontSize: 82, fontWeight: 900 }}>{cut.leftLabel}</span>
      </div>
      <div style={{ flex: 1, backgroundColor: cut.accent, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", transform: `translateX(${slide}px)` }}>
        <span style={{ color: "#090d16", fontSize: 24, fontWeight: 900 }}>SHIFT</span>
        <span style={{ color: "#090d16", fontSize: 82, fontWeight: 900 }}>{cut.rightLabel}</span>
      </div>
    </AbsoluteFill>
  );
};

const FlashCut: React.FC<{ cut: Extract<Cut, { kind: "flash" }> }> = ({ cut }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const sc = interpolate(frame, [0, durationInFrames], [1.3, 0.92]);
  return (
    <AbsoluteFill style={{ backgroundColor: cut.bg, justifyContent: "center", alignItems: "center" }}>
      <div style={{ color: cut.fg, fontSize: 132, fontWeight: 900, transform: `scale(${sc})` }}>{cut.tag}</div>
    </AbsoluteFill>
  );
};

export const MyComponent: React.FC<Props> = ({ brandTitle = "GOOGLE // CUT" }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  let cursor = 0;
  const progress = Math.min(1, Math.max(0, frame / durationInFrames));

  return (
    <AbsoluteFill style={{ fontFamily: "'Noto Sans Arabic', system-ui, sans-serif" }}>
      <GridBg shift={-(frame * 0.45) % 64} />

      <div style={{ position: "absolute", top: 26, right: 44, color: "rgba(248,250,252,0.45)", fontSize: 20, fontWeight: 800, zIndex: 20 }}>
        {brandTitle}
      </div>

      {CUTS.map((cut, i) => {
        const from = cursor;
        cursor += cut.durationInFrames;

        if (cut.kind === "flash") {
          return (
            <Sequence key={i} from={from} durationInFrames={cut.durationInFrames}>
              <Audio src={staticFile(`sfx/${cut.sfx}.wav`)} volume={0.75} />
              <FlashCut cut={cut} />
            </Sequence>
          );
        }

        return (
          <Sequence key={i} from={from} durationInFrames={cut.durationInFrames}>
            <Audio src={staticFile("sfx/whoosh.wav")} volume={0.45} />
            {cut.kind === "graph" && <GraphCut cut={cut} />}
            {cut.kind === "search" && <SearchCut cut={cut} />}
            {cut.kind === "stat" && <StatCut cut={cut} />}
            {cut.kind === "split" && <SplitCut cut={cut} />}
          </Sequence>
        );
      })}

      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 7, backgroundColor: "rgba(148,163,184,0.2)", zIndex: 20 }}>
        <div style={{ width: `${progress * 100}%`, height: "100%", backgroundColor: "#38bdf8" }} />
      </div>
    </AbsoluteFill>
  );
};
