import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {colors, text} from '../config';
import {Background, FONT, PopText, Robot} from '../components/ui';

const center: React.CSSProperties = {
  justifyContent: 'center',
  alignItems: 'center',
  padding: '0 90px',
  gap: 40,
};

// ---------- Scene 1: Hook ----------
export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const shake = frame > 20 && frame < 34 ? Math.sin(frame * 3) * 8 : 0;
  return (
    <AbsoluteFill>
      <Background />
      <AbsoluteFill style={center}>
        <PopText size={190} color={colors.accent} style={{transform: `translateX(${shake}px)`}}>
          {text.hookTime}
        </PopText>
        <PopText delay={14} size={84}>
          {text.hookLine}
        </PopText>
        <Notification delay={22} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Notification: React.FC<{delay: number}> = ({delay}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: frame - delay, fps, config: {damping: 12}});
  return (
    <div
      style={{
        marginTop: 30,
        transform: `scale(${s})`,
        background: 'rgba(46,168,255,0.14)',
        border: `3px solid ${colors.primary}`,
        borderRadius: 40,
        padding: '28px 44px',
        fontFamily: FONT,
        fontSize: 48,
        color: colors.text,
        display: 'flex',
        alignItems: 'center',
        gap: 24,
      }}
    >
      <span style={{fontSize: 60}}>💬</span> 1 new message
    </div>
  );
};

// ---------- Scene 2: Problem ----------
export const ProblemScene: React.FC = () => {
  const frame = useCurrentFrame();
  const strike = interpolate(frame, [70, 90], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <AbsoluteFill>
      <Background tint="#3A0B16" />
      <AbsoluteFill style={center}>
        <PopText size={120} color={colors.danger}>
          {text.problemLine1}
        </PopText>
        <div style={{position: 'relative'}}>
          <PopText delay={30} size={88}>
            {text.problemLine2}
          </PopText>
        </div>
        <div
          style={{
            width: `${strike * 0.8}%`,
            height: 10,
            borderRadius: 5,
            background: colors.danger,
            marginTop: 20,
          }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- Scene 3: Solution ----------
export const SolutionScene: React.FC = () => {
  return (
    <AbsoluteFill>
      <Background />
      <AbsoluteFill style={{...center, justifyContent: 'flex-start', paddingTop: 170, gap: 34}}>
        <Robot size={340} />
        <PopText delay={6} size={86}>
          {text.solutionTitle}
        </PopText>
        <div style={{width: '100%', display: 'flex', flexDirection: 'column', gap: 26, marginTop: 20}}>
          <Bubble delay={40} side="left">
            {text.chatCustomer}
          </Bubble>
          <Typing from={70} to={95} />
          <Bubble delay={95} side="right">
            {text.chatAgent}
          </Bubble>
        </div>
        <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 22, marginTop: 30}}>
          {text.features.map((f, i) => (
            <Chip key={f} delay={140 + i * 10}>
              {f}
            </Chip>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Bubble: React.FC<{delay: number; side: 'left' | 'right'; children: React.ReactNode}> = ({
  delay,
  side,
  children,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: frame - delay, fps, config: {damping: 15}});
  const isAgent = side === 'right';
  return (
    <div
      style={{
        alignSelf: isAgent ? 'flex-end' : 'flex-start',
        maxWidth: '82%',
        opacity: s,
        transform: `translateX(${(1 - s) * (isAgent ? 80 : -80)}px)`,
        background: isAgent ? colors.primary : '#1B2537',
        color: isAgent ? '#02101F' : colors.text,
        fontFamily: FONT,
        fontWeight: isAgent ? 700 : 500,
        fontSize: 44,
        lineHeight: 1.3,
        padding: '26px 34px',
        borderRadius: 36,
        borderBottomRightRadius: isAgent ? 8 : 36,
        borderBottomLeftRadius: isAgent ? 36 : 8,
      }}
    >
      {children}
    </div>
  );
};

const Typing: React.FC<{from: number; to: number}> = ({from, to}) => {
  const frame = useCurrentFrame();
  if (frame < from || frame >= to) return null;
  return (
    <div style={{alignSelf: 'flex-end', display: 'flex', gap: 12, padding: '20px 30px', background: '#12304F', borderRadius: 30}}>
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            width: 18,
            height: 18,
            borderRadius: 9,
            background: colors.accent,
            opacity: 0.4 + 0.6 * Math.abs(Math.sin((frame - i * 4) / 5)),
          }}
        />
      ))}
    </div>
  );
};

const Chip: React.FC<{delay: number; children: React.ReactNode}> = ({delay, children}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: frame - delay, fps, config: {damping: 12}});
  return (
    <div
      style={{
        transform: `scale(${s})`,
        border: `3px solid ${colors.accent}`,
        color: colors.accent,
        fontFamily: FONT,
        fontWeight: 700,
        fontSize: 40,
        padding: '18px 32px',
        borderRadius: 100,
      }}
    >
      ✓ {children}
    </div>
  );
};

// ---------- Scene 4: One business. One system. ----------
export const UnisonScene: React.FC = () => {
  return (
    <AbsoluteFill>
      <Background />
      <AbsoluteFill style={center}>
        <PopText size={110}>{text.unisonLine1}</PopText>
        <PopText delay={14} size={110}>
          {text.unisonLine2}
        </PopText>
        <PopText delay={28} size={110} color={colors.accent}>
          {text.unisonLine3}
        </PopText>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- Scene 5: Call to action ----------
export const CtaScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const logo = spring({frame, fps, config: {damping: 13}});
  const pulse = 1 + Math.sin(frame / 6) * 0.03;
  return (
    <AbsoluteFill>
      <Background />
      <AbsoluteFill style={{...center, gap: 36}}>
        <div
          style={{
            transform: `scale(${logo})`,
            width: 300,
            height: 300,
            borderRadius: 80,
            border: `6px solid ${colors.primary}`,
            boxShadow: `0 0 90px ${colors.primary}`,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            fontFamily: FONT,
            fontWeight: 900,
            fontSize: 150,
            color: colors.text,
          }}
        >
          {text.brandMark}
        </div>
        <PopText delay={8} size={96} style={{letterSpacing: 6}}>
          {text.brandName}
        </PopText>
        <PopText delay={14} size={40} color={colors.muted} weight={600}>
          {text.brandTagline}
        </PopText>
        <div
          style={{
            marginTop: 40,
            transform: `scale(${spring({frame: frame - 24, fps}) * pulse})`,
            background: colors.primary,
            color: '#02101F',
            fontFamily: FONT,
            fontWeight: 800,
            fontSize: 62,
            padding: '34px 70px',
            borderRadius: 100,
          }}
        >
          {text.ctaButton}
        </div>
        <PopText delay={34} size={50} color={colors.accent} weight={700}>
          {text.ctaSub}
        </PopText>
        <PopText delay={40} size={56} weight={700}>
          {text.website}
        </PopText>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
