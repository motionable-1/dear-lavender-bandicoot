import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Easing,
} from "remotion";
import { Counter } from "../../library/components/text/Counter";
import { TextAnimation } from "../../library/components/text/TextAnimation";
import { loadFont as loadSpaceGrotesk } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { FloatingOrbs } from "./FloatingOrbs";

const { fontFamily: headingFont } = loadSpaceGrotesk("normal", {
  weights: ["700"],
  subsets: ["latin"],
});
const { fontFamily: bodyFont } = loadInter("normal", {
  weights: ["400", "500", "600"],
  subsets: ["latin"],
});

const ACCENT = "#F56B3D";

interface Stat {
  from: number;
  to: number;
  prefix?: string;
  suffix?: string;
  label: string;
  decimals?: number;
}

const STATS: Stat[] = [
  {
    from: 0,
    to: 10000,
    prefix: "",
    suffix: "+",
    label: "Creators Joined",
    decimals: 0,
  },
  {
    from: 0,
    to: 50,
    prefix: "$",
    suffix: "M+",
    label: "Revenue Generated",
    decimals: 0,
  },
  { from: 0, to: 99, suffix: "%", label: "Uptime SLA", decimals: 0 },
  { from: 0, to: 5, suffix: " min", label: "Setup Time", decimals: 0 },
];

const StatCard: React.FC<{ stat: Stat; index: number }> = ({ stat, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const delay = 20 + index * 8;
  const entrance = spring({
    frame,
    fps,
    delay,
    config: { damping: 12, stiffness: 80 },
  });
  const y = interpolate(entrance, [0, 1], [60, 0]);
  const scale = interpolate(entrance, [0, 1], [0.85, 1]);

  const t = (frame - delay) / fps;
  const floatY = Math.sin(t * 1.3 + index * 1.2) * 3;

  const cardWidth = 280;
  const gapX = 40;
  const totalWidth = cardWidth * 4 + gapX * 3;
  const startX = (1920 - totalWidth) / 2;

  return (
    <div
      style={{
        position: "absolute",
        left: startX + index * (cardWidth + gapX),
        top: 420 + floatY,
        width: cardWidth,
        transform: `translateY(${y}px) scale(${scale})`,
        opacity: entrance,
        textAlign: "center",
      }}
    >
      {/* Card bg */}
      <div
        style={{
          padding: "32px 20px",
          backgroundColor: "rgba(255, 255, 255, 0.03)",
          border: "1px solid rgba(245, 107, 61, 0.12)",
          borderRadius: 20,
          backdropFilter: "blur(8px)",
        }}
      >
        {/* Counter value */}
        <div
          style={{
            fontFamily: headingFont,
            fontSize: 48,
            fontWeight: 700,
            color: ACCENT,
            marginBottom: 8,
          }}
        >
          <Counter
            from={stat.from}
            to={stat.to}
            duration={1.8}
            delay={delay / fps}
            decimals={stat.decimals ?? 0}
            prefix={stat.prefix ?? ""}
            suffix={stat.suffix ?? ""}
            separator=","
            ease="smooth"
          />
        </div>

        {/* Label */}
        <div
          style={{
            fontFamily: bodyFont,
            fontSize: 16,
            color: "rgba(255, 255, 255, 0.5)",
            fontWeight: 500,
          }}
        >
          {stat.label}
        </div>
      </div>
    </div>
  );
};

export const StatsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Testimonial
  const quoteDelay = 60;
  const quoteProgress = spring({
    frame,
    fps,
    delay: quoteDelay,
    config: { damping: 15 },
  });
  const quoteY = interpolate(quoteProgress, [0, 1], [30, 0]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#09090B" }}>
      <FloatingOrbs fadeIn={false} />

      {/* Section label */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 150,
          transform: "translateX(-50%)",
          opacity: titleOpacity,
        }}
      >
        <div
          style={{
            fontFamily: bodyFont,
            fontSize: 14,
            fontWeight: 500,
            color: ACCENT,
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          Trusted by Creators
        </div>
      </div>

      {/* Title */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 200,
          transform: "translateX(-50%)",
          width: "80%",
          textAlign: "center",
          opacity: frame >= 5 ? 1 : 0,
        }}
      >
        <TextAnimation
          className="text-balance"
          style={{
            fontFamily: headingFont,
            fontSize: 52,
            fontWeight: 700,
            color: "#FAFAFA",
            lineHeight: 1.15,
          }}
          startFrom={5}
          createTimeline={({ textRef, tl, SplitText }) => {
            const split = new SplitText(textRef.current, { type: "words" });
            tl.from(split.words, {
              opacity: 0,
              y: 30,
              duration: 0.6,
              stagger: 0.06,
              ease: "back.out(1.4)",
            });
            return tl;
          }}
        >
          Built for Scale
        </TextAnimation>
      </div>

      {/* Stat cards */}
      {STATS.map((stat, i) => (
        <StatCard key={i} stat={stat} index={i} />
      ))}

      {/* Testimonial */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: 120,
          transform: `translateX(-50%) translateY(${quoteY}px)`,
          opacity: quoteProgress,
          width: "60%",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: bodyFont,
            fontSize: 18,
            fontStyle: "italic",
            color: "rgba(255, 255, 255, 0.45)",
            lineHeight: 1.6,
          }}
        >
          "The AI helped me create my entire course outline in minutes. Ready to
          launch!"
        </div>
        <div
          style={{
            fontFamily: bodyFont,
            fontSize: 14,
            color: "rgba(255, 255, 255, 0.3)",
            marginTop: 12,
          }}
        >
          — Beta Tester, Online Educator
        </div>
      </div>
    </AbsoluteFill>
  );
};
