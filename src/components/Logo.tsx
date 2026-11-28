import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {LOGO_VIEWBOX, markA, markBottom, markTop, wordAgents, wordExpert} from '../brand';
import {clamp, ease} from './cinema';

const BLUE = '#319BFC';
const WHITE = '#F8F8F8';

// The real EA logo, assembled piece by piece.
// lockAt = frame where the three mark pieces snap together.
export const AnimatedLogo: React.FC<{width: number; lockAt?: number}> = ({width, lockAt = 20}) => {
  const frame = useCurrentFrame();
  const piece = (delay: number) => interpolate(frame, [delay, lockAt], [0, 1], {...clamp, easing: ease});

  const pTop = piece(0);
  const pBottom = piece(3);
  const pA = piece(6);

  // wordmark wipes
  const wipeE = interpolate(frame, [lockAt + 8, lockAt + 26], [0, 1], {...clamp, easing: ease});
  const wipeA = interpolate(frame, [lockAt + 14, lockAt + 32], [0, 1], {...clamp, easing: ease});

  // light sweep across the whole lockup
  const sweep = interpolate(frame, [lockAt + 30, lockAt + 62], [-300, 1300], clamp);

  // glow pulse at lock
  const glow = interpolate(frame, [lockAt, lockAt + 4, lockAt + 40], [0, 1, 0.35], clamp);

  const [vx, vy, vw, vh] = LOGO_VIEWBOX.split(' ').map(Number);
  const height = (width * vh) / vw;

  return (
    <svg
      width={width}
      height={height}
      viewBox={LOGO_VIEWBOX}
      style={{overflow: 'visible', filter: `drop-shadow(0 0 ${30 * glow}px rgba(49,155,252,${0.9 * glow}))`}}
    >
      <defs>
        <clipPath id="wipeE">
          <rect x={470} y={vy} width={470 * wipeE} height={vh} />
        </clipPath>
        <clipPath id="wipeA">
          <rect x={460} y={vy} width={480 * wipeA} height={vh + 20} />
        </clipPath>
        <clipPath id="allLogo">
          <path d={markTop} />
          <path d={markBottom} />
          <path d={markA} />
          <path d={wordExpert} />
          <path d={wordAgents} />
        </clipPath>
        <linearGradient id="sweepGrad" x1="0" x2="1">
          <stop offset="0" stopColor="white" stopOpacity="0" />
          <stop offset="0.5" stopColor="white" stopOpacity="0.85" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* E top bar flies in from the left */}
      <g
        transform={`translate(${(1 - pTop) * -420} 0)`}
        opacity={pTop}
        style={{filter: `blur(${(1 - pTop) * 10}px)`}}
      >
        <path d={markTop} fill={WHITE} />
      </g>
      {/* E bottom flies in from the left-bottom */}
      <g
        transform={`translate(${(1 - pBottom) * -520} ${(1 - pBottom) * 90})`}
        opacity={pBottom}
        style={{filter: `blur(${(1 - pBottom) * 10}px)`}}
      >
        <path d={markBottom} fill={WHITE} />
      </g>
      {/* A rises from below-right */}
      <g
        transform={`translate(${(1 - pA) * 260} ${(1 - pA) * 260})`}
        opacity={pA}
        style={{filter: `blur(${(1 - pA) * 10}px)`}}
      >
        <path d={markA} fill={BLUE} />
      </g>

      <g clipPath="url(#wipeE)">
        <path d={wordExpert} fill={WHITE} />
      </g>
      <g clipPath="url(#wipeA)">
        <path d={wordAgents} fill={BLUE} />
      </g>

      {/* specular sweep, clipped to the logo shapes */}
      <g clipPath="url(#allLogo)" style={{mixBlendMode: 'screen'}}>
        <rect x={vx + sweep} y={vy - 50} width={160} height={vh + 100} fill="url(#sweepGrad)" transform={`skewX(-20)`} />
      </g>
    </svg>
  );
};
