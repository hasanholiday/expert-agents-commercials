import React from 'react';
import {Composition} from 'remotion';
import {Commercial, totalSeconds} from './Commercial';
import {MetaAd, metaTotalSeconds} from './meta/MetaAd';
import {video} from './config';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Long cinematic version (organic posts, website) */}
      <Composition
        id="ExpertAgentsAd"
        component={Commercial}
        durationInFrames={Math.round(totalSeconds * video.fps)}
        fps={video.fps}
        width={video.width}
        height={video.height}
      />
      {/* 15-second paid ad for Facebook + Instagram */}
      <Composition
        id="MetaAd15"
        component={MetaAd}
        durationInFrames={Math.round(metaTotalSeconds * video.fps)}
        fps={video.fps}
        width={video.width}
        height={video.height}
      />
    </>
  );
};
