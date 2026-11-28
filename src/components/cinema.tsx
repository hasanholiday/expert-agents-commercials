import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  random,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {colors} from '../config';
import {DISPLAY, MONO} from '../fonts';

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const ease = Easing.bezier(0.16, 1, 0.3, 1); // expo-out, "premium" feel

// ---------- Film finishing: grain + vignette ----------
export const FilmGrain: React.FC<{opacity?: number}> = ({opacity = 0.09}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'overlay', opacity}}>
      <svg width="100%" height="100%">
        <filter id={`grain-${frame % 8}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={frame % 8} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#grain-${frame % 8})`} />
      </svg>
    </AbsoluteFill>
  );
};

export const Vignette: React.FC<{strength?: number}> = ({strength = 0.75}) => (
  <AbsoluteFill
    style={{
      pointerEvents: 'none',
      background: `radial-gradient(ellipse 75% 60% at 50% 48%, transparent 45%, rgba(0,0,0,${strength}) 100%)`,
    }}
  />
);

// ---------- Floating dust / bokeh particles ----------
export const Particles: React.FC<{
  count?: number;
  color?: string;
  seed?: string;
  maxSize?: number;
  blur?: number;
  speed?: number;
  opacity?: number;
}> = ({count = 40, color = colors.cyan, seed = 'p', maxSize = 8, blur = 0, speed = 1, opacity = 0.7}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {new Array(count).fill(0).map((_, i) => {
        const x = random(`${seed}x${i}`) * width;
        const y0 = random(`${seed}y${i}`) * height;
        const s = 1 + random(`${seed}s${i}`) * maxSize;
        const v = (0.3 + random(`${seed}v${i}`)) * speed;
        const y = ((y0 - frame * v * 1.4) % (height + 100) + height + 100) % (height + 100) - 50;
        const drift = Math.sin(frame / 40 + i) * 18;
        const tw = 0.4 + 0.6 * Math.abs(Math.sin(frame / (20 + i) + i));
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x + drift,
              top: y,
              width: s,
              height: s,
              borderRadius: '50%',
              background: color,
              opacity: opacity * tw * (0.3 + random(`${seed}o${i}`) * 0.7),
              filter: blur ? `blur(${blur}px)` : undefined,
              boxShadow: `0 0 ${s * 3}px ${color}`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// Large soft out-of-focus city lights
export const Bokeh: React.FC<{seed?: string; tint?: string[]}> = ({
  seed = 'b',
  tint = [colors.logoBlue, colors.cyan, colors.violet, '#FFB020'],
}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {new Array(22).fill(0).map((_, i) => {
        const size = 80 + random(`${seed}s${i}`) * 260;
        const x = random(`${seed}x${i}`) * width - size / 2 + Math.sin(frame / 90 + i) * 30;
        const y = random(`${seed}y${i}`) * height - size / 2 + Math.cos(frame / 110 + i) * 20;
        const c = tint[i % tint.length];
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: size,
              height: size,
              borderRadius: '50%',
              background: `radial-gradient(circle, ${c}AA 0%, ${c}33 45%, transparent 70%)`,
              opacity: 0.18 + random(`${seed}o${i}`) * 0.3,
              filter: 'blur(6px)',
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- Graded photo with slow camera move ----------
export const CinematicImage: React.FC<{
  src: string;
  durationInFrames: number;
  fromScale?: number;
  toScale?: number;
  panX?: number; // px over the shot
  panY?: number;
  focusX?: number; // 0..100 object-position
  focusY?: number;
  grade?: 'teal' | 'cold' | 'warm';
}> = ({src, durationInFrames, fromScale = 1.18, toScale = 1.04, panX = 0, panY = 0, focusX = 50, focusY = 50, grade = 'teal'}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, durationInFrames], [0, 1], {...clamp, easing: Easing.bezier(0.33, 0, 0.2, 1)});
  const scale = interpolate(p, [0, 1], [fromScale, toScale]);
  const grades = {
    teal: `linear-gradient(180deg, rgba(7,9,13,0.15) 0%, rgba(49,155,252,0.18) 55%, rgba(7,9,13,0.85) 100%)`,
    cold: `linear-gradient(180deg, rgba(7,9,13,0.35) 0%, rgba(59,232,255,0.12) 50%, rgba(7,9,13,0.9) 100%)`,
    warm: `linear-gradient(180deg, rgba(7,9,13,0.2) 0%, rgba(255,140,60,0.10) 45%, rgba(7,9,13,0.9) 100%)`,
  };
  return (
    <AbsoluteFill style={{overflow: 'hidden', backgroundColor: colors.background}}>
      <Img
        src={staticFile(src)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: `${focusX}% ${focusY}%`,
          transform: `scale(${scale}) translate(${panX * p}px, ${panY * p}px)`,
          filter: 'contrast(1.12) saturate(0.88) brightness(0.86)',
        }}
      />
      <AbsoluteFill style={{background: grades[grade], mixBlendMode: 'normal'}} />
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 60% 40% at 30% 30%, rgba(59,232,255,0.16), transparent 70%)`,
          mixBlendMode: 'screen',
        }}
      />
    </AbsoluteFill>
  );
};

// ---------- Anamorphic light streak ----------
export const LightStreak: React.FC<{start: number; duration?: number; y?: number; color?: string}> = ({
  start,
  duration = 22,
  y = 50,
  color = colors.cyan,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [start, start + duration], [0, 1], clamp);
  if (p <= 0 || p >= 1) return null;
  const x = interpolate(p, [0, 1], [-60, 160]);
  const o = Math.sin(p * Math.PI);
  return (
    <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'screen'}}>
      <div
        style={{
          position: 'absolute',
          top: `${y}%`,
          left: `${x - 60}%`,
          width: '120%',
          height: 6,
          opacity: o,
          background: `linear-gradient(90deg, transparent, ${color}, white, ${color}, transparent)`,
          boxShadow: `0 0 40px 12px ${color}88`,
          filter: 'blur(1px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: `calc(${y}% - 120px)`,
          left: `${x - 15}%`,
          width: 240,
          height: 240,
          borderRadius: '50%',
          opacity: o * 0.9,
          background: `radial-gradient(circle, white 0%, ${color}AA 20%, transparent 65%)`,
        }}
      />
    </AbsoluteFill>
  );
};

// White/cyan flash used on cuts
export const Flash: React.FC<{at: number; length?: number; color?: string}> = ({at, length = 10, color = '#DFFBFF'}) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [at, at + 2, at + length], [0, 0.9, 0], clamp);
  if (o <= 0) return null;
  return <AbsoluteFill style={{backgroundColor: color, opacity: o, mixBlendMode: 'screen'}} />;
};

// ---------- Typography ----------
// Word-by-word reveal: blur → sharp, rising, staggered
export const RevealWords: React.FC<{
  text: string;
  start?: number;
  stagger?: number;
  size: number;
  color?: string;
  weight?: number;
  font?: string;
  align?: 'center' | 'left';
  highlight?: string[];
  highlightColor?: string;
  letterSpacing?: string;
}> = ({
  text,
  start = 0,
  stagger = 4,
  size,
  color = colors.white,
  weight = 700,
  font = DISPLAY,
  align = 'center',
  highlight = [],
  highlightColor = colors.cyan,
  letterSpacing = '-0.03em',
}) => {
  const frame = useCurrentFrame();
  const words = text.split(' ');
  return (
    <div
      style={{
        fontFamily: font,
        fontSize: size,
        fontWeight: weight,
        lineHeight: 1.05,
        letterSpacing,
        textAlign: align,
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: align === 'center' ? 'center' : 'flex-start',
        gap: `0 ${size * 0.26}px`,
      }}
    >
      {words.map((w, i) => {
        const f = frame - start - i * stagger;
        const p = interpolate(f, [0, 18], [0, 1], {...clamp, easing: ease});
        const hl = highlight.includes(w.replace(/[.,!?]/g, ''));
        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              opacity: p,
              color: hl ? highlightColor : color,
              transform: `translateY(${(1 - p) * size * 0.5}px)`,
              filter: `blur(${(1 - p) * 14}px)`,
              textShadow: hl ? `0 0 40px ${highlightColor}88` : '0 4px 30px rgba(0,0,0,0.5)',
            }}
          >
            {w}
          </span>
        );
      })}
    </div>
  );
};

// Small monospace HUD label with a tracking line
export const HudLabel: React.FC<{text: string; start?: number; color?: string; size?: number}> = ({
  text,
  start = 0,
  color = colors.cyan,
  size = 30,
}) => {
  const frame = useCurrentFrame();
  const chars = Math.floor(interpolate(frame - start, [0, text.length * 1.2], [0, text.length], clamp));
  const line = interpolate(frame - start, [0, 20], [0, 1], {...clamp, easing: ease});
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 20, fontFamily: MONO, fontSize: size, color, letterSpacing: '0.18em'}}>
      <div style={{width: 70 * line, height: 2, background: color, boxShadow: `0 0 12px ${color}`}} />
      <span>
        {text.slice(0, chars)}
        {chars < text.length && frame - start >= 0 ? <span style={{opacity: frame % 10 < 5 ? 1 : 0}}>▍</span> : null}
      </span>
    </div>
  );
};

// Frosted glass panel
export const Glass: React.FC<{children: React.ReactNode; style?: React.CSSProperties; glow?: string}> = ({
  children,
  style,
  glow = colors.logoBlue,
}) => (
  <div
    style={{
      background: 'linear-gradient(135deg, rgba(255,255,255,0.13), rgba(255,255,255,0.03) 45%, rgba(59,232,255,0.06))',
      border: '1.5px solid rgba(255,255,255,0.16)',
      borderRadius: 44,
      backdropFilter: 'blur(28px)',
      boxShadow: `inset 0 1px 0 rgba(255,255,255,0.25), 0 40px 90px -30px ${glow}99, 0 30px 60px -20px rgba(0,0,0,0.8)`,
      ...style,
    }}
  >
    {children}
  </div>
);

// Spring helper
export const usePop = (delay: number, damping = 16) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: frame - delay, fps, config: {damping, mass: 0.9}});
};
