/**
 * SEO Analytics Promo - Premium SaaS Marketing Video
 * 21 seconds @ 30fps = 630 frames
 * Featuring: Glassmorphism, typing effects, cursor animations, spring physics
 */

import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Sequence,
  Easing,
} from "remotion";
import { z } from "zod";
import { zColor } from "@remotion/zod-types";
import { loadFont } from "@remotion/google-fonts/Inter";

const { fontFamily } = loadFont();

// ============================================
// SCHEMA
// ============================================

export const seoAnalyticsSchema = z.object({
  // Scene 1: Hook
  hookWord1: z.string().default("Traffic"),
  hookWord2: z.string().default("Dropped"),
  hookFull: z.string().default("Traffic Dropped. Now What?"),

  // Scene 2: Card
  cardHeader: z.string().default("SEO Analytics — Bundled"),
  cardBody: z.string().default("Complete SEO workflow: keyword research, content briefs, on-page optimization, competitor analysis, and traffic diagnostics."),
  cardButton: z.string().default("Unlock Skill →"),

  // Scene 3: First Query
  query1: z.string().default("Why did organic traffic drop?"),
  stat1Title: z.string().default("Traffic & Revenue Impact"),
  stat2Title: z.string().default("Systematic Diagnosis Framework"),
  confidenceScore: z.string().default("94%"),

  // Scene 4: Strategic Insight
  query2: z.string().default("Why do revenue pages lose traffic before anyone notices?"),
  insight: z.string().default("Early SEO failures rarely appear as sudden crashes. Instead, they emerge as small, statistically subtle deviations that compound over time..."),

  // Scene 5: Outro
  outroLine1: z.string().default("This is not a tool"),
  outroLine2: z.string().default("This is an SEO Analytics skill"),

  // Colors
  primaryColor: zColor().default("#8B5CF6"), // Purple
  accentColor: zColor().default("#FF8552"), // Brand orange
  backgroundColor: zColor().default("#FFFFFF"),
  textColor: zColor().default("#1A1A2E"),
  gradientStart: zColor().default("#8B5CF6"),
  gradientEnd: zColor().default("#EC4899"),
});

export type SEOAnalyticsProps = z.infer<typeof seoAnalyticsSchema>;

// ============================================
// UTILITY COMPONENTS
// ============================================

// Glassmorphism Card
const GlassCard: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ children, style }) => (
  <div
    style={{
      background: "rgba(255, 255, 255, 0.85)",
      backdropFilter: "blur(20px)",
      WebkitBackdropFilter: "blur(20px)",
      borderRadius: 24,
      border: "1px solid rgba(255, 255, 255, 0.3)",
      boxShadow: "0 20px 60px rgba(0, 0, 0, 0.08), 0 8px 25px rgba(139, 92, 246, 0.1)",
      padding: 40,
      ...style,
    }}
  >
    {children}
  </div>
);

// Typing Text Effect
const TypingText: React.FC<{
  text: string;
  startFrame: number;
  charsPerFrame?: number;
  style?: React.CSSProperties;
}> = ({ text, startFrame, charsPerFrame = 0.8, style }) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;
  const visibleChars = Math.floor(Math.max(0, localFrame * charsPerFrame));
  const displayText = text.slice(0, visibleChars);
  const showCursor = localFrame >= 0 && visibleChars < text.length;

  return (
    <span style={style}>
      {displayText}
      {showCursor && (
        <span
          style={{
            display: "inline-block",
            width: 3,
            height: "1em",
            backgroundColor: "#8B5CF6",
            marginLeft: 2,
            animation: "blink 0.8s infinite",
          }}
        />
      )}
    </span>
  );
};

// Animated Cursor
const Cursor: React.FC<{
  x: number;
  y: number;
  clicking?: boolean;
}> = ({ x, y, clicking }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width: 0,
      height: 0,
      borderLeft: "12px solid transparent",
      borderRight: "12px solid transparent",
      borderTop: clicking ? "20px solid #6D28D9" : "20px solid #1A1A2E",
      transform: "rotate(-30deg)",
      transformOrigin: "top left",
      filter: "drop-shadow(2px 2px 4px rgba(0,0,0,0.2))",
      transition: "border-top-color 0.1s",
      zIndex: 100,
    }}
  />
);

// ============================================
// SCENE 1: THE HOOK (0:00 - 0:02) = 0-60 frames
// ============================================

const Scene1Hook: React.FC<{
  word1: string;
  word2: string;
  fullText: string;
  primaryColor: string;
}> = ({ word1, word2, fullText, primaryColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Words slide in from sides (0-20 frames)
  const word1X = interpolate(frame, [0, 20], [-400, 0], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.5)),
  });

  const word2X = interpolate(frame, [0, 20], [400, 0], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.5)),
  });

  // Snap together at frame 35
  const snapProgress = interpolate(frame, [30, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Scale bounce on snap
  const snapScale = spring({
    frame: Math.max(0, frame - 35),
    fps,
    config: { damping: 8, stiffness: 200, mass: 0.5 },
  });

  const showFullText = frame >= 35;
  const wordsOpacity = interpolate(frame, [30, 35], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFFFFF",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily,
      }}
    >
      {/* Subtle gradient background */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          background: `radial-gradient(circle at 50% 50%, ${primaryColor}08 0%, transparent 70%)`,
        }}
      />

      {!showFullText ? (
        <div style={{ display: "flex", gap: 30, opacity: wordsOpacity }}>
          <h1
            style={{
              fontSize: 120,
              fontWeight: 800,
              color: "#1A1A2E",
              margin: 0,
              transform: `translateX(${word1X}px)`,
            }}
          >
            {word1}
          </h1>
          <h1
            style={{
              fontSize: 120,
              fontWeight: 800,
              color: primaryColor,
              margin: 0,
              transform: `translateX(${word2X}px)`,
            }}
          >
            {word2}
          </h1>
        </div>
      ) : (
        <h1
          style={{
            fontSize: 96,
            fontWeight: 800,
            color: "#1A1A2E",
            margin: 0,
            textAlign: "center",
            transform: `scale(${0.8 + snapScale * 0.2})`,
          }}
        >
          {fullText.split(" ").map((word, i) => (
            <span
              key={i}
              style={{
                color: word === "Dropped." ? primaryColor : "#1A1A2E",
              }}
            >
              {word}{" "}
            </span>
          ))}
        </h1>
      )}
    </AbsoluteFill>
  );
};

// ============================================
// SCENE 2: THE UNLOCK (0:02 - 0:05) = 60-150 frames
// ============================================

const Scene2Unlock: React.FC<{
  header: string;
  body: string;
  button: string;
  primaryColor: string;
  gradientStart: string;
  gradientEnd: string;
}> = ({ header, body, button, primaryColor, gradientStart, gradientEnd }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Card pops in
  const cardScale = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 150 },
  });

  const cardOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Cursor movement (appears at frame 30, clicks at frame 50)
  const cursorVisible = frame >= 30;
  const cursorX = interpolate(frame, [30, 50], [1200, 960], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const cursorY = interpolate(frame, [30, 50], [200, 620], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const isClicking = frame >= 50 && frame <= 55;
  const buttonClicked = frame >= 52;

  // Button glow on click
  const buttonGlow = interpolate(frame, [52, 60], [0, 30], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Card shrinks and moves left at end
  const cardShrink = interpolate(frame, [70, 90], [1, 0.6], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cardMoveX = interpolate(frame, [70, 90], [0, -500], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#F8FAFC",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily,
      }}
    >
      {/* Background gradient orbs */}
      <div
        style={{
          position: "absolute",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${gradientStart}20 0%, transparent 70%)`,
          top: -100,
          right: -100,
          filter: "blur(60px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${gradientEnd}15 0%, transparent 70%)`,
          bottom: -50,
          left: -50,
          filter: "blur(40px)",
        }}
      />

      <GlassCard
        style={{
          maxWidth: 600,
          opacity: cardOpacity,
          transform: `scale(${cardScale * cardShrink}) translateX(${cardMoveX}px)`,
        }}
      >
        {/* Header with gradient */}
        <h2
          style={{
            fontSize: 32,
            fontWeight: 700,
            background: `linear-gradient(135deg, ${gradientStart}, ${gradientEnd})`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            margin: 0,
            marginBottom: 20,
          }}
        >
          {header}
        </h2>

        {/* Body */}
        <p
          style={{
            fontSize: 18,
            color: "#64748B",
            lineHeight: 1.7,
            margin: 0,
            marginBottom: 30,
          }}
        >
          {body}
        </p>

        {/* Button */}
        <button
          style={{
            background: buttonClicked
              ? "linear-gradient(135deg, #10B981, #059669)"
              : `linear-gradient(135deg, ${gradientStart}, ${gradientEnd})`,
            color: "white",
            border: "none",
            borderRadius: 12,
            padding: "16px 32px",
            fontSize: 18,
            fontWeight: 600,
            cursor: "pointer",
            boxShadow: `0 ${4 + buttonGlow}px ${20 + buttonGlow}px ${primaryColor}40`,
            transform: isClicking ? "scale(0.95)" : "scale(1)",
            transition: "transform 0.1s",
          }}
        >
          {buttonClicked ? "✓ Unlocked" : button}
        </button>
      </GlassCard>

      {/* Cursor */}
      {cursorVisible && <Cursor x={cursorX} y={cursorY} clicking={isClicking} />}
    </AbsoluteFill>
  );
};

// ============================================
// SCENE 3: THE FIRST QUERY (0:05 - 0:12) = 150-360 frames
// ============================================

const Scene3Query: React.FC<{
  query: string;
  stat1: string;
  stat2: string;
  confidence: string;
  primaryColor: string;
  gradientStart: string;
  gradientEnd: string;
}> = ({ query, stat1, stat2, confidence, primaryColor, gradientStart, gradientEnd }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Chat bar fade in
  const chatOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Typing starts at frame 20
  const typingStart = 20;
  const typingEnd = typingStart + query.length / 0.8;

  // Results appear after typing
  const showResults = frame > typingEnd + 10;
  const resultsOpacity = interpolate(frame, [typingEnd + 10, typingEnd + 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Results slide up
  const resultsY = interpolate(frame, [typingEnd + 10, typingEnd + 40], [50, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Confidence score counter
  const confidenceNum = interpolate(
    frame,
    [typingEnd + 40, typingEnd + 80],
    [0, parseInt(confidence)],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Scroll effect for depth
  const scrollY = interpolate(frame, [typingEnd + 100, typingEnd + 150], [0, -100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFFFFF",
        fontFamily,
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: "30px 60px",
          borderBottom: "1px solid #E2E8F0",
          opacity: chatOpacity,
        }}
      >
        <span style={{ fontSize: 14, color: "#94A3B8" }}>
          Hi there! How can we help?
        </span>
      </div>

      {/* Results Area */}
      {showResults && (
        <div
          style={{
            flex: 1,
            padding: "40px 60px",
            opacity: resultsOpacity,
            transform: `translateY(${resultsY + scrollY}px)`,
          }}
        >
          {/* Section 1 */}
          <div style={{ marginBottom: 30 }}>
            <h3
              style={{
                fontSize: 20,
                fontWeight: 600,
                color: primaryColor,
                margin: 0,
                marginBottom: 12,
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <span
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 8,
                  background: `linear-gradient(135deg, ${gradientStart}, ${gradientEnd})`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                  fontSize: 14,
                  fontWeight: 700,
                }}
              >
                1
              </span>
              {stat1}
            </h3>
            <p style={{ fontSize: 16, color: "#64748B", margin: 0, marginLeft: 38 }}>
              Detected 23% decrease in organic sessions over the past 14 days...
            </p>
          </div>

          {/* Section 2 */}
          <div style={{ marginBottom: 30 }}>
            <h3
              style={{
                fontSize: 20,
                fontWeight: 600,
                color: primaryColor,
                margin: 0,
                marginBottom: 12,
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <span
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 8,
                  background: `linear-gradient(135deg, ${gradientStart}, ${gradientEnd})`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                  fontSize: 14,
                  fontWeight: 700,
                }}
              >
                2
              </span>
              {stat2}
            </h3>
            <p style={{ fontSize: 16, color: "#64748B", margin: 0, marginLeft: 38 }}>
              Running 47-point diagnostic across technical SEO, content quality, and backlink health...
            </p>
          </div>

          {/* Confidence Score - Big Stat */}
          <GlassCard
            style={{
              marginTop: 40,
              display: "flex",
              alignItems: "center",
              gap: 30,
              padding: 30,
            }}
          >
            <div
              style={{
                fontSize: 72,
                fontWeight: 800,
                background: `linear-gradient(135deg, ${gradientStart}, ${gradientEnd})`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {Math.floor(confidenceNum)}%
            </div>
            <div>
              <div style={{ fontSize: 14, color: "#94A3B8", marginBottom: 4 }}>
                Root-cause confidence score
              </div>
              <div style={{ fontSize: 18, fontWeight: 600, color: "#1A1A2E" }}>
                Algorithm update detected (March 2024 Core)
              </div>
            </div>
          </GlassCard>
        </div>
      )}

      {/* Chat Input Bar */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: 60,
          right: 60,
          opacity: chatOpacity,
        }}
      >
        <div
          style={{
            background: "#F1F5F9",
            borderRadius: 16,
            padding: "20px 24px",
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              background: `linear-gradient(135deg, ${gradientStart}, ${gradientEnd})`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span style={{ color: "white", fontSize: 18 }}>⚡</span>
          </div>
          <div style={{ flex: 1, fontSize: 18, color: "#1A1A2E" }}>
            <TypingText text={query} startFrame={typingStart} charsPerFrame={1.2} />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================
// SCENE 4: STRATEGIC INSIGHT (0:12 - 0:18) = 360-540 frames
// ============================================

const Scene4Insight: React.FC<{
  query: string;
  insight: string;
  primaryColor: string;
  gradientStart: string;
  gradientEnd: string;
}> = ({ query, insight, primaryColor, gradientStart, gradientEnd }) => {
  const frame = useCurrentFrame();

  // Typing the query
  const typingStart = 10;
  const typingEnd = typingStart + query.length / 1.0;

  // Insight text reveal
  const showInsight = frame > typingEnd + 15;
  const insightOpacity = interpolate(frame, [typingEnd + 15, typingEnd + 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Slow scroll for impact
  const scrollY = interpolate(frame, [typingEnd + 50, typingEnd + 150], [0, -80], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFFFFF",
        fontFamily,
      }}
    >
      {/* Gradient accent */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 4,
          background: `linear-gradient(90deg, ${gradientStart}, ${gradientEnd})`,
        }}
      />

      {/* Content */}
      <div
        style={{
          padding: "80px 100px",
          transform: `translateY(${scrollY}px)`,
        }}
      >
        {/* Query */}
        <div
          style={{
            background: "#F8FAFC",
            borderRadius: 16,
            padding: "24px 32px",
            marginBottom: 40,
            display: "inline-block",
          }}
        >
          <span style={{ fontSize: 20, color: "#1A1A2E" }}>
            <TypingText text={query} startFrame={typingStart} charsPerFrame={1.0} />
          </span>
        </div>

        {/* Insight Response */}
        {showInsight && (
          <div style={{ opacity: insightOpacity }}>
            <div
              style={{
                borderLeft: `4px solid ${primaryColor}`,
                paddingLeft: 30,
                marginTop: 40,
              }}
            >
              <p
                style={{
                  fontSize: 28,
                  lineHeight: 1.8,
                  color: "#1A1A2E",
                  margin: 0,
                  fontWeight: 400,
                }}
              >
                <span
                  style={{
                    background: `linear-gradient(135deg, ${gradientStart}20, ${gradientEnd}20)`,
                    padding: "4px 8px",
                    borderRadius: 4,
                  }}
                >
                  Early SEO failures rarely appear as sudden crashes.
                </span>{" "}
                Instead, they emerge as{" "}
                <strong style={{ color: primaryColor }}>
                  small, statistically subtle deviations
                </strong>{" "}
                that compound over time...
              </p>
            </div>

            {/* Intelligence indicator */}
            <div
              style={{
                marginTop: 50,
                display: "flex",
                alignItems: "center",
                gap: 12,
              }}
            >
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  background: `linear-gradient(135deg, ${gradientStart}, ${gradientEnd})`,
                  animation: "pulse 2s infinite",
                }}
              />
              <span style={{ fontSize: 14, color: "#94A3B8", fontWeight: 500 }}>
                Analyzing 2.4M data points • Pattern recognition active
              </span>
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

// ============================================
// SCENE 5: THE OUTRO (0:18 - 0:21) = 540-630 frames
// ============================================

const Scene5Outro: React.FC<{
  line1: string;
  line2: string;
  primaryColor: string;
  gradientStart: string;
  gradientEnd: string;
}> = ({ line1, line2, primaryColor, gradientStart, gradientEnd }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Line 1 appears
  const line1Opacity = interpolate(frame, [10, 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const line1Scale = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 15, stiffness: 100 },
  });

  // Line 2 appears after pause
  const line2Opacity = interpolate(frame, [45, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const line2Scale = spring({
    frame: Math.max(0, frame - 45),
    fps,
    config: { damping: 12, stiffness: 150 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFFFFF",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily,
        gap: 20,
      }}
    >
      {/* Animated gradient background */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          background: `radial-gradient(circle at 50% 50%, ${gradientStart}10 0%, transparent 50%)`,
        }}
      />

      {/* Line 1 */}
      <h2
        style={{
          fontSize: 48,
          fontWeight: 400,
          color: "#64748B",
          margin: 0,
          opacity: line1Opacity,
          transform: `scale(${0.9 + line1Scale * 0.1})`,
        }}
      >
        {line1}
      </h2>

      {/* Line 2 - Bold with gradient */}
      <h1
        style={{
          fontSize: 72,
          fontWeight: 800,
          background: `linear-gradient(135deg, ${gradientStart}, ${gradientEnd})`,
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          margin: 0,
          opacity: line2Opacity,
          transform: `scale(${0.85 + line2Scale * 0.15})`,
          textShadow: `0 0 60px ${primaryColor}30`,
        }}
      >
        {line2}
      </h1>

      {/* Subtle brand mark */}
      <div
        style={{
          position: "absolute",
          bottom: 60,
          opacity: line2Opacity,
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: `linear-gradient(135deg, ${gradientStart}, ${gradientEnd})`,
          }}
        />
        <span style={{ fontSize: 16, color: "#94A3B8", fontWeight: 500 }}>
          Powered by 10x.in
        </span>
      </div>
    </AbsoluteFill>
  );
};

// ============================================
// MAIN COMPOSITION
// ============================================

export const SEOAnalyticsPromo: React.FC<SEOAnalyticsProps> = (props) => {
  const {
    hookWord1, hookWord2, hookFull,
    cardHeader, cardBody, cardButton,
    query1, stat1Title, stat2Title, confidenceScore,
    query2, insight,
    outroLine1, outroLine2,
    primaryColor, accentColor, backgroundColor, textColor,
    gradientStart, gradientEnd,
  } = props;

  // Scene timings (21 seconds = 630 frames at 30fps)
  // Scene 1: 0-60 (0:00-0:02)
  // Scene 2: 60-150 (0:02-0:05)
  // Scene 3: 150-360 (0:05-0:12)
  // Scene 4: 360-540 (0:12-0:18)
  // Scene 5: 540-630 (0:18-0:21)

  return (
    <AbsoluteFill style={{ backgroundColor }}>
      <Sequence from={0} durationInFrames={60}>
        <Scene1Hook
          word1={hookWord1}
          word2={hookWord2}
          fullText={hookFull}
          primaryColor={primaryColor}
        />
      </Sequence>

      <Sequence from={60} durationInFrames={90}>
        <Scene2Unlock
          header={cardHeader}
          body={cardBody}
          button={cardButton}
          primaryColor={primaryColor}
          gradientStart={gradientStart}
          gradientEnd={gradientEnd}
        />
      </Sequence>

      <Sequence from={150} durationInFrames={210}>
        <Scene3Query
          query={query1}
          stat1={stat1Title}
          stat2={stat2Title}
          confidence={confidenceScore}
          primaryColor={primaryColor}
          gradientStart={gradientStart}
          gradientEnd={gradientEnd}
        />
      </Sequence>

      <Sequence from={360} durationInFrames={180}>
        <Scene4Insight
          query={query2}
          insight={insight}
          primaryColor={primaryColor}
          gradientStart={gradientStart}
          gradientEnd={gradientEnd}
        />
      </Sequence>

      <Sequence from={540} durationInFrames={90}>
        <Scene5Outro
          line1={outroLine1}
          line2={outroLine2}
          primaryColor={primaryColor}
          gradientStart={gradientStart}
          gradientEnd={gradientEnd}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
