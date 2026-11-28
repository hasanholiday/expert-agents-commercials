import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig} from 'remotion';
import {durations} from './config';
import {SceneFade} from './components/ui';
import {CtaScene, HookScene, ProblemScene, SolutionScene, UnisonScene} from './scenes/Scenes';

// Optional music: put a file at public/music.mp3 and set this to true
const USE_MUSIC = false;

const scenes = [
  {key: 'hook', seconds: durations.hook, Component: HookScene},
  {key: 'problem', seconds: durations.problem, Component: ProblemScene},
  {key: 'solution', seconds: durations.solution, Component: SolutionScene},
  {key: 'unison', seconds: durations.unison, Component: UnisonScene},
  {key: 'cta', seconds: durations.cta, Component: CtaScene},
];

export const totalSeconds = scenes.reduce((sum, s) => sum + s.seconds, 0);

export const Commercial: React.FC = () => {
  const {fps} = useVideoConfig();
  let start = 0;
  return (
    <AbsoluteFill style={{backgroundColor: '#05070F'}}>
      {USE_MUSIC ? <Audio src={staticFile('music.mp3')} volume={0.6} /> : null}
      {scenes.map(({key, seconds, Component}) => {
        const length = Math.round(seconds * fps);
        const from = start;
        start += length;
        return (
          <Sequence key={key} from={from} durationInFrames={length} name={key}>
            <SceneFade durationInFrames={length}>
              <Component />
            </SceneFade>
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
