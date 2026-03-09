# Transitions

Rules for building transitions between scenes and sequences.

## Basic Sequence Structure

```tsx
import { Sequence } from 'remotion';

export const MyVideo: React.FC = () => {
  return (
    <>
      {/* Scene 1: frames 0-90 */}
      <Sequence from={0} durationInFrames={90}>
        <Scene1 />
      </Sequence>

      {/* Scene 2: frames 90-180 */}
      <Sequence from={90} durationInFrames={90}>
        <Scene2 />
      </Sequence>

      {/* Scene 3: frames 180-270 */}
      <Sequence from={180} durationInFrames={90}>
        <Scene3 />
      </Sequence>
    </>
  );
};
```

## Fade Transition

```tsx
import { useCurrentFrame, interpolate, Sequence, AbsoluteFill } from 'remotion';

interface FadeTransitionProps {
  children: React.ReactNode;
  durationInFrames: number;
  fadeInDuration?: number;
  fadeOutDuration?: number;
}

export const FadeTransition: React.FC<FadeTransitionProps> = ({
  children,
  durationInFrames,
  fadeInDuration = 15,
  fadeOutDuration = 15,
}) => {
  const frame = useCurrentFrame();

  const opacity = interpolate(
    frame,
    [0, fadeInDuration, durationInFrames - fadeOutDuration, durationInFrames],
    [0, 1, 1, 0],
    { extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill style={{ opacity }}>
      {children}
    </AbsoluteFill>
  );
};

// Usage
<Sequence from={0} durationInFrames={90}>
  <FadeTransition durationInFrames={90}>
    <MyScene />
  </FadeTransition>
</Sequence>
```

## Slide Transition

```tsx
import { useCurrentFrame, useVideoConfig, interpolate, Easing } from 'remotion';

type Direction = 'left' | 'right' | 'up' | 'down';

interface SlideTransitionProps {
  children: React.ReactNode;
  direction?: Direction;
  durationInFrames: number;
}

export const SlideTransition: React.FC<SlideTransitionProps> = ({
  children,
  direction = 'left',
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const slideInDuration = 20;
  const slideOutStart = durationInFrames - 20;

  // Calculate offset based on direction
  const getOffset = (progress: number) => {
    const distance = direction === 'left' || direction === 'right' ? width : height;
    const sign = direction === 'right' || direction === 'down' ? 1 : -1;
    return distance * progress * sign;
  };

  // Slide in
  const slideInProgress = interpolate(
    frame,
    [0, slideInDuration],
    [1, 0],
    { easing: Easing.out(Easing.cubic), extrapolateRight: 'clamp' }
  );

  // Slide out
  const slideOutProgress = interpolate(
    frame,
    [slideOutStart, durationInFrames],
    [0, 1],
    { easing: Easing.in(Easing.cubic), extrapolateLeft: 'clamp' }
  );

  const offset = getOffset(slideInProgress + slideOutProgress);
  const axis = direction === 'left' || direction === 'right' ? 'X' : 'Y';

  return (
    <div style={{ transform: `translate${axis}(${offset}px)` }}>
      {children}
    </div>
  );
};
```

## Crossfade Between Scenes

```tsx
import { useCurrentFrame, interpolate, Sequence, AbsoluteFill } from 'remotion';

interface CrossfadeProps {
  scene1: React.ReactNode;
  scene2: React.ReactNode;
  transitionStart: number;
  transitionDuration?: number;
}

export const Crossfade: React.FC<CrossfadeProps> = ({
  scene1,
  scene2,
  transitionStart,
  transitionDuration = 30,
}) => {
  const frame = useCurrentFrame();

  const scene2Opacity = interpolate(
    frame,
    [transitionStart, transitionStart + transitionDuration],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <>
      <AbsoluteFill style={{ opacity: 1 - scene2Opacity }}>
        {scene1}
      </AbsoluteFill>
      <AbsoluteFill style={{ opacity: scene2Opacity }}>
        {scene2}
      </AbsoluteFill>
    </>
  );
};
```

## Zoom Transition

```tsx
import { useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';

interface ZoomTransitionProps {
  children: React.ReactNode;
  durationInFrames: number;
  zoomIn?: boolean;
}

export const ZoomTransition: React.FC<ZoomTransitionProps> = ({
  children,
  durationInFrames,
  zoomIn = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Zoom in
  const scaleIn = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 200 },
    durationInFrames: 25,
  });

  // Zoom out
  const scaleOut = spring({
    frame: frame - (durationInFrames - 25),
    fps,
    config: { damping: 15, stiffness: 200 },
    durationInFrames: 25,
  });

  const scale = zoomIn
    ? interpolate(scaleIn, [0, 1], [0.5, 1]) * interpolate(scaleOut, [0, 1], [1, 1.5])
    : interpolate(scaleIn, [0, 1], [1.5, 1]) * interpolate(scaleOut, [0, 1], [1, 0.5]);

  const opacity = interpolate(
    frame,
    [0, 15, durationInFrames - 15, durationInFrames],
    [0, 1, 1, 0],
    { extrapolateRight: 'clamp' }
  );

  return (
    <div
      style={{
        transform: `scale(${scale})`,
        opacity,
      }}
    >
      {children}
    </div>
  );
};
```

## Wipe Transition

```tsx
import { useCurrentFrame, interpolate, AbsoluteFill, Easing } from 'remotion';

type WipeDirection = 'left' | 'right' | 'up' | 'down';

interface WipeTransitionProps {
  scene1: React.ReactNode;
  scene2: React.ReactNode;
  transitionStart: number;
  transitionDuration?: number;
  direction?: WipeDirection;
}

export const WipeTransition: React.FC<WipeTransitionProps> = ({
  scene1,
  scene2,
  transitionStart,
  transitionDuration = 30,
  direction = 'left',
}) => {
  const frame = useCurrentFrame();

  const progress = interpolate(
    frame,
    [transitionStart, transitionStart + transitionDuration],
    [0, 100],
    { easing: Easing.inOut(Easing.cubic), extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const getClipPath = () => {
    switch (direction) {
      case 'left':
        return `inset(0 ${100 - progress}% 0 0)`;
      case 'right':
        return `inset(0 0 0 ${100 - progress}%)`;
      case 'up':
        return `inset(0 0 ${100 - progress}% 0)`;
      case 'down':
        return `inset(${100 - progress}% 0 0 0)`;
    }
  };

  return (
    <>
      <AbsoluteFill>{scene1}</AbsoluteFill>
      <AbsoluteFill style={{ clipPath: getClipPath() }}>
        {scene2}
      </AbsoluteFill>
    </>
  );
};
```

## Transition Library

```tsx
// lib/transitions.ts

export type TransitionType = 'fade' | 'slide' | 'zoom' | 'wipe' | 'none';

export const TRANSITION_DURATIONS = {
  fast: 10,    // ~0.33s at 30fps
  normal: 20,  // ~0.67s at 30fps
  slow: 30,    // 1s at 30fps
};

export const applyTransition = (
  type: TransitionType,
  frame: number,
  duration: number,
  transitionFrames: number
) => {
  switch (type) {
    case 'fade':
      return interpolate(
        frame,
        [0, transitionFrames, duration - transitionFrames, duration],
        [0, 1, 1, 0],
        { extrapolateRight: 'clamp' }
      );
    // ... other transitions
  }
};
```

## Best Practices

1. **Keep transitions short**: 15-30 frames (0.5-1 second) is usually enough
2. **Match the mood**: Fast cuts for energy, slow fades for emotion
3. **Be consistent**: Use the same transition style throughout a video
4. **Use easing**: Apply easing functions for smoother motion
5. **Layer with audio**: Sync transitions with audio cues
6. **Don't overuse**: Simple cuts are often more effective than fancy transitions
