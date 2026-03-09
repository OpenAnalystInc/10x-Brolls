# Assets

Rules for managing images, videos, audio, and fonts in your project.

## Asset Organization

```
public/
├── audio/
│   ├── music/
│   │   ├── background-1.mp3
│   │   └── intro.mp3
│   └── sfx/
│       ├── click.wav
│       └── whoosh.wav
├── video/
│   ├── intros/
│   │   └── logo-reveal.mp4
│   └── overlays/
│       └── particles.webm
├── images/
│   ├── backgrounds/
│   │   └── gradient.png
│   ├── logos/
│   │   └── company-logo.svg
│   └── icons/
│       └── play.svg
└── fonts/
    ├── Inter-Regular.woff2
    └── Inter-Bold.woff2
```

## Using staticFile()

```tsx
import { staticFile, Img, Video, Audio } from 'remotion';

// Images
<Img src={staticFile('images/logos/company-logo.svg')} />

// Videos
<Video src={staticFile('video/intros/logo-reveal.mp4')} />

// Audio
<Audio src={staticFile('audio/music/background-1.mp3')} />
```

## Remotion Media Components

### Images

```tsx
import { Img } from 'remotion';

// Always use <Img> instead of <img>
<Img
  src={staticFile('images/logo.png')}
  style={{ width: 200, height: 'auto' }}
/>
```

### Videos

```tsx
import { OffthreadVideo, Video } from 'remotion';

// OffthreadVideo - Better for most cases (off-main-thread decoding)
<OffthreadVideo
  src={staticFile('video/background.mp4')}
  style={{ width: '100%' }}
/>

// Video - Use when you need frame-perfect sync
<Video
  src={staticFile('video/clip.mp4')}
  startFrom={30}  // Start from frame 30
  endAt={120}     // End at frame 120
/>
```

### Audio

```tsx
import { Audio } from 'remotion';

<Audio
  src={staticFile('audio/music/background.mp3')}
  volume={0.5}
  startFrom={0}
/>

// Multiple audio tracks
<>
  <Audio src={staticFile('audio/music/bg.mp3')} volume={0.3} />
  <Audio src={staticFile('audio/voiceover/intro.mp3')} volume={1} />
</>
```

## Brand Assets

```tsx
import { getActiveProjectBrand } from '@/lib/brand-manager';
import { staticFile, Img } from 'remotion';

export const BrandLogo: React.FC = () => {
  const brand = getActiveProjectBrand();

  if (!brand?.assets.logo.primary) {
    return null;
  }

  return (
    <Img
      src={staticFile(brand.assets.logo.primary)}
      style={{ width: 150 }}
    />
  );
};
```

## Loading Fonts

### Google Fonts

```tsx
import { loadFont, fontFamily } from '@remotion/google-fonts/Inter';

const { waitUntilDone } = loadFont();

export const MyComponent: React.FC = () => {
  return (
    <div style={{ fontFamily }}>
      Text with Inter font
    </div>
  );
};
```

### Custom Fonts

```css
/* src/styles/fonts.css */
@font-face {
  font-family: 'CustomFont';
  src: url('/fonts/CustomFont-Regular.woff2') format('woff2');
  font-weight: 400;
}

@font-face {
  font-family: 'CustomFont';
  src: url('/fonts/CustomFont-Bold.woff2') format('woff2');
  font-weight: 700;
}
```

```tsx
// Import in your component
import '../styles/fonts.css';

<div style={{ fontFamily: 'CustomFont' }}>
  Custom font text
</div>
```

## Image Sequences

```tsx
import { useCurrentFrame, staticFile, Img } from 'remotion';

export const ImageSequence: React.FC = () => {
  const frame = useCurrentFrame();

  // Assumes files named: frame-001.png, frame-002.png, etc.
  const paddedFrame = String(frame + 1).padStart(3, '0');

  return (
    <Img src={staticFile(`sequences/animation/frame-${paddedFrame}.png`)} />
  );
};
```

## Transparent Videos (WebM)

```tsx
import { OffthreadVideo } from 'remotion';

// WebM with alpha channel
<OffthreadVideo
  src={staticFile('video/overlays/confetti.webm')}
  transparent
  style={{
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
  }}
/>
```

## Best Practices

1. **Use Remotion components**: `<Img>`, `<Video>`, `<Audio>` instead of native elements
2. **Prefer OffthreadVideo**: Better performance for most video playback
3. **Organize by type**: Keep assets in type-specific directories
4. **Use staticFile()**: Required for assets in the public folder
5. **Load fonts early**: Ensure fonts are loaded before rendering
6. **WebM for transparency**: Use WebM format for videos with alpha channels
7. **Optimize assets**: Compress images/videos for faster loading
