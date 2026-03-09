/**
 * Root Component
 * Registers all compositions for Remotion Studio
 */

import React from "react";
import { Composition, Folder } from "remotion";
import { z } from "zod";
import { zColor } from "@remotion/zod-types";

// Import compositions
import { BrandedIntro } from "./compositions/BrandedIntro";
import { TextSlide } from "./compositions/TextSlide";
import { VideoOverlay } from "./compositions/VideoOverlay";
import { LogoReveal } from "./compositions/LogoReveal";
import { KineticTypography, kineticTypographySchema } from "./compositions/KineticTypography";
import { SEOAnalyticsPromo, seoAnalyticsSchema } from "./compositions/SEOAnalyticsPromo";

// ============================================
// COMPOSITION SCHEMAS
// ============================================

export const brandedIntroSchema = z.object({
  title: z.string().describe("Main title text"),
  subtitle: z.string().optional().describe("Subtitle text"),
  primaryColor: zColor().describe("Primary brand color"),
  secondaryColor: zColor().describe("Secondary brand color"),
  backgroundColor: zColor().describe("Background color"),
  textColor: zColor().describe("Text color"),
  fontFamily: z.string().default("Inter").describe("Font family"),
  logoUrl: z.string().optional().describe("URL to logo image"),
  animationStyle: z
    .enum(["fade", "slide", "zoom", "spring"])
    .default("spring")
    .describe("Animation style"),
});

export const textSlideSchema = z.object({
  title: z.string().describe("Slide title"),
  content: z.string().describe("Slide content"),
  backgroundColor: zColor().describe("Background color"),
  textColor: zColor().describe("Text color"),
  accentColor: zColor().describe("Accent color for highlights"),
  fontFamily: z.string().default("Inter"),
  titleSize: z.number().min(24).max(120).default(64),
  contentSize: z.number().min(12).max(64).default(24),
  alignment: z.enum(["left", "center", "right"]).default("center"),
});

export const videoOverlaySchema = z.object({
  videoUrl: z.string().describe("URL to background video"),
  overlayOpacity: z.number().min(0).max(1).default(0.5),
  overlayColor: zColor().default("#000000"),
  title: z.string().optional(),
  subtitle: z.string().optional(),
  textColor: zColor().default("#FFFFFF"),
  fontFamily: z.string().default("Inter"),
  showLowerThird: z.boolean().default(false),
  lowerThirdText: z.string().optional(),
});

export const logoRevealSchema = z.object({
  logoUrl: z.string().describe("URL to logo image"),
  backgroundColor: zColor().describe("Background color"),
  accentColor: zColor().describe("Accent/glow color"),
  animationDuration: z.number().min(30).max(150).default(60),
  showTagline: z.boolean().default(false),
  tagline: z.string().optional(),
  taglineColor: zColor().default("#FFFFFF"),
});

// ============================================
// ROOT COMPONENT
// ============================================

export const Root: React.FC = () => {
  return (
    <>
      {/* ============================================ */}
      {/* INTRO COMPOSITIONS */}
      {/* ============================================ */}
      <Folder name="Intros">
        <Composition
          id="branded-intro"
          component={BrandedIntro}
          schema={brandedIntroSchema}
          durationInFrames={90}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            title: "Welcome to 10x-Brolls",
            subtitle: "Professional Video Production",
            primaryColor: "#3B82F6",
            secondaryColor: "#8B5CF6",
            backgroundColor: "#0F172A",
            textColor: "#FFFFFF",
            fontFamily: "Inter",
            animationStyle: "spring",
          }}
        />

        <Composition
          id="logo-reveal"
          component={LogoReveal}
          schema={logoRevealSchema}
          durationInFrames={90}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            logoUrl: "",
            backgroundColor: "#0F172A",
            accentColor: "#3B82F6",
            animationDuration: 60,
            showTagline: false,
            taglineColor: "#FFFFFF",
          }}
        />
      </Folder>

      {/* ============================================ */}
      {/* CONTENT COMPOSITIONS */}
      {/* ============================================ */}
      <Folder name="Content">
        <Composition
          id="text-slide"
          component={TextSlide}
          schema={textSlideSchema}
          durationInFrames={150}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            title: "Slide Title",
            content: "This is the slide content. Add your message here.",
            backgroundColor: "#FFFFFF",
            textColor: "#1F2937",
            accentColor: "#3B82F6",
            fontFamily: "Inter",
            titleSize: 64,
            contentSize: 24,
            alignment: "center",
          }}
        />

        <Composition
          id="video-overlay"
          component={VideoOverlay}
          schema={videoOverlaySchema}
          durationInFrames={300}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            videoUrl: "",
            overlayOpacity: 0.5,
            overlayColor: "#000000",
            textColor: "#FFFFFF",
            fontFamily: "Inter",
            showLowerThird: false,
          }}
        />
      </Folder>

      {/* ============================================ */}
      {/* 10x.in VIBE MARKETING */}
      {/* ============================================ */}
      <Folder name="Vibe-Marketing">
        {/* SEO Analytics Promo - 21 seconds */}
        <Composition
          id="seo-analytics-promo"
          component={SEOAnalyticsPromo}
          schema={seoAnalyticsSchema}
          durationInFrames={630}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            hookWord1: "Traffic",
            hookWord2: "Dropped",
            hookFull: "Traffic Dropped. Now What?",
            cardHeader: "SEO Analytics — Bundled",
            cardBody: "Complete SEO workflow: keyword research, content briefs, on-page optimization, competitor analysis, and traffic diagnostics.",
            cardButton: "Unlock Skill →",
            query1: "Why did organic traffic drop?",
            stat1Title: "Traffic & Revenue Impact",
            stat2Title: "Systematic Diagnosis Framework",
            confidenceScore: "94%",
            query2: "Why do revenue pages lose traffic before anyone notices?",
            insight: "Early SEO failures rarely appear as sudden crashes...",
            outroLine1: "This is not a tool",
            outroLine2: "This is an SEO Analytics skill",
            primaryColor: "#8B5CF6",
            accentColor: "#FF8552",
            backgroundColor: "#FFFFFF",
            textColor: "#1A1A2E",
            gradientStart: "#8B5CF6",
            gradientEnd: "#EC4899",
          }}
        />

        {/* Kinetic Typography - 30 seconds */}
        <Composition
          id="kinetic-highlight-reel"
          component={KineticTypography}
          schema={kineticTypographySchema}
          durationInFrames={900}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            // Scene 1: Hook
            scene1Text: "Marketing isn't about",
            scene1Highlight: "executing more tasks",
            // Scene 2: Problem
            scene2Text: "AI tools focus on efficiency...",
            scene2Highlight: "but miss what matters",
            // Scene 3: Brand
            scene3Text: "Introducing",
            scene3Brand: "10x.in",
            scene3Tagline: "Vibe Marketing",
            // Scene 4: Value 1
            scene4Text: "Emotional Resonance",
            scene4Subtext: "+ Cultural Intelligence",
            // Scene 5: Stats
            scene5Number: "710+",
            scene5Text: "Pre-Built Skills",
            scene5Subtext: "Claude • ChatGPT • Gemini",
            // Scene 6: Community
            scene6Text: "Join the Movement",
            scene6Highlight: "Vibe Marketers",
            // Scene 7: CTA
            ctaText: "Join Vibe Marketers",
            ctaSubtext: "10x.in",
            // Brand colors (OpenAnalyst)
            primaryColor: "#FF8552",
            secondaryColor: "#FF6B35",
            backgroundColor: "#000000",
            textColor: "#FFFFFF",
            accentColor: "#FF8552",
            fontFamily: "Inter",
          }}
        />
      </Folder>

      {/* ============================================ */}
      {/* PLATFORM-SPECIFIC PRESETS */}
      {/* ============================================ */}
      <Folder name="Platform-Presets">
        {/* YouTube (16:9) */}
        <Composition
          id="youtube-intro"
          component={BrandedIntro}
          schema={brandedIntroSchema}
          durationInFrames={90}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            title: "YouTube Video",
            subtitle: "Subscribe for more!",
            primaryColor: "#FF0000",
            secondaryColor: "#282828",
            backgroundColor: "#0F0F0F",
            textColor: "#FFFFFF",
            fontFamily: "Inter",
            animationStyle: "spring",
          }}
        />

        {/* TikTok/Reels (9:16) */}
        <Composition
          id="tiktok-intro"
          component={BrandedIntro}
          schema={brandedIntroSchema}
          durationInFrames={90}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{
            title: "TikTok Video",
            subtitle: "Follow for more!",
            primaryColor: "#FF0050",
            secondaryColor: "#00F2EA",
            backgroundColor: "#000000",
            textColor: "#FFFFFF",
            fontFamily: "Inter",
            animationStyle: "spring",
          }}
        />

        {/* Instagram Square (1:1) */}
        <Composition
          id="instagram-square"
          component={BrandedIntro}
          schema={brandedIntroSchema}
          durationInFrames={90}
          fps={30}
          width={1080}
          height={1080}
          defaultProps={{
            title: "Instagram Post",
            subtitle: "Double tap if you agree!",
            primaryColor: "#E1306C",
            secondaryColor: "#F77737",
            backgroundColor: "#FFFFFF",
            textColor: "#262626",
            fontFamily: "Inter",
            animationStyle: "fade",
          }}
        />

        {/* Twitter/X (16:9) */}
        <Composition
          id="twitter-video"
          component={BrandedIntro}
          schema={brandedIntroSchema}
          durationInFrames={90}
          fps={30}
          width={1280}
          height={720}
          defaultProps={{
            title: "Twitter/X Video",
            subtitle: "Repost if you agree!",
            primaryColor: "#1DA1F2",
            secondaryColor: "#14171A",
            backgroundColor: "#FFFFFF",
            textColor: "#14171A",
            fontFamily: "Inter",
            animationStyle: "slide",
          }}
        />
      </Folder>
    </>
  );
};
