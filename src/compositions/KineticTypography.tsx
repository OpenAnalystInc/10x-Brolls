/**
 * Kinetic Typography Composition
 * Multi-scene animated text video for 10x.in Vibe Marketing promo
 * 30 seconds @ 30fps = 900 frames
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

// Load Inter font
const { fontFamily: interFont } = loadFont();

// ============================================
// SCHEMA - EDITABLE TEMPLATE PROPS
// ============================================

export const kineticTypographySchema = z.object({
  // Scene 1: Hook
  scene1Text: z.string().default("Marketing isn't about"),
  scene1Highlight: z.string().default("executing more tasks"),

  // Scene 2: Problem
  scene2Text: z.string().default("AI tools focus on efficiency..."),
  scene2Highlight: z.string().default("but miss what matters"),

  // Scene 3: Solution
  scene3Text: z.string().default("Introducing"),
  scene3Brand: z.string().default("10x.in"),
  scene3Tagline: z.string().default("Vibe Marketing"),

  // Scene 4: Value 1
  scene4Text: z.string().default("Emotional Resonance"),
  scene4Subtext: z.string().default("+ Cultural Intelligence"),

  // Scene 5: Value 2
  scene5Number: z.string().default("710+"),
  scene5Text: z.string().default("Pre-Built Skills"),
  scene5Subtext: z.string().default("Claude • ChatGPT • Gemini"),

  // Scene 6: Value 3
  scene6Text: z.string().default("Join the Movement"),
  scene6Highlight: z.string().default("Vibe Marketers"),

  // Scene 7: CTA
  ctaText: z.string().default("Join Vibe Marketers"),
  ctaSubtext: z.string().default("10x.in"),

  // Brand colors
  primaryColor: zColor().default("#FF8552"),
  secondaryColor: zColor().default("#FF6B35"),
  backgroundColor: zColor().default("#000000"),
  textColor: zColor().default("#FFFFFF"),
  accentColor: zColor().default("#FF8552"),

  // Typography
  fontFamily: z.string().default(interFont),
});

export type KineticTypographyProps = z.infer<typeof kineticTypographySchema>;

// ============================================
// ANIMATION HELPERS
// ============================================

const useTextAnimation = (
  frame: number,
  fps: number,
  startFrame: number,
  options?: { delay?: number; duration?: number }
) => {
  const delay = options?.delay ?? 0;
  const localFrame = frame - startFrame - delay;

  // Start with slight visibility so frame 0 isn't completely black
  const opacity = interpolate(localFrame, [-2, 8], [0.1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scale = spring({
    frame: Math.max(0, localFrame),
    fps,
    config: { damping: 12, stiffness: 200 },
  });

  const translateY = interpolate(localFrame, [0, 12], [40, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return { opacity, scale, translateY };
};

// ============================================
// SCENE COMPONENTS
// ============================================

interface SceneProps {
  primaryColor: string;
  secondaryColor: string;
  backgroundColor: string;
  textColor: string;
  accentColor: string;
  fontFamily: string;
}

// Scene 1: Hook - "Marketing isn't about executing more tasks"
const Scene1: React.FC<SceneProps & { text: string; highlight: string }> = ({
  text,
  highlight,
  primaryColor,
  backgroundColor,
  textColor,
  fontFamily,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const textAnim = useTextAnimation(frame, fps, 0);
  const highlightAnim = useTextAnimation(frame, fps, 0, { delay: 15 });

  // Strike through animation
  const strikeWidth = interpolate(frame, [45, 70], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily,
      }}
    >
      <div style={{ textAlign: "center", maxWidth: 1400, padding: 60 }}>
        <h1
          style={{
            fontSize: 72,
            fontWeight: 500,
            color: textColor,
            margin: 0,
            opacity: textAnim.opacity,
            transform: `translateY(${textAnim.translateY}px)`,
          }}
        >
          {text}
        </h1>
        <div style={{ position: "relative", display: "inline-block", marginTop: 20 }}>
          <h1
            style={{
              fontSize: 96,
              fontWeight: 800,
              color: primaryColor,
              margin: 0,
              opacity: highlightAnim.opacity,
              transform: `scale(${highlightAnim.scale})`,
            }}
          >
            {highlight}
          </h1>
          {/* Strike through */}
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: 0,
              width: `${strikeWidth}%`,
              height: 8,
              backgroundColor: primaryColor,
              transform: "translateY(-50%) rotate(-2deg)",
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Scene 2: Problem
const Scene2: React.FC<SceneProps & { text: string; highlight: string }> = ({
  text,
  highlight,
  primaryColor,
  backgroundColor,
  textColor,
  fontFamily,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const textAnim = useTextAnimation(frame, fps, 0);
  const highlightAnim = useTextAnimation(frame, fps, 0, { delay: 20 });

  return (
    <AbsoluteFill
      style={{
        backgroundColor,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily,
      }}
    >
      <div style={{ textAlign: "center", maxWidth: 1400, padding: 60 }}>
        <h1
          style={{
            fontSize: 64,
            fontWeight: 400,
            color: `${textColor}99`,
            margin: 0,
            opacity: textAnim.opacity,
            transform: `translateY(${textAnim.translateY}px)`,
          }}
        >
          {text}
        </h1>
        <h1
          style={{
            fontSize: 88,
            fontWeight: 700,
            color: primaryColor,
            margin: 0,
            marginTop: 30,
            opacity: highlightAnim.opacity,
            transform: `scale(${highlightAnim.scale})`,
            textShadow: `0 0 60px ${primaryColor}60`,
          }}
        >
          {highlight}
        </h1>
      </div>
    </AbsoluteFill>
  );
};

// Scene 3: Brand Reveal - "10x.in - Vibe Marketing"
const Scene3: React.FC<
  SceneProps & { text: string; brand: string; tagline: string }
> = ({ text, brand, tagline, primaryColor, secondaryColor, backgroundColor, textColor, fontFamily }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const introAnim = useTextAnimation(frame, fps, 0);
  const brandAnim = useTextAnimation(frame, fps, 0, { delay: 10 });
  const taglineAnim = useTextAnimation(frame, fps, 0, { delay: 25 });

  // Glow pulse
  const glowIntensity = interpolate(
    Math.sin(frame * 0.15),
    [-1, 1],
    [40, 80]
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily,
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${primaryColor}30 0%, transparent 70%)`,
          filter: `blur(${glowIntensity}px)`,
        }}
      />

      <div style={{ textAlign: "center", zIndex: 1 }}>
        <p
          style={{
            fontSize: 36,
            fontWeight: 400,
            color: `${textColor}88`,
            margin: 0,
            letterSpacing: 8,
            textTransform: "uppercase",
            opacity: introAnim.opacity,
            transform: `translateY(${introAnim.translateY}px)`,
          }}
        >
          {text}
        </p>
        <h1
          style={{
            fontSize: 180,
            fontWeight: 900,
            background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            margin: 0,
            marginTop: 10,
            opacity: brandAnim.opacity,
            transform: `scale(${brandAnim.scale})`,
            textShadow: `0 0 ${glowIntensity}px ${primaryColor}`,
          }}
        >
          {brand}
        </h1>
        <p
          style={{
            fontSize: 56,
            fontWeight: 600,
            color: textColor,
            margin: 0,
            marginTop: 20,
            letterSpacing: 4,
            opacity: taglineAnim.opacity,
            transform: `translateY(${taglineAnim.translateY}px)`,
          }}
        >
          {tagline}
        </p>
      </div>
    </AbsoluteFill>
  );
};

// Scene 4: Value 1 - Emotional + Cultural
const Scene4: React.FC<SceneProps & { text: string; subtext: string }> = ({
  text,
  subtext,
  primaryColor,
  backgroundColor,
  textColor,
  fontFamily,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const textAnim = useTextAnimation(frame, fps, 0);
  const subtextAnim = useTextAnimation(frame, fps, 0, { delay: 15 });

  // Accent line
  const lineWidth = interpolate(frame, [20, 50], [0, 400], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily,
      }}
    >
      <h1
        style={{
          fontSize: 96,
          fontWeight: 800,
          color: textColor,
          margin: 0,
          opacity: textAnim.opacity,
          transform: `scale(${textAnim.scale})`,
        }}
      >
        {text}
      </h1>
      <div
        style={{
          width: lineWidth,
          height: 6,
          background: `linear-gradient(90deg, transparent, ${primaryColor}, transparent)`,
          marginTop: 30,
          marginBottom: 30,
        }}
      />
      <h2
        style={{
          fontSize: 64,
          fontWeight: 600,
          color: primaryColor,
          margin: 0,
          opacity: subtextAnim.opacity,
          transform: `translateY(${subtextAnim.translateY}px)`,
        }}
      >
        {subtext}
      </h2>
    </AbsoluteFill>
  );
};

// Scene 5: Stats - "710+ Skills"
const Scene5: React.FC<
  SceneProps & { number: string; text: string; subtext: string }
> = ({ number, text, subtext, primaryColor, backgroundColor, textColor, fontFamily }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Animated counter effect
  const displayNumber = interpolate(frame, [0, 30], [0, 710], {
    extrapolateRight: "clamp",
  });

  const numberAnim = useTextAnimation(frame, fps, 0);
  const textAnim = useTextAnimation(frame, fps, 0, { delay: 10 });
  const subtextAnim = useTextAnimation(frame, fps, 0, { delay: 25 });

  return (
    <AbsoluteFill
      style={{
        backgroundColor,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily,
      }}
    >
      {/* Floating particles */}
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: 8,
            height: 8,
            borderRadius: "50%",
            backgroundColor: primaryColor,
            opacity: 0.3,
            left: `${20 + i * 10}%`,
            top: `${30 + Math.sin(frame * 0.05 + i) * 20}%`,
          }}
        />
      ))}

      <div style={{ textAlign: "center", zIndex: 1 }}>
        <h1
          style={{
            fontSize: 200,
            fontWeight: 900,
            color: primaryColor,
            margin: 0,
            opacity: numberAnim.opacity,
            transform: `scale(${numberAnim.scale})`,
            textShadow: `0 0 80px ${primaryColor}50`,
          }}
        >
          {Math.floor(displayNumber)}+
        </h1>
        <h2
          style={{
            fontSize: 72,
            fontWeight: 700,
            color: textColor,
            margin: 0,
            marginTop: -10,
            opacity: textAnim.opacity,
            transform: `translateY(${textAnim.translateY}px)`,
          }}
        >
          {text}
        </h2>
        <p
          style={{
            fontSize: 32,
            fontWeight: 400,
            color: `${textColor}77`,
            margin: 0,
            marginTop: 30,
            letterSpacing: 4,
            opacity: subtextAnim.opacity,
            transform: `translateY(${subtextAnim.translateY}px)`,
          }}
        >
          {subtext}
        </p>
      </div>
    </AbsoluteFill>
  );
};

// Scene 6: Community
const Scene6: React.FC<SceneProps & { text: string; highlight: string }> = ({
  text,
  highlight,
  primaryColor,
  backgroundColor,
  textColor,
  fontFamily,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const textAnim = useTextAnimation(frame, fps, 0);
  const highlightAnim = useTextAnimation(frame, fps, 0, { delay: 15 });

  // Underline animation
  const underlineWidth = interpolate(frame, [30, 60], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily,
      }}
    >
      <h2
        style={{
          fontSize: 56,
          fontWeight: 400,
          color: `${textColor}88`,
          margin: 0,
          opacity: textAnim.opacity,
          transform: `translateY(${textAnim.translateY}px)`,
        }}
      >
        {text}
      </h2>
      <div style={{ position: "relative", marginTop: 20 }}>
        <h1
          style={{
            fontSize: 120,
            fontWeight: 800,
            color: primaryColor,
            margin: 0,
            opacity: highlightAnim.opacity,
            transform: `scale(${highlightAnim.scale})`,
          }}
        >
          {highlight}
        </h1>
        {/* Animated underline */}
        <div
          style={{
            position: "absolute",
            bottom: -10,
            left: `${50 - underlineWidth / 2}%`,
            width: `${underlineWidth}%`,
            height: 8,
            backgroundColor: primaryColor,
            borderRadius: 4,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

// Scene 7: CTA
const Scene7: React.FC<SceneProps & { text: string; subtext: string }> = ({
  text,
  subtext,
  primaryColor,
  secondaryColor,
  backgroundColor,
  textColor,
  fontFamily,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ctaAnim = useTextAnimation(frame, fps, 0);
  const subtextAnim = useTextAnimation(frame, fps, 0, { delay: 20 });

  // Button pulse
  const pulse = interpolate(Math.sin(frame * 0.2), [-1, 1], [1, 1.05]);

  // Background gradient rotation
  const gradientAngle = interpolate(frame, [0, 180], [0, 360]);

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(${gradientAngle}deg, ${backgroundColor} 0%, ${primaryColor}15 50%, ${backgroundColor} 100%)`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily,
      }}
    >
      {/* CTA Button */}
      <div
        style={{
          backgroundColor: primaryColor,
          padding: "40px 100px",
          borderRadius: 20,
          opacity: ctaAnim.opacity,
          transform: `scale(${ctaAnim.scale * pulse})`,
          boxShadow: `0 20px 60px ${primaryColor}50`,
        }}
      >
        <h1
          style={{
            fontSize: 72,
            fontWeight: 800,
            color: backgroundColor,
            margin: 0,
          }}
        >
          {text}
        </h1>
      </div>

      {/* Website */}
      <p
        style={{
          fontSize: 48,
          fontWeight: 600,
          color: textColor,
          margin: 0,
          marginTop: 50,
          letterSpacing: 2,
          opacity: subtextAnim.opacity,
          transform: `translateY(${subtextAnim.translateY}px)`,
        }}
      >
        {subtext}
      </p>
    </AbsoluteFill>
  );
};

// ============================================
// MAIN COMPOSITION
// ============================================

export const KineticTypography: React.FC<KineticTypographyProps> = (props) => {
  const {
    // Scene texts
    scene1Text,
    scene1Highlight,
    scene2Text,
    scene2Highlight,
    scene3Text,
    scene3Brand,
    scene3Tagline,
    scene4Text,
    scene4Subtext,
    scene5Number,
    scene5Text,
    scene5Subtext,
    scene6Text,
    scene6Highlight,
    ctaText,
    ctaSubtext,
    // Colors
    primaryColor,
    secondaryColor,
    backgroundColor,
    textColor,
    accentColor,
    fontFamily,
  } = props;

  const sceneProps: SceneProps = {
    primaryColor,
    secondaryColor,
    backgroundColor,
    textColor,
    accentColor,
    fontFamily,
  };

  // Scene timings (30 seconds = 900 frames at 30fps)
  // Scene 1: 0-120 (0-4s) - Hook
  // Scene 2: 120-240 (4-8s) - Problem
  // Scene 3: 240-360 (8-12s) - Brand reveal
  // Scene 4: 360-480 (12-16s) - Value 1
  // Scene 5: 480-600 (16-20s) - Stats
  // Scene 6: 600-720 (20-24s) - Community
  // Scene 7: 720-900 (24-30s) - CTA

  return (
    <AbsoluteFill style={{ backgroundColor }}>
      <Sequence from={0} durationInFrames={120}>
        <Scene1
          {...sceneProps}
          text={scene1Text}
          highlight={scene1Highlight}
        />
      </Sequence>

      <Sequence from={120} durationInFrames={120}>
        <Scene2
          {...sceneProps}
          text={scene2Text}
          highlight={scene2Highlight}
        />
      </Sequence>

      <Sequence from={240} durationInFrames={120}>
        <Scene3
          {...sceneProps}
          text={scene3Text}
          brand={scene3Brand}
          tagline={scene3Tagline}
        />
      </Sequence>

      <Sequence from={360} durationInFrames={120}>
        <Scene4 {...sceneProps} text={scene4Text} subtext={scene4Subtext} />
      </Sequence>

      <Sequence from={480} durationInFrames={120}>
        <Scene5
          {...sceneProps}
          number={scene5Number}
          text={scene5Text}
          subtext={scene5Subtext}
        />
      </Sequence>

      <Sequence from={600} durationInFrames={120}>
        <Scene6
          {...sceneProps}
          text={scene6Text}
          highlight={scene6Highlight}
        />
      </Sequence>

      <Sequence from={720} durationInFrames={180}>
        <Scene7 {...sceneProps} text={ctaText} subtext={ctaSubtext} />
      </Sequence>
    </AbsoluteFill>
  );
};
