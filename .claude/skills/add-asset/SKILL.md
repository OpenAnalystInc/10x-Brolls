---
name: add-asset
description: Add an asset (logo, audio, video, image) to a brand. Use when user wants to add media files to their brand configuration.
user-invocable: true
disable-model-invocation: false
allowed-tools: Read, Write, Edit, Bash(cp:*), Bash(mkdir:*), AskUserQuestion
argument-hint: [type] [path]
---

# Add Asset to Brand

Add media assets to the current brand configuration.

## Arguments

- `$0` - Asset type: logo, audio, video, image
- `$1` - Path to the asset file (local path or URL)

## Behavior

When this skill is invoked:

1. **Determine asset type**
   - If not specified, ask user to select type

2. **Get asset details based on type**

   **Logo options:**
   - primary - Main brand logo
   - secondary - Alternate version
   - icon - Small icon/favicon
   - watermark - Semi-transparent overlay

   **Audio options:**
   - intro - Intro music
   - outro - Outro music
   - background - Background music track
   - sfx - Sound effect (with name)

   **Video options:**
   - intro - Intro video
   - outro - Outro video
   - background - Background video
   - overlay - Video overlay

   **Image options:**
   - background - Background image
   - pattern - Pattern/texture
   - icon - Icon image (with name)

3. **Copy/reference asset**
   - Copy file to `public/brands/{brand-id}/{type}/`
   - Or store URL reference
   - Update brand configuration using `addBrandAsset()`

4. **Confirm addition**
   - Show updated asset in brand
   - Provide usage example in compositions

## Key Files

- `src/lib/brand-manager.ts` - `addBrandAsset()`, `getBrand()`
- `public/brands/{id}/` - Asset storage directories

## Directory Structure

```
public/
└── brands/
    └── {brand-id}/
        ├── logos/
        │   ├── primary.svg
        │   └── icon.png
        ├── audio/
        │   ├── intro.mp3
        │   └── background/
        ├── video/
        │   └── intro.mp4
        └── images/
            └── backgrounds/
```

## Usage in Compositions

```tsx
import { staticFile, Img, Audio, OffthreadVideo } from 'remotion';

// Logo
<Img src={staticFile('brands/{id}/logos/primary.svg')} />

// Audio
<Audio src={staticFile('brands/{id}/audio/intro.mp3')} />

// Video
<OffthreadVideo src={staticFile('brands/{id}/video/intro.mp4')} />
```

## Example Usage

```
/add-asset logo ./branding/logo.svg
/add-asset audio intro ./music/intro.mp3
/add-asset video background https://example.com/bg.mp4
```

## Example Output

```
Added logo to brand "Acme Corp"

Asset details:
  Type: Logo (Primary)
  Path: public/brands/1706644800000-abc/logos/logo.svg

Usage in compositions:
  <Img src={staticFile('brands/1706644800000-abc/logos/logo.svg')} />

Or use the brand hook:
  const { assets } = useBrandAssets();
  <Img src={staticFile(assets.logo.primary)} />
```
