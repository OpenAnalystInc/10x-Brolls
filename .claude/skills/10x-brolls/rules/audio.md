# Audio

Rules for working with audio tracks, background music, and sound effects.

## Basic Audio

```tsx
import { Audio, staticFile } from 'remotion';

export const MyComposition: React.FC = () => {
  return (
    <>
      {/* Your visual content */}
      <div>...</div>

      {/* Background music */}
      <Audio
        src={staticFile('audio/music/background.mp3')}
        volume={0.5}
      />
    </>
  );
};
```

## Volume Control

```tsx
import { Audio, useCurrentFrame, interpolate } from 'remotion';

// Fade in audio
const frame = useCurrentFrame();
const volume = interpolate(frame, [0, 30], [0, 1], {
  extrapolateRight: 'clamp',
});

<Audio src={staticFile('audio/track.mp3')} volume={volume} />
```

## Audio with Timing

```tsx
import { Audio, Sequence } from 'remotion';

export const TimedAudio: React.FC = () => {
  return (
    <>
      {/* Intro music: frames 0-90 */}
      <Sequence from={0} durationInFrames={90}>
        <Audio src={staticFile('audio/intro.mp3')} />
      </Sequence>

      {/* Main content music: frames 90-300 */}
      <Sequence from={90} durationInFrames={210}>
        <Audio src={staticFile('audio/main.mp3')} />
      </Sequence>

      {/* Outro music: frames 300-390 */}
      <Sequence from={300}>
        <Audio src={staticFile('audio/outro.mp3')} />
      </Sequence>
    </>
  );
};
```

## Trimming Audio

```tsx
// Start audio from 2 seconds in (at 30fps)
<Audio
  src={staticFile('audio/track.mp3')}
  startFrom={60}  // Skip first 60 frames (2 seconds)
/>

// End audio early
<Audio
  src={staticFile('audio/track.mp3')}
  endAt={150}  // Stop at frame 150 (5 seconds)
/>
```

## Multiple Audio Tracks

```tsx
export const MultiTrackAudio: React.FC = () => {
  return (
    <>
      {/* Background music - lower volume */}
      <Audio
        src={staticFile('audio/music/bg.mp3')}
        volume={0.3}
      />

      {/* Voiceover - full volume */}
      <Audio
        src={staticFile('audio/voiceover.mp3')}
        volume={1}
      />

      {/* Sound effects */}
      <Sequence from={45} durationInFrames={30}>
        <Audio
          src={staticFile('audio/sfx/whoosh.wav')}
          volume={0.8}
        />
      </Sequence>
    </>
  );
};
```

## Dynamic Volume (Ducking)

```tsx
import { Audio, useCurrentFrame, interpolate, Sequence } from 'remotion';

export const AudioDucking: React.FC = () => {
  const frame = useCurrentFrame();

  // Duck background music when voiceover plays (frames 60-180)
  const voiceoverStart = 60;
  const voiceoverEnd = 180;

  const bgVolume = interpolate(
    frame,
    [
      0,                    // Start
      voiceoverStart - 15,  // Before voiceover
      voiceoverStart,       // Voiceover starts
      voiceoverEnd,         // Voiceover ends
      voiceoverEnd + 15,    // After voiceover
    ],
    [0.5, 0.5, 0.15, 0.15, 0.5],  // Volume levels
    { extrapolateRight: 'clamp' }
  );

  return (
    <>
      <Audio
        src={staticFile('audio/music/background.mp3')}
        volume={bgVolume}
      />

      <Sequence from={voiceoverStart} durationInFrames={voiceoverEnd - voiceoverStart}>
        <Audio
          src={staticFile('audio/voiceover.mp3')}
          volume={1}
        />
      </Sequence>
    </>
  );
};
```

## Brand Audio Assets

```tsx
import { Audio, staticFile, Sequence } from 'remotion';
import { getActiveProjectBrand } from '@/lib/brand-manager';

export const BrandedAudio: React.FC = () => {
  const brand = getActiveProjectBrand();

  return (
    <>
      {/* Brand intro music */}
      {brand?.assets.audio.intro && (
        <Sequence durationInFrames={90}>
          <Audio src={staticFile(brand.assets.audio.intro)} />
        </Sequence>
      )}

      {/* Background music from brand */}
      {brand?.assets.audio.background[0] && (
        <Audio
          src={staticFile(brand.assets.audio.background[0])}
          volume={0.3}
        />
      )}

      {/* Brand outro music */}
      {brand?.assets.audio.outro && (
        <Sequence from={300}>
          <Audio src={staticFile(brand.assets.audio.outro)} />
        </Sequence>
      )}
    </>
  );
};
```

## Sound Effects Library

```tsx
import { Audio, Sequence, staticFile } from 'remotion';

type SFXType = 'click' | 'whoosh' | 'pop' | 'success' | 'error';

const SFX_MAP: Record<SFXType, string> = {
  click: 'audio/sfx/click.wav',
  whoosh: 'audio/sfx/whoosh.wav',
  pop: 'audio/sfx/pop.wav',
  success: 'audio/sfx/success.wav',
  error: 'audio/sfx/error.wav',
};

interface SoundEffectProps {
  type: SFXType;
  frame: number;
  volume?: number;
}

export const SoundEffect: React.FC<SoundEffectProps> = ({
  type,
  frame,
  volume = 0.8,
}) => {
  return (
    <Sequence from={frame} durationInFrames={30}>
      <Audio
        src={staticFile(SFX_MAP[type])}
        volume={volume}
      />
    </Sequence>
  );
};

// Usage
<>
  <SoundEffect type="whoosh" frame={30} />
  <SoundEffect type="pop" frame={60} />
  <SoundEffect type="success" frame={90} />
</>
```

## Best Practices

1. **Use Sequences for timing**: Wrap audio in `<Sequence>` for precise control
2. **Normalize volumes**: Keep background at 0.3-0.5, voiceover at 0.8-1.0
3. **Crossfade transitions**: Use interpolate for smooth volume changes
4. **Duck background music**: Lower background when voiceover plays
5. **Organize SFX**: Create a library of reusable sound effects
6. **Format recommendations**:
   - Music: MP3 (smaller) or WAV (higher quality)
   - SFX: WAV (precise timing)
7. **Preload important audio**: Ensure audio is loaded before critical frames
