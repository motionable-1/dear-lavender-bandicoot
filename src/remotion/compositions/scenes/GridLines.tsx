import React from "react";
import { useCurrentFrame, interpolate, Easing } from "remotion";

export const GridLines: React.FC<{
  color?: string;
  opacity?: number;
  spacing?: number;
  delay?: number;
}> = ({
  color = "rgba(245, 107, 61, 0.06)",
  opacity = 1,
  spacing = 80,
  delay = 0,
}) => {
  const frame = useCurrentFrame();

  const fadeIn = interpolate(frame, [delay, delay + 40], [0, opacity], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity: fadeIn,
        backgroundImage: `
          linear-gradient(${color} 1px, transparent 1px),
          linear-gradient(90deg, ${color} 1px, transparent 1px)
        `,
        backgroundSize: `${spacing}px ${spacing}px`,
      }}
    />
  );
};
