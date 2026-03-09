# Rendering

Rules for rendering videos with different codecs and quality settings.

## CLI Rendering

```bash
# Basic render
npx remotion render src/index.ts my-composition out/video.mp4

# With specific codec
npx remotion render src/index.ts my-composition out/video.mp4 --codec=h264

# High quality ProRes
npx remotion render src/index.ts my-composition out/video.mov --codec=prores --prores-profile=hq

# WebM for web
npx remotion render src/index.ts my-composition out/video.webm --codec=vp9
```

## Configuration-Based Rendering

```typescript
// remotion.config.ts
import { Config } from '@remotion/cli/config';

// H.264 (most compatible)
Config.setCodec('h264');
Config.setCrf(18); // Lower = higher quality (18-23 recommended)
Config.setVideoBitrate('5M');

// Audio settings
Config.setAudioCodec('aac');
Config.setAudioBitrate('192K');

// Output quality
Config.setJpegQuality(90);
Config.setScale(1); // 2 for 2x resolution
```

## Codec Options

### H.264 (Default, Most Compatible)

```bash
npx remotion render ... --codec=h264 --crf=18
```

### H.265/HEVC (Better compression)

```bash
npx remotion render ... --codec=h265 --crf=23
```

### ProRes (Professional, large files)

```bash
# Profiles: 4444-xq, 4444, hq, standard, light, proxy
npx remotion render ... --codec=prores --prores-profile=hq
```

### VP9/WebM (Web optimized)

```bash
npx remotion render ... --codec=vp9 --crf=31
```

## Rendering with Input Props

```bash
# Pass props via CLI
npx remotion render src/index.ts my-composition out.mp4 \
  --props='{"title": "Custom Title", "color": "#FF0000"}'

# From a JSON file
npx remotion render src/index.ts my-composition out.mp4 \
  --props=./my-props.json
```

## Batch Rendering

```typescript
// scripts/batch-render.ts
import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';

async function batchRender() {
  const bundled = await bundle({
    entryPoint: './src/index.ts',
  });

  const compositions = [
    { id: 'intro', props: { title: 'Welcome' } },
    { id: 'content', props: { title: 'Main Content' } },
    { id: 'outro', props: { title: 'Thanks!' } },
  ];

  for (const comp of compositions) {
    const composition = await selectComposition({
      serveUrl: bundled,
      id: comp.id,
      inputProps: comp.props,
    });

    await renderMedia({
      composition,
      serveUrl: bundled,
      codec: 'h264',
      outputLocation: `out/${comp.id}.mp4`,
    });

    console.log(`Rendered ${comp.id}`);
  }
}

batchRender();
```

## Frame Range Rendering

```bash
# Render specific frames
npx remotion render ... --frames=0-90

# Render from frame 60 to end
npx remotion render ... --frames=60-
```

## Still Images

```bash
# Render a single frame as PNG
npx remotion still src/index.ts my-composition out/frame.png --frame=45

# As JPEG
npx remotion still src/index.ts my-composition out/frame.jpg --image-format=jpeg
```

## GIF Rendering

```bash
npx remotion render src/index.ts my-composition out/animation.gif \
  --codec=gif \
  --every-nth-frame=2 \
  --number-of-gif-loops=0  # 0 = infinite loop
```

## Rendering Performance

```typescript
// remotion.config.ts

// Parallel rendering (default: half CPU cores)
Config.setConcurrency(8);

// Enable caching
Config.setCachingEnabled(true);

// Increase timeout for complex frames
Config.setDelayRenderTimeoutInMilliseconds(60000);

// Hardware acceleration
Config.setHardwareAcceleration('auto');
```

## Brand-Specific Render Settings

```typescript
import { getActiveProjectBrand } from '@/lib/brand-manager';

const brand = getActiveProjectBrand();
const settings = brand?.videoSettings;

// Use brand defaults
const outputConfig = {
  width: settings?.defaultWidth || 1920,
  height: settings?.defaultHeight || 1080,
  fps: settings?.defaultFps || 30,
};
```

## Render Presets

```typescript
// lib/render-presets.ts

export const RENDER_PRESETS = {
  youtube: {
    width: 1920,
    height: 1080,
    fps: 30,
    codec: 'h264',
    crf: 18,
    audioBitrate: '192K',
  },
  tiktok: {
    width: 1080,
    height: 1920,
    fps: 30,
    codec: 'h264',
    crf: 20,
    audioBitrate: '128K',
  },
  instagram: {
    width: 1080,
    height: 1080,
    fps: 30,
    codec: 'h264',
    crf: 20,
    audioBitrate: '128K',
  },
  twitter: {
    width: 1280,
    height: 720,
    fps: 30,
    codec: 'h264',
    crf: 23,
    audioBitrate: '128K',
  },
  highQuality: {
    width: 3840,
    height: 2160,
    fps: 60,
    codec: 'prores',
    proresProfile: 'hq',
  },
};
```

## Best Practices

1. **Choose codec wisely**:
   - H.264 for general use and compatibility
   - ProRes for professional editing workflows
   - VP9/WebM for web embedding

2. **Balance quality/size**:
   - CRF 18-20 for high quality
   - CRF 23-28 for smaller files

3. **Match platform specs**:
   - Use platform-specific presets
   - Check upload requirements

4. **Optimize performance**:
   - Increase concurrency for faster renders
   - Enable caching
   - Use hardware acceleration when available

5. **Test before full render**:
   - Render a frame range first
   - Check quality at different CRF values
