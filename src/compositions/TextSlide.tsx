/**
 * Text Slide Composition
 * Simple text slide with animations
 */

import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Easing,
} from "remotion";
import { z } from "zod";
import { textSlideSchema } from "../Root";

type TextSlideProps = z.infer<typeof textSlideSchema>;

export const TextSlide: React.FC<TextSlideProps> = ({
  title,
  content,
  backgroundColor,
  textColor,
  accentColor,
  fontFamily,
  titleSize,
  contentSize,
  alignment,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Title animation
  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  const titleScale = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 200 },
  });

  // Content animation (staggered)
  const contentDelay = 20;
  const contentOpacity = interpolate(
    frame - contentDelay,
    [0, 25],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const contentTranslateY = interpolate(
    frame - contentDelay,
    [0, 25],
    [30, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  // Fade out at the end
  const fadeOutStart = durationInFrames - 20;
  const fadeOut = interpolate(
    frame,
    [fadeOutStart, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Accent line animation
  const lineWidth = interpolate(frame, [10, 35], [0, 100], {
    extrapolateRight: "clamp",
  });

  const alignmentStyles: React.CSSProperties = {
    textAlign: alignment,
    alignItems:
      alignment === "left"
        ? "flex-start"
        : alignment === "right"
        ? "flex-end"
        : "center",
  };

  return (
    <AbsoluteFill
      style={{
        backgroundColor,
        fontFamily,
        opacity: fadeOut,
      }}
    >
      {/* Background pattern */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(${accentColor}10 1px, transparent 1px)`,
          backgroundSize: "30px 30px",
          opacity: 0.5,
        }}
      />

      {/* Content container */}
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px 120px",
          ...alignmentStyles,
        }}
      >
        {/* Title */}
        <h1
          style={{
            fontSize: titleSize,
            fontWeight: 700,
            color: textColor,
            margin: 0,
            marginBottom: 20,
            opacity: titleOpacity,
            transform: `scale(${titleScale})`,
            ...alignmentStyles,
          }}
        >
          {title}
        </h1>

        {/* Accent line */}
        <div
          style={{
            width: `${lineWidth}px`,
            height: 4,
            backgroundColor: accentColor,
            borderRadius: 2,
            marginBottom: 30,
          }}
        />

        {/* Content */}
        <p
          style={{
            fontSize: contentSize,
            fontWeight: 400,
            color: textColor,
            margin: 0,
            maxWidth: 900,
            lineHeight: 1.6,
            opacity: contentOpacity,
            transform: `translateY(${contentTranslateY}px)`,
            ...alignmentStyles,
          }}
        >
          {content}
        </p>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
