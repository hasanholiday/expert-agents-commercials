import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useVideoConfig} from 'remotion';
import './fonts';
import {colors, durations, sound} from './config';
import {FilmGrain, Vignette} from './components/cinema';
import {ColdOpen, Hero, LogoEnd, Problem, Roles, Turn, Unison} from './scenes/Scenes';

const scenes = [
  {key: 'coldOpen', Component: ColdOpen},
  {key: 'problem', Component: Problem},
  {key: 'turn', Component: Turn},
  {key: 'hero', Component: Hero},
  {key: 'roles', Component: Roles},
  {key: 'unison', Component: Unison},
  {key: 'logo', Component: LogoEnd},
] as const;

export const totalSeconds = scenes.reduce((s, sc) => s + durations[sc.key], 0);

// Sound effect cues: [scene, seconds into that scene, file, volume]
const cues: [keyof typeof durations, number, string, number][] = [
  ['coldOpen', 0.8, 'chime', 0.8],
  ['problem', 0.0, 'tick', 0.7],
  ['problem', 0.3, 'tick', 0.7],
  ['problem', 0.6, 'tick', 0.7],
  ['problem', 0.9, 'tick', 0.7],
  ['problem', 1.25, 'glitch', 0.9],
  ['problem', 1.25, 'boom', 0.45],
  ['problem', 2.8, 'riser', 0.8],
  ['hero', 0.0, 'boom', 1],
  ['hero', 0.0, 'whoosh', 0.7],
  ['hero', 1.95, 'blip', 0.6],
  ['hero', 2.95, 'blip', 0.6],
  ['hero', 3.75, 'chime', 0.5],
  ['roles', 0.0, 'whoosh', 0.8],
  ['roles', 1.5, 'whoosh', 0.8],
  ['roles', 3.0, 'whoosh', 0.8],
  ['unison', 0.0, 'boom', 0.7],
  ['unison', 0.0, 'whoosh', 0.6],
  ['unison', 1.7, 'riser', 0.9],
  ['logo', 0.73, 'boom', 1],
  ['logo', 2.5, 'blip', 0.5],
];

export const Commercial: React.FC = () => {
  const {fps, durationInFrames} = useVideoConfig();
  const starts: Record<string, number> = {};
  let cursor = 0;
  for (const sc of scenes) {
    starts[sc.key] = cursor;
    cursor += Math.round(durations[sc.key] * fps);
  }

  return (
    <AbsoluteFill style={{backgroundColor: colors.background}}>
      {scenes.map(({key, Component}) => (
        <Sequence key={key} name={key} from={starts[key]} durationInFrames={Math.round(durations[key] * fps)}>
          <Component />
        </Sequence>
      ))}

      {/* film finishing on top of everything */}
      <Vignette />
      <FilmGrain />

      {sound.enabled ? (
        <>
          <Audio
            src={staticFile('sfx/drone.mp3')}
            volume={(f) =>
              sound.musicVolume *
              interpolate(f, [0, 20, durationInFrames - 45, durationInFrames], [0, 1, 1, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              })
            }
          />
          {cues.map(([scene, sec, file, vol], i) => (
            <Sequence key={i} from={starts[scene] + Math.round(sec * fps)} layout="none">
              <Audio src={staticFile(`sfx/${file}.mp3`)} volume={vol * sound.sfxVolume} />
            </Sequence>
          ))}
        </>
      ) : null}
    </AbsoluteFill>
  );
};
