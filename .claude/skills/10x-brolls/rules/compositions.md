# Compositions

Rules for defining video compositions with proper schemas and props.

## Composition Structure

Every composition in 10x-Brolls should:

1. Have a Zod schema for visual editing
2. Include brand-aware default props
3. Use proper TypeScript types
4. Be registered in the root file

## Basic Composition

```tsx
import { Composition } from 'remotion';
import { z } from 'zod';
import { zColor } from '@remotion/zod-types';

// Define schema for visual editing
const myCompositionSchema = z.object({
  title: z.string(),
  subtitle: z.string().optional(),
  backgroundColor: zColor(),
  textColor: zColor(),
});

type MyCompositionProps = z.infer<typeof myCompositionSchema>;

// The component
export const MyComposition: React.FC<MyCompositionProps> = ({
  title,
  subtitle,
  backgroundColor,
  textColor,
}) => {
  return (
    <div style={{ backgroundColor, color: textColor }}>
      <h1>{title}</h1>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
};

// Register in Root.tsx
<Composition
  id="my-composition"
  component={MyComposition}
  schema={myCompositionSchema}
  durationInFrames={150}
  fps={30}
  width={1920}
  height={1080}
  defaultProps={{
    title: 'Hello World',
    subtitle: 'Welcome to 10x-Brolls',
    backgroundColor: '#FFFFFF',
    textColor: '#1F2937',
  }}
/>
```

## Brand-Aware Composition

```tsx
import { getActiveProjectBrand } from '@/lib/brand-manager';

const brand = getActiveProjectBrand();

<Composition
  id="branded-intro"
  component={BrandedIntro}
  schema={brandedIntroSchema}
  durationInFrames={90}
  fps={30}
  width={1920}
  height={1080}
  defaultProps={{
    title: 'Welcome',
    primaryColor: brand?.colors.primary || '#3B82F6',
    secondaryColor: brand?.colors.secondary || '#8B5CF6',
    fontFamily: brand?.typography.primaryFont || 'Inter',
  }}
/>
```

## Dynamic Metadata with calculateMetadata

```tsx
<Composition
  id="dynamic-video"
  component={DynamicVideo}
  schema={dynamicVideoSchema}
  durationInFrames={300}
  fps={30}
  width={1920}
  height={1080}
  defaultProps={{
    videoUrl: '',
  }}
  calculateMetadata={async ({ props }) => {
    // Fetch video metadata to determine duration
    const { durationInSeconds } = await getVideoMetadata(props.videoUrl);
    return {
      durationInFrames: Math.ceil(durationInSeconds * 30),
    };
  }}
/>
```

## Organizing Compositions with Folders

```tsx
import { Folder } from 'remotion';

export const Root: React.FC = () => {
  return (
    <>
      <Folder name="Intros">
        <Composition id="intro-simple" ... />
        <Composition id="intro-animated" ... />
      </Folder>

      <Folder name="Content">
        <Composition id="content-slide" ... />
        <Composition id="content-video" ... />
      </Folder>

      <Folder name="Outros">
        <Composition id="outro-cta" ... />
        <Composition id="outro-social" ... />
      </Folder>
    </>
  );
};
```

## Platform Presets

```tsx
// YouTube preset
<Composition
  id="youtube-video"
  width={1920}
  height={1080}
  fps={30}
  ...
/>

// TikTok preset
<Composition
  id="tiktok-video"
  width={1080}
  height={1920}
  fps={30}
  ...
/>

// Instagram Reels preset
<Composition
  id="instagram-reel"
  width={1080}
  height={1920}
  fps={30}
  ...
/>

// Instagram Square preset
<Composition
  id="instagram-square"
  width={1080}
  height={1080}
  fps={30}
  ...
/>
```

## Best Practices

1. **Always use schemas**: Enable visual editing in Remotion Studio
2. **Type your props**: Use `z.infer<typeof schema>` for type safety
3. **Organize with folders**: Group related compositions logically
4. **Use platform presets**: Pre-configure dimensions for common platforms
5. **Calculate metadata**: For dynamic content, compute duration from assets
