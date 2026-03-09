/**
 * Branded Intro Composition
 * Animated intro with brand colors and typography
 */

import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Img,
  staticFile,
} from "remotion";
import { z } from "zod";
import { brandedIntroSchema } from "../Root";

type BrandedIntroProps = z.infer<typeof brandedIntroSchema>;

export const BrandedIntro: React.FC<BrandedIntroProps> = ({
  title,
  subtitle,
  primaryColor,
  secondaryColor,
  backgroundColor,
  textColor,
  fontFamily,
  logoUrl,
  animationStyle,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Animation calculations based on style
  const getAnimationValues = () => {
    switch (animationStyle) {
      case "fade":
        return {
          opacity: interpolate(frame, [0, 20], [0, 1], {
            extrapolateRight: "clamp",
          }),
          scale: 1,
          translateY: 0,
        };

      case "slide":
        return {
          opacity: interpolate(frame, [0, 15], [0, 1], {
            extrapolateRight: "clamp",
          }),
          scale: 1,
          translateY: interpolate(frame, [0, 25], [50, 0], {
            extrapolateRight: "clamp",
          }),
        };

      case "zoom":
        return {
          opacity: interpolate(frame, [0, 15], [0, 1], {
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [0, 30], [0.5, 1], {
            extrapolateRight: "clamp",
          }),
          translateY: 0,
        };

      case "spring":
      default:
        return {
          opacity: interpolate(frame, [0, 10], [0, 1], {
            extrapolateRight: "clamp",
          }),
          scale: spring({
            frame,
            fps,
            config: { damping: 12, stiffness: 200 },
          }),
          translateY: 0,
        };
    }
  };

  const { opacity, scale, translateY } = getAnimationValues();

  // Staggered animations for subtitle
  const subtitleDelay = 15;
  const subtitleOpacity = interpolate(
    frame - subtitleDelay,
    [0, 20],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const subtitleTranslateY = interpolate(
    frame - subtitleDelay,
    [0, 20],
    [20, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Gradient animation
  const gradientPosition = interpolate(frame, [0, 90], [0, 100]);

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(135deg, ${backgroundColor} 0%, ${secondaryColor}22 ${gradientPosition}%)`,
        fontFamily,
      }}
    >
      {/* Animated background accent */}
      <div
        style={{
          position: "absolute",
          width: "150%",
          height: "150%",
          top: "-25%",
          left: "-25%",
          background: `radial-gradient(circle at 30% 30%, ${primaryColor}20 0%, transparent 50%)`,
          transform: `rotate(${frame * 0.5}deg)`,
        }}
      />

      {/* Content container */}
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: 80,
        }}
      >
        {/* Logo */}
        {logoUrl && (
          <div
            style={{
              marginBottom: 40,
              opacity,
              transform: `scale(${scale})`,
            }}
          >
            <Img
              src={logoUrl.startsWith("http") ? logoUrl : staticFile(logoUrl)}
              style={{
                width: 150,
                height: "auto",
              }}
            />
          </div>
        )}

        {/* Title */}
        <h1
          style={{
            fontSize: Math.min(width / 12, 96),
            fontWeight: 700,
            color: textColor,
            textAlign: "center",
            margin: 0,
            opacity,
            transform: `scale(${scale}) translateY(${translateY}px)`,
            textShadow: `0 4px 30px ${primaryColor}40`,
          }}
        >
          {title}
        </h1>

        {/* Animated underline */}
        <div
          style={{
            width: interpolate(frame, [10, 40], [0, Math.min(title.length * 20, 400)], {
              extrapolateRight: "clamp",
            }),
            height: 4,
            background: `linear-gradient(90deg, ${primaryColor}, ${secondaryColor})`,
            borderRadius: 2,
            marginTop: 20,
            marginBottom: 20,
          }}
        />

        {/* Subtitle */}
        {subtitle && (
          <p
            style={{
              fontSize: Math.min(width / 40, 32),
              fontWeight: 400,
              color: textColor,
              textAlign: "center",
              margin: 0,
              opacity: subtitleOpacity,
              transform: `translateY(${subtitleTranslateY}px)`,
            }}
          >
            {subtitle}
          </p>
        )}
      </AbsoluteFill>

      {/* Corner accent */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          right: 0,
          width: 300,
          height: 300,
          background: `linear-gradient(135deg, transparent 50%, ${primaryColor}15 100%)`,
          clipPath: "polygon(100% 0, 100% 100%, 0 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
