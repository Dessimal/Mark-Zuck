import React from 'react';
import { AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Caption } from './Caption';
import { montserrat, poppins, dancingScript } from './fonts';
import type { TimedScene, Beat } from './timing';

// BLACKBOX REPORT — Dark Editorial palette
const ACCENT = '#E5484D';
const WHITE = '#F5F5F5';
const MUTED = '#A1A1AA';
const palettes = [
  ['#080808', '#1B1B1F'],
  ['#0A0A0B', '#202024'],
  ['#101012', '#252326'],
  ['#090A0C', '#1D2024'],
];
const pick = (index: number) => palettes[index % palettes.length];

const KineticText: React.FC<{ text: string; index: number }> = ({ text, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(/\\s+/);
  const shown = words.slice(0, Math.min(words.length, 9));
  const enter = spring({ frame, fps, config: { damping: 18, stiffness: 105, mass: 0.8 } });
  const y = interpolate(enter, [0, 1], [42, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return <div style={{ position: 'absolute', left: 150, top: 210, right: 150, transform: `translateY(${y}px)`, opacity: interpolate(frame, [0, 8], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }), fontFamily: montserrat, fontSize: shown.length > 6 ? 66 : 82, fontWeight: 800, lineHeight: 1.05, letterSpacing: -3, color: WHITE, textTransform: 'uppercase', textShadow: '0 12px 45px rgba(0,0,0,.55)' }}>
    {shown.map((w, i) => <span key={i} style={{ display: 'inline-block', marginRight: '.22em', color: i === index % shown.length ? ACCENT : WHITE }}>{w}</span>)}
  </div>;
};

const AbstractVisual: React.FC<{ sceneIndex: number }> = ({ sceneIndex }) => {
  const f = useCurrentFrame();
  const scale = interpolate(f, [0, 150], [1, 1.16], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const shift = interpolate(f, [0, 150], [-24, 24], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return <div style={{ position: 'absolute', right: 90, top: 170, width: 600, height: 560, transform: `translateX(${shift}px) scale(${scale})`, opacity: .88 }}>
    <div style={{ position: 'absolute', inset: 0, border: '1px solid rgba(229,72,77,.22)', borderRadius: sceneIndex % 2 ? '50%' : '12px', transform: `rotate(${sceneIndex % 2 ? 0 : -8}deg)` }} />
    <div style={{ position: 'absolute', width: 390, height: 390, left: 105, top: 85, borderRadius: '50%', border: '2px solid rgba(229,72,77,.65)', boxShadow: '0 0 90px rgba(229,72,77,.12)' }} />
    {Array.from({ length: 7 }, (_, i) => <div key={i} style={{ position: 'absolute', left: 70 + i * 68, top: 270 + Math.sin(i * 1.1 + sceneIndex) * 100, width: 16, height: 16, borderRadius: '50%', background: ACCENT, boxShadow: '0 0 28px rgba(229,72,77,.8)' }} />)}
    <div style={{ position: 'absolute', left: 145, top: 265, width: 310, height: 2, background: 'linear-gradient(90deg,transparent,#e5484d,transparent)', transform: `rotate(${sceneIndex * 13}deg)` }} />
  </div>;
};

const BeatLayer: React.FC<{ beat: Beat; beatIndex: number; sceneIndex: number; sceneTitle: string }> = ({ beat, beatIndex, sceneIndex, sceneTitle }) => {
  const frame = useCurrentFrame();
  const bg = pick(sceneIndex);
  const intro = interpolate(frame, [0, 16], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const out = interpolate(frame, [beat.duration - 12, beat.duration], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return <AbsoluteFill style={{ background: `radial-gradient(circle at 76% 42%, ${bg[1]} 0%, ${bg[0]} 68%)`, opacity: intro * out, overflow: 'hidden' }}>
    <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.025) 1px,transparent 1px)', backgroundSize: '70px 70px', maskImage: 'linear-gradient(to bottom,black,transparent 90%)' }} />
    <div style={{ position: 'absolute', left: 150, top: 105, color: ACCENT, fontFamily: poppins, fontSize: 20, fontWeight: 700, letterSpacing: 5, textTransform: 'uppercase' }}>{String(sceneIndex + 1).padStart(2, '0')} / THE BLACKBOX REPORT</div>
    <div style={{ position: 'absolute', left: 150, top: 145, color: MUTED, fontFamily: dancingScript, fontSize: 34, letterSpacing: 1 }}>{sceneTitle}</div>
    <AbstractVisual sceneIndex={sceneIndex} />
    <KineticText text={beat.text} index={beatIndex} />
    <div style={{ position: 'absolute', left: 150, bottom: 45, width: 1620, height: 2, background: 'rgba(255,255,255,.15)' }}>
      <div style={{ height: 2, width: `${Math.min(100, (frame / beat.duration) * 100)}%`, background: ACCENT }} />
    </div>
    <Caption text={beat.text} duration={beat.duration} />
  </AbsoluteFill>;
};

export const Scene: React.FC<{ scene: TimedScene; sceneIndex: number }> = ({ scene, sceneIndex }) => {
  return <AbsoluteFill>{scene.beats.map((beat, i) => <Sequence key={`${scene.id}-${i}`} from={beat.start} durationInFrames={beat.duration}><BeatLayer beat={beat} beatIndex={i} sceneIndex={sceneIndex} sceneTitle={scene.title} /></Sequence>)}</AbsoluteFill>;
};
