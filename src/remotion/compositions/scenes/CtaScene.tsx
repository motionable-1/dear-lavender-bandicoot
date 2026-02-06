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
  weights: ["400", "500", "600"],
  subsets: ["latin"],
});

const ACCENT = "#F56B3D";

export const CtaScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Central glow
  const glowScale = spring({
    frame,
    fps,
    delay: 0,
    config: { damping: 20, stiffness: 60 },
  });
  const glowPulse = 0.4 + Math.sin((frame / fps) * 2) * 0.15;

  // Logo
  const logoProgress = spring({
    frame,
    fps,
    delay: 5,
    config: { damping: 12, stiffness: 100 },
  });
  const logoScale = interpolate(logoProgress, [0, 1], [0.5, 1]);
  const logoRotation = interpolate(logoProgress, [0, 1], [-90, 0]);

  // Title
  const titleOpacity = interpolate(frame, [20, 38], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Subtitle
  const subProgress = spring({
    frame,
    fps,
    delay: 40,
    config: { damping: 15 },
  });
  const subY = interpolate(subProgress, [0, 1], [20, 0]);

  // CTA
  const ctaProgress = spring({
    frame,
    fps,
    delay: 55,
    config: { damping: 10, stiffness: 80 },
  });
  const ctaScale = interpolate(ctaProgress, [0, 1], [0.7, 1]);

  // Shimmer
  const shimmerX = interpolate(frame % 60, [0, 60], [-100, 300]);

  // Badges
  const badge1 = spring({ frame, fps, delay: 65, config: { damping: 15 } });
  const badge2 = spring({ frame, fps, delay: 72, config: { damping: 15 } });

  // Floating particles
  const particles = Array.from({ length: 8 }, (_, i) => {
    const t = frame / fps + i * 0.5;
    const angle = (i / 8) * Math.PI * 2 + t * 0.5;
    const radius = 200 + Math.sin(t * 0.8 + i) * 40;
    const x = 960 + Math.cos(angle) * radius;
    const y = 400 + Math.sin(angle) * radius * 0.6;
    const size = 4 + Math.sin(t * 2 + i * 0.7) * 2;
    const opacity = 0.3 + Math.sin(t * 3 + i) * 0.2;

    const particleFadeIn = interpolate(frame, [0, 30], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    return { x, y, size, opacity: opacity * particleFadeIn };
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#09090B" }}>
      <FloatingOrbs fadeIn={false} />

      {/* Central glow */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "42%",
          width: 500,
          height: 500,
          marginLeft: -250,
          marginTop: -250,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(245, 107, 61, ${glowPulse}) 0%, transparent 70%)`,
          transform: `scale(${glowScale})`,
          filter: "blur(60px)",
        }}
      />

      {/* Floating particles */}
      {particles.map((p, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            borderRadius: "50%",
            backgroundColor: ACCENT,
            opacity: p.opacity,
          }}
        />
      ))}

      {/* Logo */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "28%",
          transform: `translate(-50%, -50%) scale(${logoScale}) rotate(${logoRotation}deg)`,
          opacity: logoProgress,
        }}
      >
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: 22,
            background: `linear-gradient(135deg, ${ACCENT}, #FF9F70)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: `0 0 50px rgba(245, 107, 61, 0.5)`,
          }}
        >
          <Img
            src="https://api.iconify.design/ph/link-bold.svg?color=%23ffffff&width=44"
            style={{ width: 44, height: 44 }}
          />
        </div>
      </div>

      {/* Title */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "44%",
          transform: "translate(-50%, -50%)",
          width: "80%",
          textAlign: "center",
          opacity: titleOpacity,
        }}
      >
        <TextAnimation
          className="text-balance"
          style={{
            fontFamily: headingFont,
            fontSize: 64,
            fontWeight: 700,
            color: "#FAFAFA",
            lineHeight: 1.15,
            letterSpacing: -1,
          }}
          startFrom={20}
          createTimeline={({ textRef, tl, SplitText }) => {
            const split = new SplitText(textRef.current, { type: "chars" });
            tl.from(split.chars, {
              opacity: 0,
              y: 50,
              scale: 0.8,
              duration: 0.6,
              stagger: 0.025,
              ease: "back.out(1.7)",
            });
            return tl;
          }}
        >
          Start Building Today
        </TextAnimation>
      </div>

      {/* Subtitle */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "56%",
          transform: `translate(-50%, -50%) translateY(${subY}px)`,
          opacity: subProgress,
          width: "60%",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: bodyFont,
            fontSize: 22,
            color: "rgba(255, 255, 255, 0.5)",
            lineHeight: 1.5,
          }}
        >
          Join thousands of creators monetizing their knowledge
        </div>
      </div>

      {/* CTA Button */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "68%",
          transform: `translate(-50%, -50%) scale(${ctaScale})`,
          opacity: ctaProgress,
        }}
      >
        <div
          style={{
            fontFamily: headingFont,
            fontSize: 22,
            fontWeight: 700,
            color: "#FAFAFA",
            backgroundColor: ACCENT,
            borderRadius: 14,
            padding: "18px 50px",
            boxShadow: `0 0 40px rgba(245, 107, 61, 0.6), 0 4px 24px rgba(0,0,0,0.4)`,
            overflow: "hidden",
            position: "relative" as const,
            letterSpacing: 0.5,
          }}
        >
          superlinks.ai
          <div
            style={{
              position: "absolute",
              top: 0,
              left: `${shimmerX}%`,
              width: "25%",
              height: "100%",
              background:
                "linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)",
              pointerEvents: "none",
            }}
          />
        </div>
      </div>

      {/* Badges */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "78%",
          transform: "translate(-50%, -50%)",
          display: "flex",
          gap: 24,
        }}
      >
        <div
          style={{
            fontFamily: bodyFont,
            fontSize: 14,
            color: "rgba(255, 255, 255, 0.35)",
            opacity: badge1,
            transform: `translateY(${interpolate(badge1, [0, 1], [15, 0])}px)`,
          }}
        >
          ✓ No credit card required
        </div>
        <div
          style={{
            fontFamily: bodyFont,
            fontSize: 14,
            color: "rgba(255, 255, 255, 0.35)",
            opacity: badge2,
            transform: `translateY(${interpolate(badge2, [0, 1], [15, 0])}px)`,
          }}
        >
          ✓ Setup in under 5 minutes
        </div>
      </div>
    </AbsoluteFill>
  );
};
