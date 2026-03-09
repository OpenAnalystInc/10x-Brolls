/**
 * Brand Hook
 * Access active brand configuration in components
 */

import { useMemo } from "react";
import {
  getActiveProject,
  getActiveProjectBrand,
  getBrand,
  listBrands,
} from "../lib/brand-manager";
import type { Brand, Project } from "../lib/brand-types";

/**
 * Get the currently active brand
 */
export function useActiveBrand(): Brand | null {
  return useMemo(() => {
    try {
      return getActiveProjectBrand();
    } catch {
      return null;
    }
  }, []);
}

/**
 * Get the currently active project
 */
export function useActiveProject(): Project | null {
  return useMemo(() => {
    try {
      return getActiveProject();
    } catch {
      return null;
    }
  }, []);
}

/**
 * Get a specific brand by ID
 */
export function useBrand(brandId: string): Brand | null {
  return useMemo(() => {
    try {
      return getBrand(brandId);
    } catch {
      return null;
    }
  }, [brandId]);
}

/**
 * Get all available brands
 */
export function useBrands(): Brand[] {
  return useMemo(() => {
    try {
      return listBrands();
    } catch {
      return [];
    }
  }, []);
}

/**
 * Get brand colors with fallback defaults
 */
export function useBrandColors() {
  const brand = useActiveBrand();

  return useMemo(
    () =>
      brand?.colors || {
        primary: "#3B82F6",
        secondary: "#8B5CF6",
        accent: "#F59E0B",
        background: "#FFFFFF",
        text: "#1F2937",
        textSecondary: "#6B7280",
        success: "#10B981",
        warning: "#F59E0B",
        error: "#EF4444",
      },
    [brand]
  );
}

/**
 * Get brand typography with fallback defaults
 */
export function useBrandTypography() {
  const brand = useActiveBrand();

  return useMemo(
    () =>
      brand?.typography || {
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
      },
    [brand]
  );
}

/**
 * Get brand assets
 */
export function useBrandAssets() {
  const brand = useActiveBrand();

  return useMemo(
    () =>
      brand?.assets || {
        logo: { primary: "" },
        audio: { background: [], sfx: {} },
        video: { overlays: [], backgrounds: [] },
        images: { backgrounds: [], patterns: [], icons: {} },
      },
    [brand]
  );
}

/**
 * Get brand video settings
 */
export function useBrandVideoSettings() {
  const brand = useActiveBrand();

  return useMemo(
    () =>
      brand?.videoSettings || {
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
      },
    [brand]
  );
}

/**
 * Get brand animation settings
 */
export function useBrandAnimationSettings() {
  const brand = useActiveBrand();

  return useMemo(
    () =>
      brand?.animationSettings || {
        defaultEasing: "ease-out",
        defaultDuration: 0.5,
        transitionStyle: "fade",
        springConfig: {
          damping: 10,
          mass: 1,
          stiffness: 100,
        },
      },
    [brand]
  );
}
