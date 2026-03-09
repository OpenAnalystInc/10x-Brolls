# Components

Rules for building reusable video components with brand integration.

## Component Structure

Video components in 10x-Brolls should:

1. Accept brand-aware props
2. Use Remotion hooks for animation
3. Be reusable across compositions
4. Support visual editing via schemas

## Basic Component Template

```tsx
import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate } from 'remotion';

interface MyComponentProps {
  text: string;
  color: string;
  fontSize?: number;
}

export const MyComponent: React.FC<MyComponentProps> = ({
  text,
  color,
  fontSize = 48,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        color,
        fontSize,
        opacity,
      }}
    >
      {text}
    </div>
  );
};
```

## Brand-Integrated Component

```tsx
import React from 'react';
import { useBrandColors, useBrandTypography } from '@/hooks/use-brand';

interface BrandedTitleProps {
  text: string;
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const BrandedTitle: React.FC<BrandedTitleProps> = ({
  text,
  variant = 'primary',
  size = 'lg',
}) => {
  const colors = useBrandColors();
  const typography = useBrandTypography();

  const colorMap = {
    primary: colors.text,
    secondary: colors.textSecondary,
  };

  const sizeMap = {
    sm: typography.fontSize.lg,
    md: typography.fontSize.xl,
    lg: typography.fontSize['2xl'],
    xl: typography.fontSize['4xl'],
  };

  return (
    <h1
      style={{
        color: colorMap[variant],
        fontSize: sizeMap[size],
        fontFamily: typography.headingFont,
        fontWeight: typography.fontWeight.bold,
        margin: 0,
      }}
    >
      {text}
    </h1>
  );
};
```

## Animated Text Component

```tsx
import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from 'remotion';

interface AnimatedTextProps {
  text: string;
  color: string;
  delay?: number;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  color,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const words = text.split(' ');

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
      {words.map((word, index) => {
        const wordDelay = delay + index * 5;

        const opacity = interpolate(
          frame - wordDelay,
          [0, 15],
          [0, 1],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
        );

        const translateY = interpolate(
          frame - wordDelay,
          [0, 15],
          [20, 0],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
        );

        return (
          <span
            key={index}
            style={{
              color,
              opacity,
              transform: `translateY(${translateY}px)`,
              display: 'inline-block',
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};
```

## Progress Bar Component

```tsx
import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate } from 'remotion';

interface ProgressBarProps {
  progress: number; // 0-1
  color: string;
  backgroundColor?: string;
  height?: number;
  animated?: boolean;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  color,
  backgroundColor = '#E5E7EB',
  height = 8,
  animated = true,
}) => {
  const frame = useCurrentFrame();

  const animatedProgress = animated
    ? interpolate(frame, [0, 60], [0, progress * 100], {
        extrapolateRight: 'clamp',
      })
    : progress * 100;

  return (
    <div
      style={{
        width: '100%',
        height,
        backgroundColor,
        borderRadius: height / 2,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: `${animatedProgress}%`,
          height: '100%',
          backgroundColor: color,
          borderRadius: height / 2,
        }}
      />
    </div>
  );
};
```

## Lower Third Component

```tsx
import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Easing,
} from 'remotion';

interface LowerThirdProps {
  name: string;
  title?: string;
  color: string;
  accentColor: string;
}

export const LowerThird: React.FC<LowerThirdProps> = ({
  name,
  title,
  color,
  accentColor,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Slide in
  const slideIn = interpolate(frame, [0, 20], [-200, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateRight: 'clamp',
  });

  // Slide out
  const slideOut = interpolate(
    frame,
    [durationInFrames - 20, durationInFrames],
    [0, -200],
    { extrapolateLeft: 'clamp' }
  );

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 60,
        left: 60,
        transform: `translateX(${slideIn + slideOut}px)`,
      }}
    >
      <div
        style={{
          backgroundColor: 'rgba(0,0,0,0.85)',
          padding: '12px 24px',
          borderLeft: `4px solid ${accentColor}`,
        }}
      >
        <div style={{ color, fontSize: 24, fontWeight: 600 }}>
          {name}
        </div>
        {title && (
          <div style={{ color: `${color}99`, fontSize: 16, marginTop: 4 }}>
            {title}
          </div>
        )}
      </div>
    </div>
  );
};
```

## Call-to-Action Button

```tsx
import React from 'react';
import { useCurrentFrame, spring, useVideoConfig } from 'remotion';

interface CTAButtonProps {
  text: string;
  backgroundColor: string;
  textColor: string;
}

export const CTAButton: React.FC<CTAButtonProps> = ({
  text,
  backgroundColor,
  textColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame,
    fps,
    config: { damping: 10, stiffness: 150 },
  });

  // Subtle pulse effect
  const pulse = 1 + Math.sin(frame * 0.1) * 0.02;

  return (
    <div
      style={{
        backgroundColor,
        color: textColor,
        padding: '16px 40px',
        borderRadius: 8,
        fontSize: 24,
        fontWeight: 600,
        transform: `scale(${scale * pulse})`,
        boxShadow: `0 4px 20px ${backgroundColor}40`,
      }}
    >
      {text}
    </div>
  );
};
```

## Best Practices

1. **Props over hardcoded values**: Make components configurable
2. **Use hooks**: Leverage `useCurrentFrame`, `useVideoConfig`
3. **Brand integration**: Use brand hooks for colors/fonts
4. **Timing awareness**: Use `durationInFrames` for end-state animations
5. **Extrapolation**: Always clamp animations to prevent overshoot
6. **Composition**: Build small, focused components
7. **TypeScript**: Define proper interfaces for props
