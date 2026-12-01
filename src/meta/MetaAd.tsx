import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import '../fonts';
import {colors, images, sound} from '../config';
import {DISPLAY, MONO, SANS} from '../fonts';
import {
  Bokeh,
  CinematicImage,
  clamp,
  ease,
  FilmGrain,
  Flash,
  Glass,
  HudLabel,
  LightStreak,
  Particles,
  RevealWords,
  usePop,
  Vignette,
} from '../components/cinema';
import {AnimatedLogo} from '../components/Logo';
import {Phone} from '../scenes/Scenes';
import {metaDurations, metaText} from './metaConfig';

// Reels safe zone: keep text between y=270 and y=1250
const SAFE_TOP = 270;

// ---------------- 1. Hook ----------------
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const rise = interpolate(frame, [0, 24], [300, 0], {...clamp, easing: ease});
  const push = interpolate(frame, [0, durationInFrames], [1, 1.06], clamp);
  return (
    <AbsoluteFill style={{backgroundColor: '#050406'}}>
      <AbsoluteFill style={{transform: `scale(${push})`}}>
        <Bokeh seed="mh" tint={['#FF4D5E', '#8B2B3A', colors.logoBlue, '#FFB020']} />
        <AbsoluteFill style={{alignItems: 'center', paddingTop: 640}}>
          <Phone time={metaText.phoneTime.split(' ')[0]} ampm={metaText.phoneTime.split(' ')[1]} danger notifyIn={10} rotate={-8} scale={0.78} y={rise} />
        </AbsoluteFill>
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #050406 0%, rgba(5,4,6,0.85) 25%, transparent 42%)'}} />
      <AbsoluteFill style={{padding: `${SAFE_TOP}px 80px 0`}}>
        <RevealWords text={metaText.hook} start={0} stagger={2} size={100} highlight={['miss']} highlightColor={colors.danger} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------------- 2. Pain ----------------
const Pain: React.FC = () => {
  const frame = useCurrentFrame();
  const shake = frame > 54 && frame < 62 ? Math.sin(frame * 5) * 10 : 0;
  return (
    <AbsoluteFill style={{backgroundColor: '#050406'}}>
      <Bokeh seed="mp" tint={['#FF4D5E', '#5A1A26', '#2A0E16']} />
      <AbsoluteFill style={{padding: `${SAFE_TOP + 60}px 80px 0`, gap: 30, transform: `translateX(${shake}px)`}}>
        {metaText.pains.map((p, i) => (
          <PainRow key={p} label={p} delay={i * 9} />
        ))}
        <div style={{marginTop: 40}}>
          <RevealWords text={metaText.painLine} start={34} stagger={2} size={70} weight={500} align="left" letterSpacing="-0.02em" />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const PainRow: React.FC<{label: string; delay: number}> = ({label, delay}) => {
  const p = usePop(delay, 15);
  return (
    <Glass
      glow={colors.danger}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 30,
        padding: '30px 40px',
        borderRadius: 32,
        opacity: p,
        transform: `translateX(${(1 - p) * -120}px)`,
        border: '1.5px solid rgba(255,77,94,0.45)',
      }}
    >
      <div
        style={{
          width: 64,
          height: 64,
          borderRadius: 32,
          background: colors.danger,
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: SANS,
          fontWeight: 800,
          fontSize: 40,
          boxShadow: `0 0 30px ${colors.danger}`,
        }}
      >
        ✕
      </div>
      <span style={{fontFamily: DISPLAY, fontWeight: 700, fontSize: 64, color: colors.white, letterSpacing: '-0.02em'}}>{label}</span>
    </Glass>
  );
};

// ---------------- 3. Turn ----------------
const Turn: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const zoom = interpolate(frame, [0, durationInFrames], [1, 1.1], clamp);
  return (
    <AbsoluteFill style={{backgroundColor: '#020306'}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 70% 30% at 50% 40%, ${colors.logoBlue}44, transparent 70%)`}} />
      <Flash at={0} length={8} />
      <AbsoluteFill style={{padding: `${SAFE_TOP + 300}px 70px 0`, transform: `scale(${zoom})`}}>
        <RevealWords text={metaText.turn} start={2} stagger={2} size={110} highlight={['Never']} />
      </AbsoluteFill>
      <LightStreak start={durationInFrames - 14} duration={14} y={40} />
    </AbsoluteFill>
  );
};

// ---------------- 4. Solution ----------------
const Solution: React.FC = () => {
  const {durationInFrames} = useVideoConfig();
  const card = usePop(30, 18);
  const agent = usePop(56, 16);
  const booked = usePop(78, 12);
  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          transform: 'translateY(420px)',
          WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, black 20%)',
          maskImage: 'linear-gradient(180deg, transparent 0%, black 20%)',
        }}
      >
        <CinematicImage src={images.hero} durationInFrames={durationInFrames} fromScale={1.34} toScale={1.24} focusX={16} panX={25} />
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #07090D 0%, #07090D 20%, rgba(7,9,13,0.4) 34%, transparent 44%, transparent 52%, rgba(7,9,13,0.97) 67%)'}} />
      <Flash at={0} length={10} />
      <Particles count={22} seed="ms" maxSize={3} opacity={0.6} speed={0.35} />
      <AbsoluteFill style={{padding: `${SAFE_TOP + 10}px 80px 0`, gap: 22}}>
        <HudLabel text={metaText.solutionKicker} start={2} size={30} />
        <RevealWords text={metaText.solutionLine} start={6} stagger={2} size={84} align="left" highlight={['24/7.']} />
      </AbsoluteFill>
      <AbsoluteFill style={{paddingTop: 880, paddingLeft: 60, paddingRight: 60}}>
        <Glass style={{padding: 34, opacity: card, transform: `translateY(${(1 - card) * 100}px)`}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, marginBottom: 22}}>
            <div style={{width: 16, height: 16, borderRadius: 8, background: '#3BF08A', boxShadow: '0 0 14px #3BF08A'}} />
            <span style={{fontFamily: MONO, fontSize: 24, color: colors.muted, letterSpacing: '0.14em'}}>AI EMPLOYEE · ONLINE</span>
          </div>
          <div style={{display: 'inline-block', background: 'rgba(255,255,255,0.1)', borderRadius: '28px 28px 28px 8px', padding: '20px 26px', fontFamily: SANS, fontSize: 36, color: colors.white}}>
            {metaText.chatCustomer}
          </div>
          <div style={{display: 'flex', justifyContent: 'flex-end', marginTop: 18}}>
            <div
              style={{
                maxWidth: '86%',
                opacity: agent,
                transform: `translateY(${(1 - agent) * 24}px)`,
                background: `linear-gradient(135deg, ${colors.cyan}, ${colors.logoBlue})`,
                borderRadius: '28px 28px 8px 28px',
                padding: '20px 26px',
                fontFamily: SANS,
                fontWeight: 600,
                fontSize: 36,
                color: '#04121F',
                lineHeight: 1.3,
              }}
            >
              {metaText.chatAgent}
            </div>
          </div>
          <div style={{marginTop: 20, transform: `scale(${booked})`, transformOrigin: 'left center', fontFamily: MONO, fontSize: 26, color: '#3BF08A', letterSpacing: '0.1em'}}>
            ✓ {metaText.chatStatus}
          </div>
        </Glass>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------------- 5. Call to action ----------------
const Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const LOCK = 14;
  const btn = usePop(LOCK + 14, 15);
  const offer = usePop(LOCK + 24, 15);
  const site = interpolate(frame, [LOCK + 34, LOCK + 46], [0, 1], clamp);
  const shimmer = interpolate(frame, [LOCK + 40, LOCK + 66], [-150, 700], clamp);
  return (
    <AbsoluteFill style={{backgroundColor: colors.background}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 80% 40% at 50% 35%, ${colors.logoBlue}30, transparent 70%)`}} />
      <Particles count={50} seed="mc" maxSize={3} opacity={0.6} speed={0.3} color={colors.logoBlue} />
      <Flash at={LOCK} length={10} />
      <AbsoluteFill style={{alignItems: 'center', paddingTop: SAFE_TOP + 70, gap: 54}}>
        <AnimatedLogo width={880} lockAt={LOCK} />
        <div
          style={{
            position: 'relative',
            overflow: 'hidden',
            marginTop: 20,
            transform: `scale(${btn})`,
            background: `linear-gradient(135deg, ${colors.cyan}, ${colors.logoBlue})`,
            color: '#04121F',
            fontFamily: DISPLAY,
            fontWeight: 700,
            fontSize: 62,
            padding: '34px 74px',
            borderRadius: 100,
            boxShadow: `0 30px 90px -20px ${colors.logoBlue}, inset 0 2px 0 rgba(255,255,255,0.5)`,
          }}
        >
          {metaText.cta} →
          <div style={{position: 'absolute', top: 0, left: shimmer, width: 120, height: '100%', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.7), transparent)', transform: 'skewX(-20deg)'}} />
        </div>
        <div
          style={{
            transform: `scale(${offer})`,
            textAlign: 'center',
            border: '2px solid rgba(255,77,94,0.7)',
            background: 'rgba(255,77,94,0.10)',
            borderRadius: 30,
            padding: '24px 44px',
          }}
        >
          <div style={{fontFamily: MONO, fontSize: 28, color: colors.danger, letterSpacing: '0.2em'}}>{metaText.offerTitle}</div>
          <div style={{fontFamily: DISPLAY, fontWeight: 700, fontSize: 54, color: colors.white, marginTop: 6}}>{metaText.offerLine}</div>
          <div style={{fontFamily: SANS, fontSize: 28, color: colors.muted, marginTop: 8}}>{metaText.offerFine}</div>
        </div>
        <div style={{opacity: site, fontFamily: DISPLAY, fontWeight: 500, fontSize: 54, color: colors.white}}>{metaText.website}</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------------- Assembly ----------------
const scenes = [
  {key: 'hook', Component: Hook},
  {key: 'pain', Component: Pain},
  {key: 'turn', Component: Turn},
  {key: 'solution', Component: Solution},
  {key: 'cta', Component: Cta},
] as const;

export const metaTotalSeconds = scenes.reduce((s, sc) => s + metaDurations[sc.key], 0);

const cues: [keyof typeof metaDurations, number, string, number][] = [
  ['hook', 0.0, 'boom', 0.6],
  ['hook', 0.3, 'chime', 0.7],
  ['pain', 0.0, 'glitch', 0.7],
  ['pain', 0.3, 'tick', 0.7],
  ['pain', 0.6, 'tick', 0.7],
  ['pain', 0.9, 'tick', 0.7],
  ['pain', 1.6, 'riser', 0.8],
  ['turn', 0.0, 'whoosh', 0.8],
  ['solution', 0.0, 'boom', 1],
  ['solution', 1.0, 'blip', 0.6],
  ['solution', 1.87, 'blip', 0.6],
  ['solution', 2.6, 'chime', 0.5],
  ['cta', 0.0, 'whoosh', 0.7],
  ['cta', 0.47, 'boom', 1],
];

export const MetaAd: React.FC = () => {
  const {fps, durationInFrames} = useVideoConfig();
  const starts: Record<string, number> = {};
  let cursor = 0;
  for (const sc of scenes) {
    starts[sc.key] = cursor;
    cursor += Math.round(metaDurations[sc.key] * fps);
  }
  return (
    <AbsoluteFill style={{backgroundColor: colors.background}}>
      {scenes.map(({key, Component}) => (
        <Sequence key={key} name={key} from={starts[key]} durationInFrames={Math.round(metaDurations[key] * fps)}>
          <Component />
        </Sequence>
      ))}
      <Vignette strength={0.6} />
      <FilmGrain opacity={0.07} />
      {sound.enabled ? (
        <>
          <Audio
            src={staticFile('sfx/drone.mp3')}
            volume={(f) => sound.musicVolume * interpolate(f, [0, 10, durationInFrames - 30, durationInFrames], [0, 1, 1, 0], clamp)}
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
