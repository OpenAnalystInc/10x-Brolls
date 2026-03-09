# Project Management

Rules for creating and managing projects with brand associations.

## Project Structure

Each project in 10x-Brolls contains:

- **Brand association**: Links to a specific brand configuration
- **Status**: Draft, active, completed, or archived
- **Compositions**: List of video compositions
- **Output directory**: Where rendered videos are saved
- **Settings**: Preview quality, auto-save, default composition

## Creating a Project

### Using CLI

```bash
# Interactive creation
npm run start

# Or directly
npm run project:create
```

### Programmatically

```typescript
import { createProject, createBrand } from '@/lib/brand-manager';

// First create a brand
const brand = createBrand({
  name: 'My Brand',
  colors: { primary: '#3B82F6' },
});

// Then create a project with that brand
const project = createProject({
  name: 'My Video Project',
  description: 'A collection of promotional videos',
  brandId: brand.id,
});
```

## Project Workflow

```
┌─────────────────────────────────────────────────────┐
│                    npm run start                     │
└─────────────────────────────────────────────────────┘
                          │
                          ▼
           ┌──────────────────────────────┐
           │  Do you have an active       │
           │  project?                    │
           └──────────────────────────────┘
                 │              │
                Yes            No
                 │              │
                 ▼              ▼
        ┌────────────┐  ┌────────────────────┐
        │ Continue?  │  │ Select existing or │
        │ Switch?    │  │ create new project │
        │ New?       │  └────────────────────┘
        └────────────┘
                 │
                 ▼
        ┌────────────────────┐
        │ Launch Remotion    │
        │ Studio             │
        └────────────────────┘
```

## Managing Projects

### List Projects

```bash
npm run project:list
```

### Select Active Project

```bash
npm run project:select
```

### Project Status

```typescript
type ProjectStatus = 'draft' | 'active' | 'completed' | 'archived';

// Update project status
updateProject(projectId, { status: 'active' });
```

## Project Settings

```typescript
const projectSettings = {
  defaultComposition: 'branded-intro', // Default composition to show
  autoSave: true,                       // Auto-save props changes
  previewQuality: 'medium',             // low, medium, high
};
```

## Multi-Project Workflow

```
Brand A (Corporate)
├── Project 1: Q1 Marketing Videos
│   ├── branded-intro
│   ├── product-demo
│   └── testimonial
├── Project 2: Social Media Content
│   ├── tiktok-intro
│   └── instagram-reel
└── Project 3: Training Videos

Brand B (Startup)
├── Project 4: Launch Campaign
└── Project 5: Investor Pitch
```

## Switching Between Projects

When you switch projects:

1. The brand configuration is loaded
2. Brand colors become available in compositions
3. Brand assets are accessible via `staticFile()`
4. Previous project state is preserved

## Output Organization

```
output/
├── {project-id-1}/
│   ├── branded-intro.mp4
│   ├── product-demo.mp4
│   └── thumbnails/
├── {project-id-2}/
│   └── tiktok-intro.mp4
└── {project-id-3}/
    └── youtube-video.mp4
```

## Best Practices

1. **One brand per project**: Keep brand associations clear
2. **Descriptive names**: Use meaningful project names
3. **Use statuses**: Track project lifecycle
4. **Organize outputs**: Each project has its own output directory
5. **Archive completed**: Move finished projects to archived status
