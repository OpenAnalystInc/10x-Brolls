# Brand Setup

Rules for setting up and configuring brands with colors, typography, and assets.

## Brand Configuration

Each brand in 10x-Brolls contains:

- **Colors**: Primary, secondary, accent, background, text colors
- **Typography**: Font families, sizes, and weights
- **Assets**: Logos, audio, video, and image resources
- **Video Settings**: Default dimensions, FPS, and presets
- **Animation Settings**: Default easing, transitions, and spring configs

## Creating a Brand

### Using CLI

```bash
npm run cli brand create
```

This will prompt you for:
1. Brand name
2. Description (optional)
3. Primary color (hex)
4. Secondary color (hex)
5. Accent color (hex)
6. Background color (hex)
7. Text color (hex)
8. Primary font family
9. Secondary font family

### Programmatically

```typescript
import { createBrand } from '@/lib/brand-manager';

const brand = createBrand({
  name: 'My Brand',
  description: 'A video production brand',
  colors: {
    primary: '#3B82F6',
    secondary: '#8B5CF6',
    accent: '#F59E0B',
  },
  typography: {
    primaryFont: 'Inter',
    secondaryFont: 'Roboto',
  },
});
```

## Brand Color Schema

```typescript
const brandColorsSchema = z.object({
  primary: zColor(),      // Main brand color
  secondary: zColor(),    // Secondary actions/accents
  accent: zColor(),       // Highlights and CTAs
  background: zColor(),   // Background color
  text: zColor(),         // Primary text color
  textSecondary: zColor(), // Secondary text
  success: zColor(),      // Success states
  warning: zColor(),      // Warning states
  error: zColor(),        // Error states
});
```

## Using Brand Colors in Components

```tsx
import { useActiveBrand } from '@/hooks/use-brand';

export const BrandedTitle: React.FC<{ text: string }> = ({ text }) => {
  const brand = useActiveBrand();

  return (
    <h1 style={{
      color: brand.colors.primary,
      fontFamily: brand.typography.headingFont,
      fontSize: brand.typography.fontSize['4xl'],
    }}>
      {text}
    </h1>
  );
};
```

## Brand Assets Structure

```
public/
├── brands/
│   └── {brand-id}/
│       ├── logos/
│       │   ├── primary.svg
│       │   ├── secondary.png
│       │   └── watermark.png
│       ├── audio/
│       │   ├── intro.mp3
│       │   ├── outro.mp3
│       │   └── background/
│       ├── video/
│       │   ├── intro.mp4
│       │   └── overlays/
│       └── images/
│           ├── backgrounds/
│           └── patterns/
```

## Best Practices

1. **Consistent Colors**: Define all color variants upfront
2. **Font Loading**: Use `@remotion/google-fonts` or load custom fonts in `public/fonts`
3. **Asset Organization**: Keep brand assets in brand-specific directories
4. **Export Config**: Use `exportBrandConfig()` to generate TypeScript config files
