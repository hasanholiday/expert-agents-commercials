import React from 'react';
import {Composition} from 'remotion';
import {Commercial, totalSeconds} from './Commercial';
import {video} from './config';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="ExpertAgentsAd"
      component={Commercial}
      durationInFrames={Math.round(totalSeconds * video.fps)}
      fps={video.fps}
      width={video.width}
      height={video.height}
    />
  );
};
