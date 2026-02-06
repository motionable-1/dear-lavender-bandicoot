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
import { GridLines } from "./GridLines";

const { fontFamily: headingFont } = loadSpaceGrotesk("normal", {
  weights: ["700"],
  subsets: ["latin"],
});
const { fontFamily: bodyFont } = loadInter("normal", {
  weights: ["400", "500"],
  subsets: ["latin"],
});

const ACCENT = "#F56B3D";

export const HeroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Logo entrance
  const logoScale = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 100 },
  });
  const logoRotation = interpolate(logoScale, [0, 1], [180, 0]);

  // Badge entrance
  const badgeProgress = spring({
    frame,
    fps,
    delay: 12,
    config: { damping: 15 },
  });
  const badgeY = interpolate(badgeProgress, [0, 1], [-30, 0]);

  // Title entrance
  const titleOpacity = interpolate(frame, [18, 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Subtitle
  const subOpacity = interpolate(frame, [40, 55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const subY = interpolate(frame, [40, 55], [20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // CTA button
  const ctaProgress = spring({
    frame,
    fps,
    delay: 55,
    config: { damping: 12, stiffness: 80 },
  });
  const ctaScale = interpolate(ctaProgress, [0, 1], [0.8, 1]);

  // Decorative ring
  const ringScale = spring({
    frame,
    fps,
    delay: 5,
    config: { damping: 20, stiffness: 60 },
  });
  const ringRotation = frame * 0.3;

  // Shimmer on CTA
  const shimmerX = interpolate(frame, [60, 90], [-100, 200], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#09090B" }}>
      <FloatingOrbs />
      <GridLines delay={5} />

      {/* Decorative ring behind logo */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "28%",
          width: 200,
          height: 200,
          marginLeft: -100,
          marginTop: -100,
          border: `2px solid rgba(245, 107, 61, 0.15)`,
          borderRadius: "50%",
          transform: `scale(${ringScale}) rotate(${ringRotation}deg)`,
          opacity: 0.5,
        }}
      />

      {/* Link icon / Logo */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "28%",
          transform: `translate(-50%, -50%) scale(${logoScale}) rotate(${logoRotation}deg)`,
        }}
      >
        <div
          style={{
            width: 90,
            height: 90,
            borderRadius: 24,
            background: `linear-gradient(135deg, ${ACCENT}, #FF9F70)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: `0 0 60px rgba(245, 107, 61, 0.4), 0 0 120px rgba(245, 107, 61, 0.15)`,
          }}
        >
          <Img
            src="https://api.iconify.design/ph/link-bold.svg?color=%23ffffff&width=48"
            style={{ width: 48, height: 48 }}
          />
        </div>
      </div>

      {/* AI Badge */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "42%",
          transform: `translate(-50%, -50%) translateY(${badgeY}px)`,
          opacity: badgeProgress,
        }}
      >
        <div
          style={{
            fontFamily: bodyFont,
            fontSize: 14,
            fontWeight: 500,
            color: ACCENT,
            backgroundColor: "rgba(245, 107, 61, 0.1)",
            border: "1px solid rgba(245, 107, 61, 0.25)",
            borderRadius: 100,
            padding: "8px 20px",
            letterSpacing: 1.5,
            textTransform: "uppercase",
          }}
        >
          ✦ AI-Powered Platform
        </div>
      </div>

      {/* Title */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "52%",
          transform: "translate(-50%, -50%)",
          width: "85%",
          textAlign: "center",
          opacity: titleOpacity,
        }}
      >
        <TextAnimation
          className="text-balance"
          style={{
            fontFamily: headingFont,
            fontSize: 72,
            fontWeight: 700,
            color: "#FAFAFA",
            lineHeight: 1.1,
            letterSpacing: -1,
          }}
          startFrom={18}
          createTimeline={({ textRef, tl, SplitText }) => {
            const split = new SplitText(textRef.current, { type: "words" });
            tl.from(split.words, {
              opacity: 0,
              y: 40,
              rotationX: -40,
              duration: 0.7,
              stagger: 0.08,
              ease: "back.out(1.4)",
            });
            return tl;
          }}
        >
          Turn Knowledge Into Income
        </TextAnimation>
      </div>

      {/* Subtitle */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "68%",
          transform: `translate(-50%, -50%) translateY(${subY}px)`,
          opacity: subOpacity,
          width: "70%",
          textAlign: "center",
        }}
      >
        <TextAnimation
          style={{
            fontFamily: bodyFont,
            fontSize: 24,
            color: "rgba(255, 255, 255, 0.6)",
            lineHeight: 1.5,
          }}
          startFrom={40}
          createTimeline={({ textRef, tl, SplitText }) => {
            const split = new SplitText(textRef.current, { type: "words" });
            tl.from(split.words, {
              opacity: 0,
              y: 15,
              duration: 0.5,
              stagger: 0.04,
              ease: "power2.out",
            });
            return tl;
          }}
        >
          Create, launch, and monetize digital products with AI superpowers
        </TextAnimation>
      </div>

      {/* CTA Button */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "80%",
          transform: `translate(-50%, -50%) scale(${ctaScale})`,
          opacity: ctaProgress,
        }}
      >
        <div
          style={{
            fontFamily: bodyFont,
            fontSize: 18,
            fontWeight: 500,
            color: "#FAFAFA",
            backgroundColor: ACCENT,
            borderRadius: 12,
            padding: "16px 40px",
            boxShadow: `0 0 30px rgba(245, 107, 61, 0.5), 0 4px 20px rgba(0,0,0,0.3)`,
            overflow: "hidden",
            position: "relative" as const,
          }}
        >
          superlinks.ai
          {/* Shimmer */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: `${shimmerX}%`,
              width: "30%",
              height: "100%",
              background:
                "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)",
              pointerEvents: "none",
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
