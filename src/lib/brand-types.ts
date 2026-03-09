/**
 * Brand Configuration Types
 * Defines the structure for brand/project settings
 */

import { z } from "zod";
import { zColor } from "@remotion/zod-types";

// ============================================
// BRAND COLOR SCHEMA
// ============================================
export const brandColorsSchema = z.object({
  primary: zColor(),
  secondary: zColor(),
  accent: zColor(),
  background: zColor(),
  text: zColor(),
  textSecondary: zColor(),
  success: zColor(),
  warning: zColor(),
  error: zColor(),
});

export type BrandColors = z.infer<typeof brandColorsSchema>;

// ============================================
// BRAND TYPOGRAPHY SCHEMA
// ============================================
export const brandTypographySchema = z.object({
  primaryFont: z.string().describe("Primary font family name"),
  secondaryFont: z.string().describe("Secondary font family name"),
  headingFont: z.string().describe("Font for headings"),
  bodyFont: z.string().describe("Font for body text"),
  fontSize: z.object({
    xs: z.number().min(8).max(16).default(12),
    sm: z.number().min(10).max(20).default(14),
    base: z.number().min(12).max(24).default(16),
    lg: z.number().min(14).max(32).default(18),
    xl: z.number().min(16).max(40).default(24),
    "2xl": z.number().min(20).max(56).default(30),
    "3xl": z.number().min(24).max(72).default(36),
    "4xl": z.number().min(28).max(96).default(48),
  }),
  fontWeight: z.object({
    light: z.number().default(300),
    normal: z.number().default(400),
    medium: z.number().default(500),
    semibold: z.number().default(600),
    bold: z.number().default(700),
  }),
});

export type BrandTypography = z.infer<typeof brandTypographySchema>;

// ============================================
// BRAND ASSETS SCHEMA
// ============================================
export const brandAssetsSchema = z.object({
  logo: z.object({
    primary: z.string().describe("Path to primary logo"),
    secondary: z.string().optional().describe("Path to secondary logo"),
    icon: z.string().optional().describe("Path to icon/favicon"),
    watermark: z.string().optional().describe("Path to watermark"),
  }),
  audio: z.object({
    intro: z.string().optional().describe("Path to intro music"),
    outro: z.string().optional().describe("Path to outro music"),
    background: z.array(z.string()).default([]).describe("Background music tracks"),
    sfx: z.record(z.string()).default({}).describe("Sound effects mapping"),
  }),
  video: z.object({
    intro: z.string().optional().describe("Path to intro video"),
    outro: z.string().optional().describe("Path to outro video"),
    overlays: z.array(z.string()).default([]).describe("Video overlays"),
    backgrounds: z.array(z.string()).default([]).describe("Background videos"),
  }),
  images: z.object({
    backgrounds: z.array(z.string()).default([]).describe("Background images"),
    patterns: z.array(z.string()).default([]).describe("Pattern images"),
    icons: z.record(z.string()).default({}).describe("Icon images mapping"),
  }),
});

export type BrandAssets = z.infer<typeof brandAssetsSchema>;

// ============================================
// VIDEO SETTINGS SCHEMA
// ============================================
export const videoSettingsSchema = z.object({
  defaultWidth: z.number().min(360).max(7680).default(1920),
  defaultHeight: z.number().min(360).max(4320).default(1080),
  defaultFps: z.number().min(1).max(120).default(30),
  defaultDurationInSeconds: z.number().min(1).max(3600).default(60),
  aspectRatios: z.object({
    landscape: z.literal("16:9").default("16:9"),
    portrait: z.literal("9:16").default("9:16"),
    square: z.literal("1:1").default("1:1"),
    cinematic: z.literal("21:9").default("21:9"),
  }),
  presets: z.object({
    youtube: z.object({ width: z.number(), height: z.number(), fps: z.number() }).default({
      width: 1920,
      height: 1080,
      fps: 30,
    }),
    tiktok: z.object({ width: z.number(), height: z.number(), fps: z.number() }).default({
      width: 1080,
      height: 1920,
      fps: 30,
    }),
    instagram: z.object({ width: z.number(), height: z.number(), fps: z.number() }).default({
      width: 1080,
      height: 1080,
      fps: 30,
    }),
    twitter: z.object({ width: z.number(), height: z.number(), fps: z.number() }).default({
      width: 1280,
      height: 720,
      fps: 30,
    }),
  }),
});

export type VideoSettings = z.infer<typeof videoSettingsSchema>;

// ============================================
// ANIMATION SETTINGS SCHEMA
// ============================================
export const animationSettingsSchema = z.object({
  defaultEasing: z.enum(["linear", "ease-in", "ease-out", "ease-in-out", "spring"]).default("ease-out"),
  defaultDuration: z.number().min(0.1).max(10).default(0.5),
  transitionStyle: z.enum(["fade", "slide", "zoom", "wipe", "none"]).default("fade"),
  springConfig: z.object({
    damping: z.number().default(10),
    mass: z.number().default(1),
    stiffness: z.number().default(100),
  }),
});

export type AnimationSettings = z.infer<typeof animationSettingsSchema>;

// ============================================
// COMPLETE BRAND SCHEMA
// ============================================
export const brandSchema = z.object({
  id: z.string().describe("Unique brand identifier"),
  name: z.string().describe("Brand display name"),
  description: z.string().optional().describe("Brand description"),
  createdAt: z.string().datetime().describe("Creation timestamp"),
  updatedAt: z.string().datetime().describe("Last update timestamp"),
  colors: brandColorsSchema,
  typography: brandTypographySchema,
  assets: brandAssetsSchema,
  videoSettings: videoSettingsSchema,
  animationSettings: animationSettingsSchema,
  metadata: z.record(z.unknown()).default({}).describe("Additional brand metadata"),
});

export type Brand = z.infer<typeof brandSchema>;

// ============================================
// PROJECT SCHEMA
// ============================================
export const projectSchema = z.object({
  id: z.string().describe("Unique project identifier"),
  name: z.string().describe("Project name"),
  description: z.string().optional().describe("Project description"),
  brandId: z.string().describe("Associated brand ID"),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
  status: z.enum(["draft", "active", "completed", "archived"]).default("draft"),
  compositions: z.array(z.string()).default([]).describe("List of composition IDs"),
  outputDir: z.string().default("./output"),
  settings: z.object({
    defaultComposition: z.string().optional(),
    autoSave: z.boolean().default(true),
    previewQuality: z.enum(["low", "medium", "high"]).default("medium"),
  }),
});

export type Project = z.infer<typeof projectSchema>;

// ============================================
// DEFAULT VALUES
// ============================================
export const defaultBrandColors: BrandColors = {
  primary: "#3B82F6",
  secondary: "#8B5CF6",
  accent: "#F59E0B",
  background: "#FFFFFF",
  text: "#1F2937",
  textSecondary: "#6B7280",
  success: "#10B981",
  warning: "#F59E0B",
  error: "#EF4444",
};

export const defaultBrandTypography: BrandTypography = {
  primaryFont: "Inter",
  secondaryFont: "Roboto",
  headingFont: "Inter",
  bodyFont: "Inter",
  fontSize: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 24,
    "2xl": 30,
    "3xl": 36,
    "4xl": 48,
  },
  fontWeight: {
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
};

export const defaultBrandAssets: BrandAssets = {
  logo: {
    primary: "",
    secondary: undefined,
    icon: undefined,
    watermark: undefined,
  },
  audio: {
    intro: undefined,
    outro: undefined,
    background: [],
    sfx: {},
  },
  video: {
    intro: undefined,
    outro: undefined,
    overlays: [],
    backgrounds: [],
  },
  images: {
    backgrounds: [],
    patterns: [],
    icons: {},
  },
};

export const defaultVideoSettings: VideoSettings = {
  defaultWidth: 1920,
  defaultHeight: 1080,
  defaultFps: 30,
  defaultDurationInSeconds: 60,
  aspectRatios: {
    landscape: "16:9",
    portrait: "9:16",
    square: "1:1",
    cinematic: "21:9",
  },
  presets: {
    youtube: { width: 1920, height: 1080, fps: 30 },
    tiktok: { width: 1080, height: 1920, fps: 30 },
    instagram: { width: 1080, height: 1080, fps: 30 },
    twitter: { width: 1280, height: 720, fps: 30 },
  },
};

export const defaultAnimationSettings: AnimationSettings = {
  defaultEasing: "ease-out",
  defaultDuration: 0.5,
  transitionStyle: "fade",
  springConfig: {
    damping: 10,
    mass: 1,
    stiffness: 100,
  },
};
