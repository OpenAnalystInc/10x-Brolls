# Video Settings

Rules for configuring video dimensions, FPS, and output formats.

## Core Video Properties

Every Remotion composition requires:

```tsx
<Composition
  width={1920}           // Width in pixels
  height={1080}          // Height in pixels
  fps={30}               // Frames per second
  durationInFrames={300} // Total frames (duration = frames / fps)
/>
```

## Platform Presets

### YouTube (16:9)

```tsx
const YOUTUBE_PRESET = {
  width: 1920,
  height: 1080,
  fps: 30,     // or 60 for smoother video
};

// 4K YouTube
const YOUTUBE_4K_PRESET = {
  width: 3840,
  height: 2160,
  fps: 30,
};
```

### TikTok / Instagram Reels (9:16)

```tsx
const TIKTOK_PRESET = {
  width: 1080,
  height: 1920,
  fps: 30,
};
```

### Instagram Square (1:1)

```tsx
const INSTAGRAM_SQUARE_PRESET = {
  width: 1080,
  height: 1080,
  fps: 30,
};
```

### Twitter/X (16:9 or 1:1)

```tsx
const TWITTER_PRESET = {
  width: 1280,
  height: 720,
  fps: 30,
};
```

### LinkedIn (Various)

```tsx
// Landscape
const LINKEDIN_LANDSCAPE = { width: 1920, height: 1080, fps: 30 };

// Square
const LINKEDIN_SQUARE = { width: 1080, height: 1080, fps: 30 };

// Portrait
const LINKEDIN_PORTRAIT = { width: 1080, height: 1350, fps: 30 };
```

## Using Brand Video Settings

```tsx
import { useBrandVideoSettings } from '@/hooks/use-brand';

export const MyComposition: React.FC = () => {
  const videoSettings = useBrandVideoSettings();

  // Use brand defaults
  const width = videoSettings.defaultWidth;
  const height = videoSettings.defaultHeight;
  const fps = videoSettings.defaultFps;

  // Or use platform presets from brand
  const youtubePreset = videoSettings.presets.youtube;

  return <div>...</div>;
};
```

## Duration Calculations

```typescript
// Convert seconds to frames
const secondsToFrames = (seconds: number, fps: number) => Math.ceil(seconds * fps);

// Convert frames to seconds
const framesToSeconds = (frames: number, fps: number) => frames / fps;

// Example: 30 second video at 30fps
const duration = secondsToFrames(30, 30); // 900 frames
```

## FPS Guidelines

| Content Type | Recommended FPS |
|-------------|-----------------|
| Standard video | 30 |
| Smooth/cinematic | 24 |
| High action | 60 |
| Slow motion source | 120+ |
| GIF animations | 15-24 |

## Aspect Ratio Helpers

```typescript
const ASPECT_RATIOS = {
  '16:9': { width: 1920, height: 1080 },
  '9:16': { width: 1080, height: 1920 },
  '1:1': { width: 1080, height: 1080 },
  '4:3': { width: 1440, height: 1080 },
  '21:9': { width: 2560, height: 1080 },
};

function getDimensionsForAspect(
  aspectRatio: keyof typeof ASPECT_RATIOS,
  targetWidth?: number
) {
  const base = ASPECT_RATIOS[aspectRatio];
  if (!targetWidth) return base;

  const scale = targetWidth / base.width;
  return {
    width: targetWidth,
    height: Math.round(base.height * scale),
  };
}
```

## Configuration in remotion.config.ts

```typescript
import { Config } from '@remotion/cli/config';

// Override output dimensions
Config.overrideWidth(1920);
Config.overrideHeight(1080);

// Set scale factor (2 = 2x resolution)
Config.setScale(1);
```

## Dynamic Dimensions

```tsx
<Composition
  id="responsive-video"
  component={ResponsiveVideo}
  width={1920}
  height={1080}
  fps={30}
  durationInFrames={300}
  calculateMetadata={async ({ props }) => {
    // Dynamically set dimensions based on props
    if (props.platform === 'tiktok') {
      return { width: 1080, height: 1920 };
    }
    return { width: 1920, height: 1080 };
  }}
/>
```

## Best Practices

1. **Match platform specs**: Use correct dimensions for target platform
2. **Consider file size**: Higher resolution = larger files
3. **Test playback**: Ensure smooth playback at chosen FPS
4. **Use presets**: Define reusable dimension presets
5. **Dynamic calculation**: Use calculateMetadata for flexible compositions
