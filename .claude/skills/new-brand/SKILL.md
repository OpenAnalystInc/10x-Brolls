---
name: new-brand
description: Create a new brand configuration with colors, typography, and assets. Use when user wants to set up brand identity for video production.
user-invocable: true
disable-model-invocation: false
allowed-tools: Read, Write, Edit, Bash(npm run:*), AskUserQuestion
argument-hint: [brand-name]
---

# Create New Brand

Create a new brand configuration for 10x-Brolls video production.

## Behavior

When this skill is invoked:

1. **Gather brand information using AskUserQuestion**
   - Brand name (required)
   - Brand description (optional)
   - Primary color (hex, e.g., #3B82F6)
   - Secondary color (hex)
   - Accent color (hex)
   - Background color (hex)
   - Text color (hex)
   - Primary font family (e.g., Inter, Roboto)
   - Secondary font family

2. **Create the brand**
   - Validate color inputs (must be valid hex codes like #RRGGBB)
   - Use `createBrand()` from `src/lib/brand-manager.ts`
   - Save brand configuration to `src/brands/{id}.json`

3. **Offer to add assets**
   - Logo (primary, secondary, icon, watermark)
   - Audio (intro, outro, background music)
   - Video (intro, outro, backgrounds)

4. **Offer next steps**
   - Create a project with this brand (`/new-project`)
   - Add more assets (`/add-asset`)

## Key Files

- `src/lib/brand-manager.ts` - `createBrand()` function
- `src/lib/brand-types.ts` - Brand schema with all fields
- `src/brands/*.json` - Brand configuration storage

## Color Validation

Colors must be valid hex format: `#RRGGBB`
- Valid: `#3B82F6`, `#ffffff`, `#000000`
- Invalid: `blue`, `rgb(0,0,0)`, `3B82F6`

## Default Color Palette

```
Primary:        #3B82F6 (Blue)
Secondary:      #8B5CF6 (Purple)
Accent:         #F59E0B (Amber)
Background:     #FFFFFF (White)
Text:           #1F2937 (Dark Gray)
Text Secondary: #6B7280 (Gray)
Success:        #10B981 (Green)
Warning:        #F59E0B (Amber)
Error:          #EF4444 (Red)
```

## Example Output

```
Created brand "Acme Corp"
Brand ID: 1706644800000-xyz789

Colors:
  Primary:    #3B82F6 ██
  Secondary:  #8B5CF6 ██
  Accent:     #F59E0B ██

Typography:
  Primary Font: Inter
  Secondary Font: Roboto

Next steps:
- Use /new-project to create a project with this brand
- Use /add-asset to add logos, audio, or video
```
