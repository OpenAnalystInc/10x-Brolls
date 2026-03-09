---
name: add-composition
description: Create a new video composition. Use when user wants to add a new video template or composition type.
user-invocable: true
disable-model-invocation: false
allowed-tools: Read, Write, Edit, AskUserQuestion
argument-hint: [composition-name]
---

# Add Composition

Create a new video composition for the current project.

## Arguments

- `$0` - Composition name (optional, will prompt if not provided)

## Behavior

When this skill is invoked:

1. **Gather composition details using AskUserQuestion**
   - Composition name/ID (lowercase with hyphens)
   - Type: intro, content, outro, custom
   - Platform preset: youtube, tiktok, instagram, custom
   - Duration in seconds

2. **Generate composition code**
   - Create new file in `src/compositions/`
   - Define Zod schema for visual editing
   - Use active brand colors as defaults
   - Create React component with animations

3. **Register in Root.tsx**
   - Add import statement
   - Add `<Composition>` element with schema and defaults

4. **Offer customization options**
   - Animation style (fade, slide, zoom, spring)
   - Background type (solid, gradient, video)

## Key Files

- `src/compositions/*.tsx` - Existing composition examples
- `src/Root.tsx` - Composition registry
- `src/lib/brand-types.ts` - Brand schema for defaults

## Composition Template

```tsx
import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';
import { z } from 'zod';
import { zColor } from '@remotion/zod-types';

export const {{name}}Schema = z.object({
  title: z.string(),
  backgroundColor: zColor(),
  textColor: zColor(),
});

type {{Name}}Props = z.infer<typeof {{name}}Schema>;

export const {{Name}}: React.FC<{{Name}}Props> = ({
  title,
  backgroundColor,
  textColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{ backgroundColor, color: textColor, opacity }}>
      <h1>{title}</h1>
    </div>
  );
};
```

## Root.tsx Registration

```tsx
import { {{Name}}, {{name}}Schema } from './compositions/{{Name}}';

<Composition
  id="{{id}}"
  component={{Name}}
  schema={{name}}Schema
  durationInFrames={150}
  fps={30}
  width={1920}
  height={1080}
  defaultProps={{
    title: 'Title',
    backgroundColor: '#FFFFFF',
    textColor: '#1F2937',
  }}
/>
```

## Example Output

```
Created composition "ProductDemo"

Files created:
  - src/compositions/ProductDemo.tsx

Registered in Root.tsx under "Content" folder

Composition details:
  ID: product-demo
  Dimensions: 1920x1080
  FPS: 30
  Duration: 5 seconds (150 frames)

Launch Remotion Studio to edit props visually.
```
