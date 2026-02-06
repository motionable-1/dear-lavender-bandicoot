import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Easing,
  Img,
} from "remotion";
import { TextAnimation } from "../../library/components/text/TextAnimation";
import { loadFont as loadSpaceGrotesk } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { FloatingOrbs } from "./FloatingOrbs";

const { fontFamily: headingFont } = loadSpaceGrotesk("normal", {
  weights: ["700"],
  subsets: ["latin"],
});
const { fontFamily: bodyFont } = loadInter("normal", {
  weights: ["400", "500"],
  subsets: ["latin"],
});

const ACCENT = "#F56B3D";

interface Feature {
  icon: string;
  title: string;
  description: string;
}

const FEATURES: Feature[] = [
  {
    icon: "https://api.iconify.design/ph/file-text-bold.svg?color=%23F56B3D&width=36",
    title: "Digital Products",
    description: "Courses, PDFs & toolkits",
  },
  {
    icon: "https://api.iconify.design/ph/link-bold.svg?color=%23F56B3D&width=36",
    title: "Link-in-Bio",
    description: "Custom landing pages",
  },
  {
    icon: "https://api.iconify.design/ph/envelope-simple-bold.svg?color=%23F56B3D&width=36",
    title: "AI Email Campaigns",
    description: "Smart automation",
  },
  {
    icon: "https://api.iconify.design/ph/credit-card-bold.svg?color=%23F56B3D&width=36",
    title: "Instant Payments",
    description: "Built-in processing",
  },
  {
    icon: "https://api.iconify.design/ph/chart-line-up-bold.svg?color=%23F56B3D&width=36",
    title: "Smart Analytics",
    description: "Real-time insights",
  },
  {
    icon: "https://api.iconify.design/ph/rocket-launch-bold.svg?color=%23F56B3D&width=36",
    title: "Launch Workflows",
    description: "AI-guided playbooks",
  },
];

const FeatureCard: React.FC<{
  feature: Feature;
  index: number;
  baseDelay: number;
}> = ({ feature, index, baseDelay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const delay = baseDelay + index * 6;
  const entrance = spring({
    frame,
    fps,
    delay,
    config: { damping: 14, stiffness: 100 },
  });
  const y = interpolate(entrance, [0, 1], [60, 0]);
  const scale = interpolate(entrance, [0, 1], [0.85, 1]);

  // Subtle floating
  const t = (frame - delay) / fps;
  const floatY = Math.sin(t * 1.2 + index * 0.8) * 3;

  // Glow pulse
  const glowIntensity = 0.15 + Math.sin(t * 2 + index * 1.2) * 0.08;

  const col = index % 3;
  const row = Math.floor(index / 3);
  const cardWidth = 340;
  const cardHeight = 130;
  const gapX = 40;
  const gapY = 30;
  const gridWidth = cardWidth * 3 + gapX * 2;
  const startX = (1920 - gridWidth) / 2;
  const startY = 380;

  return (
    <div
      style={{
        position: "absolute",
        left: startX + col * (cardWidth + gapX),
        top: startY + row * (cardHeight + gapY) + floatY,
        width: cardWidth,
        height: cardHeight,
        transform: `translateY(${y}px) scale(${scale})`,
        opacity: entrance,
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(255, 255, 255, 0.04)",
          border: "1px solid rgba(245, 107, 61, 0.15)",
          borderRadius: 16,
          padding: "20px 24px",
          backdropFilter: "blur(10px)",
          boxShadow: `0 0 30px rgba(245, 107, 61, ${glowIntensity})`,
          display: "flex",
          alignItems: "center",
          gap: 18,
        }}
      >
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: 14,
            backgroundColor: "rgba(245, 107, 61, 0.1)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <Img src={feature.icon} style={{ width: 36, height: 36 }} />
        </div>
        <div>
          <div
            style={{
              fontFamily: headingFont,
              fontSize: 18,
              fontWeight: 700,
              color: "#FAFAFA",
              marginBottom: 4,
            }}
          >
            {feature.title}
          </div>
          <div
            style={{
              fontFamily: bodyFont,
              fontSize: 14,
              color: "rgba(255, 255, 255, 0.5)",
            }}
          >
            {feature.description}
          </div>
        </div>
      </div>
    </div>
  );
};

export const FeaturesScene: React.FC = () => {
  const frame = useCurrentFrame();

  // Section title entrance
  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#09090B" }}>
      <FloatingOrbs fadeIn={false} />

      {/* Section label */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 140,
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
          Powerful Features
        </div>
      </div>

      {/* Section title */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 190,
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
          Everything You Need to Succeed
        </TextAnimation>
      </div>

      {/* Feature cards */}
      {FEATURES.map((feature, i) => (
        <FeatureCard key={i} feature={feature} index={i} baseDelay={25} />
      ))}
    </AbsoluteFill>
  );
};
