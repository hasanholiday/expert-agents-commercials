import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {colors, images, text} from '../config';
import {DISPLAY, MONO, SANS} from '../fonts';
import {
  Bokeh,
  CinematicImage,
  clamp,
  ease,
  Flash,
  Glass,
  HudLabel,
  LightStreak,
  Particles,
  RevealWords,
  usePop,
} from '../components/cinema';
import {AnimatedLogo} from '../components/Logo';

// =====================================================================
// Shared: 3D phone with lock screen
// =====================================================================
export const Phone: React.FC<{
  time: string;
  ampm?: string;
  danger?: boolean;
  notifyIn: number;
  rotate: number;
  scale: number;
  y: number;
}> = ({time, ampm, danger, notifyIn, rotate, scale, y}) => {
  const n = usePop(notifyIn, 14);
  const frame = useCurrentFrame();
  const unreadPulse = danger ? 0.5 + 0.5 * Math.sin(frame / 4) : 0;
  return (
    <div style={{perspective: 2400}}>
      <div
        style={{
          width: 620,
          height: 1240,
          borderRadius: 96,
          transform: `translateY(${y}px) rotateY(${rotate}deg) rotateX(6deg) scale(${scale})`,
          background: 'linear-gradient(160deg, #1A2230, #07090D 55%)',
          border: '3px solid rgba(255,255,255,0.18)',
          boxShadow: `0 80px 160px -40px ${danger ? colors.danger + '66' : colors.logoBlue + '77'}, inset 0 0 0 14px #05070A, inset 0 2px 0 rgba(255,255,255,0.3)`,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 14,
            borderRadius: 82,
            background: danger
              ? 'radial-gradient(ellipse at 50% 20%, #3A0E18 0%, #0A0B10 70%)'
              : 'radial-gradient(ellipse at 50% 20%, #0F2A4D 0%, #07090D 70%)',
          }}
        />
        <div style={{position: 'absolute', top: 40, left: '50%', transform: 'translateX(-50%)', width: 170, height: 46, borderRadius: 30, background: '#000'}} />
        <div style={{position: 'absolute', top: 170, width: '100%', textAlign: 'center', fontFamily: DISPLAY, color: colors.white}}>
          <div style={{fontSize: 34, fontFamily: MONO, color: danger ? colors.danger : colors.muted, letterSpacing: '0.15em'}}>
            {danger ? 'UNREAD · NO REPLY' : 'TUESDAY'}
          </div>
          <div style={{fontSize: 210, fontWeight: 500, letterSpacing: '-0.05em', lineHeight: 1}}>
            {time}
            {ampm ? <span style={{fontSize: 64, marginLeft: 10, fontWeight: 400}}>{ampm}</span> : null}
          </div>
        </div>
        {/* notification */}
        <div
          style={{
            position: 'absolute',
            top: 560,
            left: 36,
            right: 36,
            transform: `translateY(${(1 - n) * -60}px) scale(${0.9 + n * 0.1})`,
            opacity: n,
          }}
        >
          <div
            style={{
              borderRadius: 40,
              padding: '30px 34px',
              background: 'rgba(255,255,255,0.12)',
              border: `1.5px solid ${danger ? `rgba(255,77,94,${0.4 + unreadPulse * 0.6})` : 'rgba(255,255,255,0.18)'}`,
              backdropFilter: 'blur(20px)',
              fontFamily: SANS,
              color: colors.white,
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 16, fontSize: 24, color: colors.muted, fontFamily: MONO, letterSpacing: '0.12em'}}>
              <div style={{width: 40, height: 40, borderRadius: 12, background: 'linear-gradient(135deg,#3BE8FF,#319BFC)'}} />
              {text.notifyApp}
              <span style={{marginLeft: 'auto'}}>{danger ? '3 MISSED' : 'NOW'}</span>
            </div>
            <div style={{fontSize: 36, fontWeight: 800, marginTop: 18}}>{text.notifyName}</div>
            <div style={{fontSize: 34, lineHeight: 1.3, marginTop: 6, color: '#DCE3EA'}}>{text.notifyMessage}</div>
          </div>
        </div>
        {/* glass reflection */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(115deg, rgba(255,255,255,0.14) 0%, transparent 30%, transparent 70%, rgba(255,255,255,0.05) 100%)',
          }}
        />
      </div>
    </div>
  );
};

// =====================================================================
// 1. Cold open — 11:47 PM, a message arrives
// =====================================================================
export const ColdOpen: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const rise = interpolate(frame, [0, 40], [260, 0], {...clamp, easing: ease});
  const rot = interpolate(frame, [0, durationInFrames], [-16, -6], clamp);
  const camera = interpolate(frame, [0, durationInFrames], [1, 1.08], clamp);
  return (
    <AbsoluteFill style={{backgroundColor: colors.background}}>
      <AbsoluteFill style={{transform: `scale(${camera})`}}>
        <Bokeh seed="city" />
        <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
          <Phone time={text.clockTime} ampm={text.clockAmPm} notifyIn={24} rotate={rot} scale={1} y={rise + 120} />
        </AbsoluteFill>
      </AbsoluteFill>
      <AbsoluteFill style={{padding: '170px 90px', alignItems: 'flex-start'}}>
        <HudLabel text={text.clockLabel} start={6} />
      </AbsoluteFill>
      <Particles count={30} seed="dust1" maxSize={4} opacity={0.5} speed={0.4} />
    </AbsoluteFill>
  );
};

// =====================================================================
// 2. Problem — time passes, nobody answers
// =====================================================================
export const Problem: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const idx = Math.min(text.problemTimes.length - 1, Math.floor(frame / 9));
  const [t, ap] = text.problemTimes[idx].split(' ');
  const shake = frame > 40 && frame < 50 ? Math.sin(frame * 5) * 14 : 0;
  const desat = interpolate(frame, [0, 30], [0, 1], clamp);
  const pull = interpolate(frame, [0, durationInFrames], [1.08, 0.94], clamp);
  return (
    <AbsoluteFill style={{backgroundColor: '#050406'}}>
      <AbsoluteFill style={{transform: `scale(${pull}) translateX(${shake}px)`, filter: `saturate(${1 - desat * 0.5})`}}>
        <Bokeh seed="city2" tint={['#FF4D5E', '#8B2B3A', '#3A1A2A', '#FFB020']} />
        <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', opacity: 0.55}}>
          <Phone time={t} ampm={ap} danger notifyIn={-30} rotate={8} scale={0.92} y={-80} />
        </AbsoluteFill>
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, transparent 30%, rgba(5,4,6,0.95) 75%)'}} />
      <AbsoluteFill style={{justifyContent: 'flex-end', padding: '0 80px 300px', gap: 34}}>
        <Glitch start={38}>
          <RevealWords text={text.problemLine1} start={36} stagger={3} size={128} color={colors.danger} />
        </Glitch>
        <RevealWords text={text.problemLine2} start={56} stagger={3} size={64} weight={500} color={colors.white} letterSpacing="-0.02em" />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// RGB-split glitch for a few frames
const Glitch: React.FC<{start: number; children: React.ReactNode}> = ({start, children}) => {
  const frame = useCurrentFrame();
  const on = frame >= start && frame < start + 12 && frame % 3 !== 0;
  const off = on ? 10 : 0;
  return (
    <div style={{position: 'relative'}}>
      {on ? (
        <>
          <div style={{position: 'absolute', inset: 0, transform: `translateX(${-off}px)`, opacity: 0.7, mixBlendMode: 'screen', filter: 'hue-rotate(160deg)'}}>
            {children}
          </div>
          <div style={{position: 'absolute', inset: 0, transform: `translateX(${off}px)`, opacity: 0.7, mixBlendMode: 'screen'}}>{children}</div>
        </>
      ) : null}
      <div style={{transform: on ? `translateX(${(frame % 2) * 6 - 3}px)` : undefined}}>{children}</div>
    </div>
  );
};

// =====================================================================
// 3. The turn — "What if someone always answered?"
// =====================================================================
export const Turn: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const zoom = interpolate(frame, [0, durationInFrames], [1, 1.12], clamp);
  return (
    <AbsoluteFill style={{backgroundColor: '#020306'}}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 70% 30% at 50% 50%, ${colors.logoBlue}33, transparent 70%)`,
          transform: `scale(${zoom})`,
        }}
      />
      <AbsoluteFill style={{justifyContent: 'center', padding: '0 80px', transform: `scale(${zoom})`}}>
        <RevealWords text={text.turnLine} start={4} stagger={3} size={92} weight={500} highlight={['always']} />
      </AbsoluteFill>
      <LightStreak start={durationInFrames - 20} duration={20} y={50} />
    </AbsoluteFill>
  );
};

// =====================================================================
// 4. Hero — the robot, the headline, the booking
// =====================================================================
export const Hero: React.FC = () => {
  const {durationInFrames} = useVideoConfig();
  const chat = usePop(58, 18);
  const agent = usePop(88, 16);
  const booked = usePop(112, 12);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{transform: 'translateY(560px)', WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, black 22%)', maskImage: 'linear-gradient(180deg, transparent 0%, black 22%)'}}>
        <CinematicImage src={images.hero} durationInFrames={durationInFrames} fromScale={1.36} toScale={1.26} focusX={16} panX={30} />
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #07090D 0%, #07090D 22%, rgba(7,9,13,0.5) 33%, transparent 42%, transparent 50%, rgba(7,9,13,0.94) 76%)'}} />
      <Particles count={25} seed="hero" maxSize={3} opacity={0.6} speed={0.35} />
      <Flash at={0} length={14} />

      <AbsoluteFill style={{padding: '170px 80px 0', gap: 26, alignItems: 'flex-start'}}>
        <HudLabel text={text.heroKicker} start={8} />
        <RevealWords text={text.heroLine1} start={14} size={94} align="left" />
        <RevealWords text={text.heroLine2} start={26} size={94} align="left" highlight={['never', 'sleeps']} />
      </AbsoluteFill>

      <AbsoluteFill style={{justifyContent: 'flex-end', padding: '0 60px 170px'}}>
        <Glass style={{padding: 40, opacity: chat, transform: `translateY(${(1 - chat) * 120}px)`}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18, marginBottom: 28}}>
            <div style={{width: 18, height: 18, borderRadius: 9, background: '#3BF08A', boxShadow: '0 0 16px #3BF08A'}} />
            <span style={{fontFamily: MONO, fontSize: 26, color: colors.muted, letterSpacing: '0.14em'}}>AI EMPLOYEE · ONLINE</span>
          </div>
          <div
            style={{
              alignSelf: 'flex-start',
              maxWidth: '80%',
              background: 'rgba(255,255,255,0.1)',
              borderRadius: '32px 32px 32px 8px',
              padding: '24px 30px',
              fontFamily: SANS,
              fontSize: 38,
              color: colors.white,
              lineHeight: 1.3,
            }}
          >
            {text.chatCustomer}
          </div>
          <div style={{display: 'flex', justifyContent: 'flex-end', marginTop: 22}}>
            <div
              style={{
                maxWidth: '84%',
                opacity: agent,
                transform: `translateY(${(1 - agent) * 30}px)`,
                background: `linear-gradient(135deg, ${colors.cyan}, ${colors.logoBlue})`,
                borderRadius: '32px 32px 8px 32px',
                padding: '24px 30px',
                fontFamily: SANS,
                fontWeight: 600,
                fontSize: 38,
                color: '#04121F',
                lineHeight: 1.3,
                boxShadow: `0 20px 60px -15px ${colors.cyan}AA`,
              }}
            >
              {text.chatAgent}
            </div>
          </div>
          <div
            style={{
              marginTop: 26,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 14,
              transform: `scale(${booked})`,
              transformOrigin: 'left center',
              fontFamily: MONO,
              fontSize: 28,
              color: '#3BF08A',
              letterSpacing: '0.1em',
            }}
          >
            ✓ {text.chatStatus.toUpperCase()}
          </div>
        </Glass>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// =====================================================================
// 5. Roles — three fast cuts
// =====================================================================
export const Roles: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const each = Math.floor(durationInFrames / images.roles.length);
  const i = Math.min(images.roles.length - 1, Math.floor(frame / each));
  const local = frame - i * each;
  const role = text.roles[i];
  const punch = interpolate(local, [0, 10], [1.25, 1.12], {...clamp, easing: ease});
  return (
    <AbsoluteFill style={{backgroundColor: colors.background}}>
      <AbsoluteFill style={{transform: `scale(${punch / 1.12})`}}>
        <CinematicImage key={i} src={images.roles[i]} durationInFrames={each} fromScale={1.12} toScale={1.02} focusY={30} grade="cold" />
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, transparent 45%, rgba(7,9,13,0.95) 85%)'}} />
      <Flash at={i * each} length={8} />
      <AbsoluteFill style={{justifyContent: 'flex-end', padding: '0 80px 230px', gap: 28}}>
        <HudLabel key={`h${i}`} text={role.tag} start={i * each + 2} size={32} />
        <div key={`w${i}`}>
          <RevealWords text={role.line} start={i * each + 4} stagger={2} size={92} align="left" />
        </div>
        {/* progress ticks */}
        <div style={{display: 'flex', gap: 14, marginTop: 20}}>
          {images.roles.map((_, k) => (
            <div key={k} style={{width: 120, height: 6, borderRadius: 3, background: 'rgba(255,255,255,0.18)', overflow: 'hidden'}}>
              <div
                style={{
                  height: '100%',
                  width: `${k < i ? 100 : k === i ? Math.min(100, (local / each) * 100) : 0}%`,
                  background: colors.cyan,
                  boxShadow: `0 0 10px ${colors.cyan}`,
                }}
              />
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// =====================================================================
// 6. Unison — One business. One system. Everything in unison.
// =====================================================================
export const Unison: React.FC = () => {
  const {durationInFrames} = useVideoConfig();
  return (
    <AbsoluteFill>
      <CinematicImage src={images.unison} durationInFrames={durationInFrames} fromScale={1.3} toScale={1.15} focusX={55} panX={-30} grade="warm" />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(7,9,13,0.3), rgba(7,9,13,0.88) 70%)'}} />
      <Flash at={0} length={10} />
      <AbsoluteFill style={{justifyContent: 'flex-end', padding: '0 80px 300px', gap: 6}}>
        {text.unisonLines.map((l, i) => (
          <RevealWords
            key={l}
            text={l}
            start={6 + i * 14}
            stagger={3}
            size={i === 2 ? 104 : 96}
            align="left"
            color={i === 2 ? colors.cyan : colors.white}
          />
        ))}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// =====================================================================
// 7. Logo + call to action
// =====================================================================
export const LogoEnd: React.FC = () => {
  const frame = useCurrentFrame();
  const LOCK = 22;
  const ring = interpolate(frame, [LOCK, LOCK + 30], [0, 1], {...clamp, easing: ease});
  const settle = interpolate(frame, [LOCK + 30, LOCK + 55], [0, 1], {...clamp, easing: ease});
  const cta = usePop(LOCK + 52, 15);
  const shimmer = interpolate(frame, [LOCK + 70, LOCK + 100], [-150, 650], clamp);
  return (
    <AbsoluteFill style={{backgroundColor: colors.background}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 80% 45% at 50% 42%, ${colors.logoBlue}30, transparent 70%)`}} />
      <Particles count={60} seed="logo" maxSize={3} opacity={0.65} speed={0.3} color={colors.logoBlue} />
      {/* shockwave */}
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', transform: `translateY(${-150 - settle * 80}px)`}}>
        <div
          style={{
            width: 1600 * ring,
            height: 1600 * ring,
            borderRadius: '50%',
            border: `${6 * (1 - ring)}px solid ${colors.cyan}`,
            opacity: 1 - ring,
            position: 'absolute',
          }}
        />
      </AbsoluteFill>
      <Flash at={LOCK} length={12} />
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', gap: 44}}>
        <div style={{transform: `translateY(${-150 - settle * 80}px) scale(${1 - settle * 0.08})`}}>
          <AnimatedLogo width={920} lockAt={LOCK} />
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
        <div style={{transform: 'translateY(170px)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 46}}>
          <div style={{opacity: settle, fontFamily: MONO, fontSize: 28, color: colors.muted, letterSpacing: '0.16em'}}>{text.tagline}</div>
          <div
            style={{
              position: 'relative',
              overflow: 'hidden',
              transform: `scale(${cta})`,
              background: `linear-gradient(135deg, ${colors.cyan}, ${colors.logoBlue})`,
              color: '#04121F',
              fontFamily: DISPLAY,
              fontWeight: 700,
              fontSize: 60,
              padding: '36px 76px',
              borderRadius: 100,
              boxShadow: `0 30px 90px -20px ${colors.logoBlue}, inset 0 2px 0 rgba(255,255,255,0.5)`,
            }}
          >
            {text.ctaButton} →
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: shimmer,
                width: 120,
                height: '100%',
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.7), transparent)',
                transform: 'skewX(-20deg)',
              }}
            />
          </div>
          <div style={{opacity: cta, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14}}>
            <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 44, color: colors.cyan}}>{text.ctaSub}</div>
            <div style={{fontFamily: DISPLAY, fontWeight: 500, fontSize: 52, color: colors.white, letterSpacing: '0.01em'}}>{text.website}</div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
