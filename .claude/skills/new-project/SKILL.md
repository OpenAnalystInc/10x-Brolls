---
name: new-project
description: Create a new video project with brand setup. Use when user wants to start a new video production project.
user-invocable: true
disable-model-invocation: false
allowed-tools: Read, Write, Edit, Bash(npm run:*), Bash(npx ts-node:*), AskUserQuestion
argument-hint: [project-name]
---

# Create New Video Project

Create a new video project with brand association for 10x-Brolls.

## Behavior

When this skill is invoked:

1. **Check for existing brands**
   - Read `src/brands/` to find existing brands
   - If no brands exist, prompt user to create a brand first using `/new-brand`

2. **Gather project information using AskUserQuestion**
   - Project name (required)
   - Project description (optional)
   - Select brand to associate with project

3. **Create the project**
   - Use functions from `src/lib/brand-manager.ts`
   - Call `createProject({ name, description, brandId })`
   - Set the new project as active with `setActiveProject()`
   - Create output directory for the project

4. **Offer next steps**
   - Launch Remotion Studio (`/studio`)
   - Create first composition (`/add-composition`)
   - Add assets to brand (`/add-asset`)

## Key Files

- `src/lib/brand-manager.ts` - `createProject()`, `setActiveProject()`, `listBrands()`
- `src/lib/brand-types.ts` - Project schema definition
- `src/brands/projects.json` - Project storage

## Example Prompts

Ask the user:
- "What would you like to name your new project?"
- "Select the brand for this project: [list brands]"
- "Would you like to launch Remotion Studio now?"

## Example Output

```
Created project "Marketing Campaign Q1"
Brand: Acme Corp
Project ID: 1706644800000-abc123def

Active project set. You can now:
- Run `npm run studio` to launch Remotion Studio
- Use /add-composition to create a video composition
```
