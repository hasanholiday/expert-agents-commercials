import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {colors} from '../config';

export const FONT =
  '"Inter", "Segoe UI", "Helvetica Neue", Helvetica, Arial, sans-serif';

// Dark futuristic background with a soft glow and grid
export const Background: React.FC<{tint?: string}> = ({tint}) => {
  const frame = useCurrentFrame();
  const drift = (frame * 0.6) % 120;
  const glow = tint ?? colors.backgroundGlow;
  return (
    <AbsoluteFill style={{backgroundColor: colors.background}}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 38%, ${glow} 0%, transparent 62%)`,
        }}
      />
      <AbsoluteFill
        style={{
          opacity: 0.12,
          backgroundImage: `linear-gradient(${colors.primary} 1px, transparent 1px), linear-gradient(90deg, ${colors.primary} 1px, transparent 1px)`,
          backgroundSize: '120px 120px',
          backgroundPosition: `0px ${drift}px`,
        }}
      />
    </AbsoluteFill>
  );
};

// Fades a whole scene in at the start and out at the end
export const SceneFade: React.FC<{
  durationInFrames: number;
  children: React.ReactNode;
}> = ({durationInFrames, children}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(
    frame,
    [0, 8, durationInFrames - 8, durationInFrames],
    [0, 1, 1, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );
  return <AbsoluteFill style={{opacity}}>{children}</AbsoluteFill>;
};

// Text that pops up with a spring after `delay` frames
export const PopText: React.FC<{
  delay?: number;
  size: number;
  color?: string;
  weight?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({delay = 0, size, color = colors.text, weight = 800, children, style}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: frame - delay, fps, config: {damping: 14}});
  return (
    <div
      style={{
        fontFamily: FONT,
        fontSize: size,
        fontWeight: weight,
        color,
        lineHeight: 1.12,
        textAlign: 'center',
        opacity: s,
        transform: `translateY(${(1 - s) * 60}px) scale(${0.9 + s * 0.1})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

// Original glowing robot head (drawn in SVG)
export const Robot: React.FC<{size: number}> = ({size}) => {
  const frame = useCurrentFrame();
  const float = Math.sin(frame / 12) * 10;
  const blink = frame % 75 < 4 ? 0.15 : 1;
  const pulse = 0.6 + Math.sin(frame / 8) * 0.4;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      style={{transform: `translateY(${float}px)`, overflow: 'visible'}}
    >
      <defs>
        <radialGradient id="halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={colors.primary} stopOpacity={0.55} />
          <stop offset="100%" stopColor={colors.primary} stopOpacity={0} />
        </radialGradient>
        <linearGradient id="shell" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1A3A66" />
          <stop offset="100%" stopColor="#0A1630" />
        </linearGradient>
      </defs>
      <circle cx="100" cy="100" r="100" fill="url(#halo)" opacity={pulse} />
      <line x1="100" y1="28" x2="100" y2="48" stroke={colors.accent} strokeWidth="4" />
      <circle cx="100" cy="24" r="7" fill={colors.accent} opacity={pulse} />
      <rect x="40" y="48" width="120" height="100" rx="30" fill="url(#shell)" stroke={colors.primary} strokeWidth="4" />
      <rect x="56" y="70" width="88" height="44" rx="18" fill="#030812" />
      <rect x="70" y={84 + (1 - blink) * 8} width="18" height={16 * blink} rx="6" fill={colors.accent} />
      <rect x="112" y={84 + (1 - blink) * 8} width="18" height={16 * blink} rx="6" fill={colors.accent} />
      <rect x="82" y="126" width="36" height="6" rx="3" fill={colors.primary} opacity={pulse} />
      <rect x="28" y="84" width="12" height="30" rx="6" fill={colors.primary} />
      <rect x="160" y="84" width="12" height="30" rx="6" fill={colors.primary} />
    </svg>
  );
};
