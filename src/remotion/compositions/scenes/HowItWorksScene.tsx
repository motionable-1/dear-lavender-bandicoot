import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Easing,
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
  weights: ["400", "500", "600"],
  subsets: ["latin"],
});

const ACCENT = "#F56B3D";

interface Step {
  number: string;
  title: string;
  description: string;
  emoji: string;
}

const STEPS: Step[] = [
  {
    number: "01",
    title: "Sign Up",
    description: "Create your free account in seconds",
    emoji: "✦",
  },
  {
    number: "02",
    title: "Add Knowledge",
    description: "Upload content or let AI help create",
    emoji: "◆",
  },
  {
    number: "03",
    title: "Share & Sell",
    description: "Launch and start earning immediately",
    emoji: "▸",
  },
];

const StepCard: React.FC<{ step: Step; index: number }> = ({ step, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const delay = 20 + index * 15;
  const entrance = spring({
    frame,
    fps,
    delay,
    config: { damping: 12, stiffness: 80 },
  });
  const y = interpolate(entrance, [0, 1], [80, 0]);
  const scale = interpolate(entrance, [0, 1], [0.8, 1]);

  // Connector line animation
  const lineProgress = spring({
    frame,
    fps,
    delay: delay + 10,
    config: { damping: 20 },
  });

  // Float
  const t = (frame - delay) / fps;
  const floatY = Math.sin(t * 1.5 + index * 1.5) * 4;

  // Number glow pulse
  const glowPulse = 0.3 + Math.sin(t * 2.5) * 0.15;

  const cardWidth = 320;
  const gapX = 60;
  const totalWidth = cardWidth * 3 + gapX * 2;
  const startX = (1920 - totalWidth) / 2;
  const cardY = 370;

  return (
    <>
      {/* Step card */}
      <div
        style={{
          position: "absolute",
          left: startX + index * (cardWidth + gapX),
          top: cardY + floatY,
          width: cardWidth,
          transform: `translateY(${y}px) scale(${scale})`,
          opacity: entrance,
          textAlign: "center",
        }}
      >
        {/* Number circle */}
        <div
          style={{
            width: 70,
            height: 70,
            borderRadius: "50%",
            background: `linear-gradient(135deg, ${ACCENT}, #FF9F70)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 20px",
            boxShadow: `0 0 40px rgba(245, 107, 61, ${glowPulse})`,
          }}
        >
          <span
            style={{
              fontFamily: headingFont,
              fontSize: 28,
              fontWeight: 700,
              color: "#fff",
            }}
          >
            {step.number}
          </span>
        </div>

        {/* Title */}
        <div
          style={{
            fontFamily: headingFont,
            fontSize: 26,
            fontWeight: 700,
            color: "#FAFAFA",
            marginBottom: 10,
          }}
        >
          {step.title}
        </div>

        {/* Description */}
        <div
          style={{
            fontFamily: bodyFont,
            fontSize: 16,
            color: "rgba(255, 255, 255, 0.5)",
            lineHeight: 1.5,
          }}
        >
          {step.description}
        </div>
      </div>

      {/* Connector line */}
      {index < 2 && (
        <div
          style={{
            position: "absolute",
            left: startX + cardWidth / 2 + index * (cardWidth + gapX) + 50,
            top: cardY + 35,
            width: cardWidth + gapX - 100,
            height: 2,
            backgroundColor: "rgba(245, 107, 61, 0.2)",
            transformOrigin: "left center",
            transform: `scaleX(${lineProgress})`,
          }}
        >
          <div
            style={{
              width: `${lineProgress * 100}%`,
              height: "100%",
              background: `linear-gradient(90deg, ${ACCENT}, rgba(245, 107, 61, 0.3))`,
            }}
          />
        </div>
      )}
    </>
  );
};

export const HowItWorksScene: React.FC = () => {
  const frame = useCurrentFrame();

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
          How It Works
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
          Three Steps to Start Earning
        </TextAnimation>
      </div>

      {/* Steps */}
      {STEPS.map((step, i) => (
        <StepCard key={i} step={step} index={i} />
      ))}
    </AbsoluteFill>
  );
};
