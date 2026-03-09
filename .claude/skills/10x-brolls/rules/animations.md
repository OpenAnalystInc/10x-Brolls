# Animations

Rules for creating smooth animations with interpolation and spring physics.

## Basic Interpolation

```tsx
import { useCurrentFrame, useVideoConfig, interpolate } from 'remotion';

export const FadeIn: React.FC = () => {
  const frame = useCurrentFrame();

  const opacity = interpolate(
    frame,
    [0, 30], // input range (frames 0-30)
    [0, 1],  // output range (opacity 0-1)
  );

  return (
    <div style={{ opacity }}>
      Fading in...
    </div>
  );
};
```

## Easing Functions

```tsx
import { Easing, interpolate } from 'remotion';

// Ease out (decelerate)
const easeOut = interpolate(frame, [0, 30], [0, 1], {
  easing: Easing.out(Easing.cubic),
});

// Ease in (accelerate)
const easeIn = interpolate(frame, [0, 30], [0, 1], {
  easing: Easing.in(Easing.cubic),
});

// Ease in-out (smooth)
const easeInOut = interpolate(frame, [0, 30], [0, 1], {
  easing: Easing.inOut(Easing.cubic),
});

// Bezier curve
const bezier = interpolate(frame, [0, 30], [0, 1], {
  easing: Easing.bezier(0.25, 0.1, 0.25, 1),
});
```

## Spring Animations

```tsx
import { useCurrentFrame, spring, useVideoConfig } from 'remotion';

export const SpringAnimation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame,
    fps,
    config: {
      damping: 10,
      mass: 1,
      stiffness: 100,
    },
  });

  return (
    <div style={{ transform: `scale(${scale})` }}>
      Bouncy!
    </div>
  );
};
```

## Delayed Animations

```tsx
const scale = spring({
  frame: frame - 15, // Start 15 frames late
  fps,
  config: {
    damping: 10,
    mass: 1,
    stiffness: 100,
  },
  durationInFrames: 30,
});
```

## Combining Animations

```tsx
export const ComplexAnimation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Opacity fades in
  const opacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: 'clamp',
  });

  // Scale springs in
  const scale = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 200 },
  });

  // Y position slides up
  const translateY = interpolate(frame, [0, 30], [50, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        opacity,
        transform: `scale(${scale}) translateY(${translateY}px)`,
      }}
    >
      Complex animation!
    </div>
  );
};
```

## Staggered Animations

```tsx
const items = ['Item 1', 'Item 2', 'Item 3', 'Item 4'];

export const StaggeredList: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div>
      {items.map((item, index) => {
        const delay = index * 5; // 5 frames between each

        const opacity = interpolate(
          frame - delay,
          [0, 15],
          [0, 1],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
        );

        const translateX = interpolate(
          frame - delay,
          [0, 15],
          [-30, 0],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
        );

        return (
          <div
            key={index}
            style={{
              opacity,
              transform: `translateX(${translateX}px)`,
            }}
          >
            {item}
          </div>
        );
      })}
    </div>
  );
};
```

## Brand Animation Settings

```tsx
import { useActiveBrand } from '@/hooks/use-brand';

export const BrandedAnimation: React.FC = () => {
  const brand = useActiveBrand();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const springConfig = brand?.animationSettings.springConfig || {
    damping: 10,
    mass: 1,
    stiffness: 100,
  };

  const scale = spring({
    frame,
    fps,
    config: springConfig,
  });

  return (
    <div style={{ transform: `scale(${scale})` }}>
      Branded animation
    </div>
  );
};
```

## Best Practices

1. **Use spring for natural motion**: Spring physics feel more natural
2. **Clamp extrapolation**: Use `extrapolateRight: 'clamp'` to prevent overshoot
3. **Stagger for lists**: Add delays between list items
4. **Match brand settings**: Use brand's animation configuration
5. **Keep animations short**: 15-30 frames (0.5-1 second at 30fps) is usually enough
