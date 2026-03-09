---
name: render
description: Render a video composition to file. Use when user wants to export/render a video for YouTube, TikTok, Instagram, or other platforms.
user-invocable: true
disable-model-invocation: false
allowed-tools: Read, Bash(npm run render:*), Bash(npx remotion render:*), AskUserQuestion
argument-hint: [composition] [--platform youtube|tiktok|instagram]
---

# Render Video

Export a composition to a video file.

## Arguments

- `$0` - Composition ID to render (optional, will prompt if not provided)
- `--platform` - Target platform: youtube, tiktok, instagram, twitter
- `--output` - Custom output path
- `--codec` - Video codec: h264, h265, prores, vp9
- `--quality` - Quality: draft, normal, high

## Behavior

When this skill is invoked:

1. **Check active project**
   - Ensure a project is active
   - Load brand configuration for output path

2. **Select composition**
   - If not specified in arguments, show list of available compositions
   - Include platform presets

3. **Configure render settings**
   - Use platform preset if `--platform` specified
   - Or ask for custom settings

4. **Execute render**
   - Run `npx remotion render src/index.ts [composition] [output]`
   - Show progress
   - Save to project output directory

5. **Report result**
   - Output file path
   - File size
   - Duration

## Platform Presets

| Platform | Dimensions | Codec | CRF |
|----------|------------|-------|-----|
| YouTube | 1920x1080 | H.264 | 18 |
| TikTok | 1080x1920 | H.264 | 20 |
| Instagram | 1080x1080 | H.264 | 20 |
| Twitter | 1280x720 | H.264 | 23 |

## Render Commands

```bash
# Basic render
npx remotion render src/index.ts branded-intro out/video.mp4

# Platform-specific
npm run render:youtube
npm run render:tiktok
npm run render:instagram

# With options
npx remotion render src/index.ts branded-intro out/video.mp4 --codec=h264 --crf=18
```

## Example Usage

```
/render branded-intro --platform youtube
/render tiktok-intro
/render --output ./exports/my-video.mp4
```

## Example Output

```
Rendering "branded-intro"...

Settings:
  Dimensions: 1920x1080
  FPS: 30
  Codec: H.264
  Duration: 3 seconds (90 frames)

Progress: [████████████████████] 100%

Render complete!
  Output: output/1706644800000-abc123/branded-intro.mp4
  Size: 2.4 MB
  Duration: 3.0s
```
