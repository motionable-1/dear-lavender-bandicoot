import { Artifact, useCurrentFrame } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";

import { HeroScene } from "./scenes/HeroScene";
import { FeaturesScene } from "./scenes/FeaturesScene";
import { HowItWorksScene } from "./scenes/HowItWorksScene";
import { StatsScene } from "./scenes/StatsScene";
import { CtaScene } from "./scenes/CtaScene";

// Scene durations (in frames at 30fps)
const HERO_DUR = 120; // 4s
const FEATURES_DUR = 150; // 5s
const HOW_DUR = 130; // ~4.3s
const STATS_DUR = 140; // ~4.7s
const CTA_DUR = 130; // ~4.3s  (+buffer at end)

// Transition duration
const T_DUR = 20; // ~0.67s transition

export const Main: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <>
      {frame === 0 && (
        <Artifact content={Artifact.Thumbnail} filename="thumbnail.jpeg" />
      )}
      <TransitionSeries>
        {/* Scene 1: Hero Intro */}
        <TransitionSeries.Sequence durationInFrames={HERO_DUR}>
          <HeroScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T_DUR })}
        />

        {/* Scene 2: Features */}
        <TransitionSeries.Sequence durationInFrames={FEATURES_DUR}>
          <FeaturesScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-left" })}
          timing={linearTiming({ durationInFrames: T_DUR })}
        />

        {/* Scene 3: How It Works */}
        <TransitionSeries.Sequence durationInFrames={HOW_DUR}>
          <HowItWorksScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T_DUR })}
        />

        {/* Scene 4: Stats / Social Proof */}
        <TransitionSeries.Sequence durationInFrames={STATS_DUR}>
          <StatsScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: T_DUR })}
        />

        {/* Scene 5: CTA Closing */}
        <TransitionSeries.Sequence durationInFrames={CTA_DUR}>
          <CtaScene />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </>
  );
};
