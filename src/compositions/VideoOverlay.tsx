/**
 * Video Overlay Composition
 * Background video with text overlay
 */

import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  OffthreadVideo,
  staticFile,
} from "remotion";
import { z } from "zod";
import { videoOverlaySchema } from "../Root";

type VideoOverlayProps = z.infer<typeof videoOverlaySchema>;

export const VideoOverlay: React.FC<VideoOverlayProps> = ({
  videoUrl,
  overlayOpacity,
  overlayColor,
  title,
  subtitle,
  textColor,
  fontFamily,
  showLowerThird,
  lowerThirdText,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height, durationInFrames } = useVideoConfig();

  // Text animations
  const titleOpacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: "clamp",
  });

  const titleTranslateY = interpolate(frame, [0, 30], [-20, 0], {
    extrapolateRight: "clamp",
  });

  const subtitleOpacity = interpolate(frame, [15, 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Lower third animation
  const lowerThirdSlide = interpolate(frame, [60, 90], [-100, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const lowerThirdFadeOut = interpolate(
    frame,
    [durationInFrames - 30, durationInFrames],
    [0, -100],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Determine video source
  const videoSrc = videoUrl
    ? videoUrl.startsWith("http")
      ? videoUrl
      : staticFile(videoUrl)
    : null;

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {/* Background video */}
      {videoSrc && (
        <OffthreadVideo
          src={videoSrc}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      )}

      {/* Color overlay */}
      <AbsoluteFill
        style={{
          backgroundColor: overlayColor,
          opacity: overlayOpacity,
        }}
      />

      {/* Gradient overlay for better text readability */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(0deg, rgba(0,0,0,0.6) 0%, transparent 50%, rgba(0,0,0,0.3) 100%)",
        }}
      />

      {/* Main text content */}
      {(title || subtitle) && (
        <AbsoluteFill
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            fontFamily,
            padding: 80,
          }}
        >
          {title && (
            <h1
              style={{
                fontSize: Math.min(width / 12, 80),
                fontWeight: 700,
                color: textColor,
                textAlign: "center",
                margin: 0,
                opacity: titleOpacity,
                transform: `translateY(${titleTranslateY}px)`,
                textShadow: "0 4px 20px rgba(0,0,0,0.5)",
              }}
            >
              {title}
            </h1>
          )}

          {subtitle && (
            <p
              style={{
                fontSize: Math.min(width / 32, 32),
                fontWeight: 400,
                color: textColor,
                textAlign: "center",
                margin: 0,
                marginTop: 20,
                opacity: subtitleOpacity,
                textShadow: "0 2px 10px rgba(0,0,0,0.5)",
              }}
            >
              {subtitle}
            </p>
          )}
        </AbsoluteFill>
      )}

      {/* Lower third */}
      {showLowerThird && lowerThirdText && (
        <div
          style={{
            position: "absolute",
            bottom: 60,
            left: 0,
            right: 0,
            padding: "0 60px",
            transform: `translateX(${lowerThirdSlide + lowerThirdFadeOut}px)`,
          }}
        >
          <div
            style={{
              display: "inline-block",
              backgroundColor: "rgba(0,0,0,0.8)",
              padding: "15px 30px",
              borderLeft: `4px solid ${textColor}`,
            }}
          >
            <span
              style={{
                color: textColor,
                fontSize: 24,
                fontFamily,
                fontWeight: 500,
              }}
            >
              {lowerThirdText}
            </span>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
