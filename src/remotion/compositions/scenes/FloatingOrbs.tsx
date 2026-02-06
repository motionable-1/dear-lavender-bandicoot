import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";

interface OrbConfig {
  x: number;
  y: number;
  size: number;
  color: string;
  speed: number;
  delay: number;
  amplitude: number;
}

const DEFAULT_ORBS: OrbConfig[] = [
  {
    x: 15,
    y: 20,
    size: 180,
    color: "rgba(245, 107, 61, 0.15)",
    speed: 0.8,
    delay: 0,
    amplitude: 20,
  },
  {
    x: 80,
    y: 70,
    size: 220,
    color: "rgba(245, 107, 61, 0.1)",
    speed: 0.6,
    delay: 10,
    amplitude: 25,
  },
  {
    x: 60,
    y: 15,
    size: 140,
    color: "rgba(255, 150, 100, 0.08)",
    speed: 1.0,
    delay: 5,
    amplitude: 15,
  },
  {
    x: 25,
    y: 75,
    size: 160,
    color: "rgba(245, 107, 61, 0.06)",
    speed: 0.7,
    delay: 15,
    amplitude: 18,
  },
  {
    x: 90,
    y: 30,
    size: 100,
    color: "rgba(255, 180, 130, 0.1)",
    speed: 0.9,
    delay: 8,
    amplitude: 22,
  },
];

export const FloatingOrbs: React.FC<{
  orbs?: OrbConfig[];
  fadeIn?: boolean;
}> = ({ orbs = DEFAULT_ORBS, fadeIn = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const globalOpacity = fadeIn
    ? interpolate(frame, [0, 30], [0, 1], {
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      })
    : 1;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        opacity: globalOpacity,
      }}
    >
      {orbs.map((orb, i) => {
        const t = (frame - orb.delay) / fps;
        const floatX = Math.sin(t * orb.speed) * orb.amplitude;
        const floatY = Math.cos(t * orb.speed * 0.7) * orb.amplitude * 0.8;
        const scale = 1 + Math.sin(t * orb.speed * 0.5) * 0.1;

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${orb.x}%`,
              top: `${orb.y}%`,
              width: orb.size,
              height: orb.size,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
              transform: `translate(${floatX}px, ${floatY}px) scale(${scale})`,
              filter: "blur(40px)",
            }}
          />
        );
      })}
    </div>
  );
};
