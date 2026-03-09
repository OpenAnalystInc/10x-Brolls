---
name: 10x-brolls
description: Video production with brand management using Remotion. Use this skill when the user wants to create video projects, manage brands, configure compositions, add assets, render videos, or work with Remotion Studio.
user-invocable: true
disable-model-invocation: false
allowed-tools: Read, Write, Edit, Glob, Grep, Bash(npm run:*), Bash(npx remotion:*), Bash(npx ts-node:*)
argument-hint: [action]
---

# 10x-Brolls Video Production Skill

A comprehensive video production system with brand management using Remotion.

## When to Use This Skill

Use this skill when the user wants to:
- Create a new video project
- Set up or manage brands (colors, fonts, logos)
- Add or manage assets (audio, video, images)
- Create video compositions
- Launch Remotion Studio
- Render videos for various platforms
- Configure video settings

## Natural Language Triggers

Activate when user says:
- "create a new video project"
- "set up a new brand"
- "start video production"
- "configure brand colors"
- "add intro video"
- "render for youtube/tiktok/instagram"
- "launch remotion studio"
- "add logo to brand"
- "change brand colors"
- "create composition"

## File Pattern Triggers

Activate when working with files in the project:
- `${CLAUDE_PLUGIN_ROOT}/src/compositions/**/*.tsx`
- `${CLAUDE_PLUGIN_ROOT}/src/brands/**/*.json`
- `${CLAUDE_PLUGIN_ROOT}/remotion.config.ts`
- `${CLAUDE_PLUGIN_ROOT}/src/Root.tsx`
- `${CLAUDE_PLUGIN_ROOT}/cli/**/*.ts`

## Available Skills

Use these namespaced skills:

### Project Management
- `/10x-brolls:new-project` - Create a new video project with brand association
- `/10x-brolls:studio` - Launch Remotion Studio

### Brand Management
- `/10x-brolls:new-brand` - Create brand with colors, fonts, assets
- `/10x-brolls:add-asset` - Add logo, audio, video, or image to brand

### Video Production
- `/10x-brolls:add-composition` - Create new video composition
- `/10x-brolls:render` - Export video to file

## Core Workflows

### Starting a New Project

1. Check for existing brands in `${CLAUDE_PLUGIN_ROOT}/src/brands/`
2. If no brands, create one first using `/10x-brolls:new-brand`
3. Create project with brand association
4. Set as active project
5. Offer to launch Remotion Studio with `/10x-brolls:studio`

### Creating a Brand

1. Gather brand name and description
2. Collect colors: primary, secondary, accent, background, text
3. Collect typography: primary font, secondary font
4. Create brand using functions in `${CLAUDE_PLUGIN_ROOT}/src/lib/brand-manager.ts`
5. Offer to add assets with `/10x-brolls:add-asset`

### Rendering a Video

1. Verify active project exists
2. Show available compositions
3. Select platform preset or custom settings
4. Execute render with `npm run render` or `npx remotion render`
5. Report output location and file size

## Key Project Files

These paths are relative to the plugin/project root (`${CLAUDE_PLUGIN_ROOT}`):

| File | Purpose |
|------|---------|
| `src/lib/brand-manager.ts` | Brand/project CRUD operations |
| `src/lib/brand-types.ts` | Zod schemas for brands |
| `src/Root.tsx` | Composition registry |
| `src/compositions/*.tsx` | Video composition components |
| `remotion.config.ts` | Remotion configuration |
| `cli/index.ts` | CLI implementation |
| `src/brands/*.json` | Brand configuration files |
| `src/brands/projects.json` | Project storage |
| `src/brands/.active-project` | Active project ID |

## Reference Documentation

For detailed implementation guidance, see these files in the `rules/` subdirectory:

- [Brand Setup](rules/brand-setup.md) - Colors, typography, assets
- [Compositions](rules/compositions.md) - Creating video compositions
- [Animations](rules/animations.md) - Interpolation and spring animations
- [Assets](rules/assets.md) - Managing media files
- [Audio](rules/audio.md) - Music and sound effects
- [Transitions](rules/transitions.md) - Scene transitions
- [Rendering](rules/rendering.md) - Export settings and codecs
- [Video Settings](rules/video-settings.md) - Dimensions and FPS
- [Components](rules/components.md) - Reusable video components
- [Project Management](rules/project-management.md) - Projects workflow

## npm Scripts

Run these from the project root:

| Command | Description |
|---------|-------------|
| `npm run start` | Interactive CLI for project setup |
| `npm run studio` | Launch Remotion Studio |
| `npm run render` | Render a composition |
| `npm run brand:create` | Create new brand via CLI |
| `npm run brand:list` | List all brands |
| `npm run project:create` | Create new project via CLI |
| `npm run project:list` | List all projects |
