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
  title?: string;
  subtitle?: string;
  outro?: string;
};

const AnimatedLine: React.FC<{
  text: string;
  fontSize: number;
  color?: string;
  delay?: number;
}> = ({ text, fontSize, color = "#f8fafc", delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  const translateY = interpolate(progress, [0, 1], [36, 0]);
  const opacity = interpolate(frame - delay, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        color,
        fontSize,
        fontWeight: 700,
        opacity,
        transform: `translateY(${translateY}px)`,
        textAlign: "center",
        padding: "0 48px",
        lineHeight: 1.3,
      }}
    >
      {text}
    </div>
  );
};

export const MyComponent: React.FC<Props> = ({
  title = "Remotion + Termux",
  subtitle = "فيديو دقيقة كاملة عبر GitHub Actions",
  outro = "نهاية الدقيقة الأولى",
}) => {
  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #090d16 0%, #172554 100%)",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <Sequence from={0} durationInFrames={600}>
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", gap: 18 }}>
          <AnimatedLine text={title} fontSize={84} color="#38bdf8" />
          <AnimatedLine text={subtitle} fontSize={42} color="#e2e8f0" delay={12} />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={600} durationInFrames={600}>
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
          <AnimatedLine text="الجزء الثاني — 20 إلى 40 ثانية" fontSize={60} color="#93c5fd" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={1200} durationInFrames={600}>
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
          <AnimatedLine text={outro} fontSize={72} color="#f8fafc" />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
