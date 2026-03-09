/**
 * Logo Reveal Composition
 * Animated logo reveal with effects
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
  Easing,
} from "remotion";
import { z } from "zod";
import { logoRevealSchema } from "../Root";

type LogoRevealProps = z.infer<typeof logoRevealSchema>;

export const LogoReveal: React.FC<LogoRevealProps> = ({
  logoUrl,
  backgroundColor,
  accentColor,
  animationDuration,
  showTagline,
  tagline,
  taglineColor,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Logo animation
  const logoScale = spring({
    frame,
    fps,
    config: { damping: 10, stiffness: 100 },
    durationInFrames: animationDuration,
  });

  const logoOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Glow effect animation
  const glowIntensity = interpolate(
    frame,
    [20, 40, 60, 80],
    [0, 1, 0.7, 0.5],
    { extrapolateRight: "clamp" }
  );

  // Particle/sparkle positions
  const particles = Array.from({ length: 8 }).map((_, i) => {
    const angle = (i / 8) * Math.PI * 2;
    const delay = i * 3;
    const distance = interpolate(frame - delay, [0, 40], [0, 200], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    const particleOpacity = interpolate(
      frame - delay,
      [0, 20, 40],
      [0, 1, 0],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );

    return {
      x: Math.cos(angle) * distance,
      y: Math.sin(angle) * distance,
      opacity: particleOpacity,
    };
  });

  // Ring animation
  const ringScale = interpolate(frame, [10, 50], [0.5, 2], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const ringOpacity = interpolate(frame, [10, 50], [0.8, 0], {
    extrapolateRight: "clamp",
  });

  // Tagline animation
  const taglineOpacity = interpolate(frame, [50, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const taglineTranslateY = interpolate(frame, [50, 70], [20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Determine logo source
  const logoSrc = logoUrl
    ? logoUrl.startsWith("http")
      ? logoUrl
      : staticFile(logoUrl)
    : null;

  return (
    <AbsoluteFill
      style={{
        backgroundColor,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Background gradient */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(circle at center, ${accentColor}20 0%, transparent 70%)`,
        }}
      />

      {/* Animated ring */}
      <div
        style={{
          position: "absolute",
          width: 300,
          height: 300,
          borderRadius: "50%",
          border: `3px solid ${accentColor}`,
          transform: `scale(${ringScale})`,
          opacity: ringOpacity,
        }}
      />

      {/* Particles */}
      {particles.map((particle, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: 10,
            height: 10,
            borderRadius: "50%",
            backgroundColor: accentColor,
            transform: `translate(${particle.x}px, ${particle.y}px)`,
            opacity: particle.opacity,
            boxShadow: `0 0 10px ${accentColor}`,
          }}
        />
      ))}

      {/* Logo container */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          transform: `scale(${logoScale})`,
          opacity: logoOpacity,
        }}
      >
        {/* Logo glow */}
        {logoSrc && (
          <div
            style={{
              position: "relative",
            }}
          >
            {/* Glow layer */}
            <div
              style={{
                position: "absolute",
                inset: -20,
                background: `radial-gradient(circle, ${accentColor}${Math.round(
                  glowIntensity * 60
                )
                  .toString(16)
                  .padStart(2, "0")} 0%, transparent 70%)`,
                filter: "blur(20px)",
              }}
            />

            {/* Logo image */}
            <Img
              src={logoSrc}
              style={{
                width: 250,
                height: "auto",
                position: "relative",
                zIndex: 1,
              }}
            />
          </div>
        )}

        {/* Placeholder when no logo */}
        {!logoSrc && (
          <div
            style={{
              width: 200,
              height: 200,
              backgroundColor: accentColor,
              borderRadius: 20,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: backgroundColor,
              fontSize: 72,
              fontWeight: 700,
            }}
          >
            LOGO
          </div>
        )}

        {/* Tagline */}
        {showTagline && tagline && (
          <p
            style={{
              marginTop: 30,
              fontSize: 28,
              fontWeight: 500,
              color: taglineColor,
              opacity: taglineOpacity,
              transform: `translateY(${taglineTranslateY}px)`,
              letterSpacing: 2,
            }}
          >
            {tagline}
          </p>
        )}
      </div>
    </AbsoluteFill>
  );
};
