---
name: studio
description: Launch Remotion Studio with the active project. Use when user wants to preview, edit, or work on video compositions.
user-invocable: true
disable-model-invocation: false
allowed-tools: Read, Bash(npm run studio), Bash(npx remotion studio)
---

# Launch Remotion Studio

Open Remotion Studio for video editing and preview.

## Behavior

When this skill is invoked:

1. **Check for active project**
   - Read `src/brands/.active-project` for active project ID
   - If no active project, prompt to select or create one
   - Load project and brand configuration

2. **Export brand configuration**
   - Call `exportBrandConfig()` to generate TypeScript config
   - Make brand colors/fonts available to compositions

3. **Launch Remotion Studio**
   - Run `npm run studio` or `npx remotion studio`
   - Studio opens at http://localhost:3000

4. **Show helpful info**
   - Current project and brand name
   - Available compositions
   - Keyboard shortcuts

## Key Files

- `src/lib/brand-manager.ts` - `getActiveProject()`, `exportBrandConfig()`
- `remotion.config.ts` - Studio configuration
- `src/Root.tsx` - Registered compositions

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| Space | Play/Pause |
| J/K/L | Rewind/Pause/Forward |
| I/O | Set in/out points |
| X | Clear in/out points |
| R | Open render dialog |
| Cmd/Ctrl+J | Toggle props panel |
| Cmd/Ctrl+K | Quick switcher |
| ? | Show all shortcuts |

## Available Compositions

After launching, these compositions are available:
- `branded-intro` - Animated intro with brand colors
- `text-slide` - Text content slide
- `video-overlay` - Video with text overlay
- `logo-reveal` - Animated logo reveal
- Platform presets: `youtube-intro`, `tiktok-intro`, `instagram-square`, `twitter-video`

## Example Output

```
Launching Remotion Studio...

Active Project: Marketing Campaign Q1
Brand: Acme Corp

Studio running at http://localhost:3000

Tips:
- Press Cmd+J to open the props editor
- Edit values visually and see live preview
- Press R to render when ready
```
