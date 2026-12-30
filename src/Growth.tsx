import React from 'react';
import {AbsoluteFill, Easing, Img, OffthreadVideo, Sequence, staticFile} from 'remotion';
import {FPS, OUT, tween, useT, VIDEO_START} from './Origin';

// Add each file's name (without extension) AFTER you upload it
const HAVE: string[] = [];
// e.g. 'person1', 'cliff', 'thumb', 'family', 'shop', 'community', 'stock1'

const has = (n: string) => HAVE.includes(n);
const pic = (n: string, style: React.CSSProperties) =>
  has(n) ? <Img src={staticFile(`images/${n}.png`)} style={style} /> : null;

const center: React.CSSProperties = {display: 'flex', alignItems: 'center',
  justifyContent: 'center', textAlign: 'center', fontWeight: 900};

// Ink blobs: cover the frame in black, or open holes in black (reveal)
const Ink = ({p, reveal}: {p: number; reveal?: boolean}) => {
  const id = reveal ? 'inkR' : 'inkC';
  const blobs = [[200, 180], [1080, 540], [640, 180], [200, 540], [1080, 180], [640, 540]]
    .map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} fill="#000"
        r={420 * Math.max(0, Math.min(1, p * 1.5 - i * 0.1))} />
    ));
  return (
    <svg width={1280} height={720} style={{position: 'absolute'}}>
      <filter id={id} filterUnits="userSpaceOnUse" x={-200} y={-200} width={1680} height={1120}>
        <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves={3} seed={4} />
        <feDisplacementMap in="SourceGraphic" scale={130} xChannelSelector="R" yChannelSelector="G" />
      </filter>
      {reveal ? (
        <>
          <mask id="hole" maskUnits="userSpaceOnUse" x={0} y={0} width={1280} height={720}>
            <rect width={1280} height={720} fill="#fff" />
            <g filter={`url(#${id})`}>{blobs}</g>
          </mask>
          <rect width={1280} height={720} fill="#000" mask="url(#hole)" />
        </>
      ) : <g filter={`url(#${id})`}>{blobs}</g>}
    </svg>
  );
};

// One short phrase at a time
const Flash = ({list, color = '#fff', size = 90}:
  {list: [number, string][]; color?: string; size?: number}) => {
  const t = useT();
  const cur = list.filter(([at]) => at <= t).pop();
  if (!cur) return null;
  const p = tween(t, cur[0], cur[0] + 0.3, 0, 1, OUT);
  return (
    <AbsoluteFill style={{...center, color, fontSize: size, opacity: p,
      transform: `translateY(${(1 - p) * 60}px) scale(${0.92 + p * 0.08})`}}>
      {cur[1]}
    </AbsoluteFill>
  );
};

const Opening = () => {
  const t = useT();
  if (t > 271.9) return null;
  const phrase = (text: string, at: number, out: number) => {
    const p = tween(t, at, at + 0.7, 0, 1, OUT);
    return (
      <AbsoluteFill style={{...center, color: '#fff', fontSize: 52,
        opacity: p * (1 - tween(t, out - 0.3, out)),
        transform: `translateY(${(1 - p) * 80}px)`}}>{text}</AbsoluteFill>
    );
  };
  return (
    <AbsoluteFill>
      {t < 266.8 && <Ink p={tween(t, 266.2, 266.75)} />}
      {t >= 266.8 && t < 271.1 && <AbsoluteFill style={{background: '#000'}} />}
      {t >= 271.1 && <Ink reveal p={tween(t, 271.1, 271.9)} />}
      {phrase('Sometimes those feelings are justified.', 266.72, 269)}
      {phrase('Sometimes the story is more complicated.', 269, 271.2)}
    </AbsoluteFill>
  );
};

const PEOPLE = [[150, 210], [920, 520], [530, 190], [320, 530], [1120, 220],
  [720, 500], [330, 230], [1100, 540], [800, 230], [130, 520]];

const Crowd = () => {
  const t = useT();
  if (t < 271 || t > 277.4) return null;
  const push = tween(t, 276.4, 277.3, 0, 1, Easing.in(Easing.cubic));
  return (
    <AbsoluteFill>
      {PEOPLE.map(([x, y], i) => {
        const p = tween(t, 271.6 + i * 0.33, 272.3 + i * 0.33, 0, 1, OUT);
        const side = x < 640 ? -1 : 1;
        return (
          <div key={i} style={{position: 'absolute', left: x - 140, top: y - 180,
            width: 280, height: 360, opacity: p,
            transform: `translate(${side * push * 1200}px,${(1 - p) * 90}px) scale(${0.8 + p * 0.2})`}}>
            {pic(`person${i + 1}`, {width: '100%', height: '100%', objectFit: 'contain'})}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const Cliff = () => {
  const t = useT();
  if (t < 276.6 || t > 281.4 || !has('cliff')) return null;
  const p = tween(t, 276.7, 277.6, 0, 1, OUT);
  return (
    <AbsoluteFill style={{transform: `translateY(${(1 - p) * 720}px)`, overflow: 'hidden'}}>
      {pic('cliff', {width: '100%', height: '100%', objectFit: 'cover',
        transform: `scale(${1 + tween(t, 276.7, 281.4, 0, 0.12, Easing.linear)})`})}
    </AbsoluteFill>
  );
};

const Growing = () => {
  const t = useT();
  if (t < 280.7 || t > 292.4) return null;
  const up = tween(t, 291.6, 292.3);
  return (
    <AbsoluteFill style={{background: '#000', opacity: tween(t, 280.7, 281.2),
      transform: `translateY(${-up * 720}px)`}}>
      <Flash list={[[281.24, 'For Zuckerberg,'], [282.26, 'the early lawsuits'],
        [283.22, 'were only the beginning.'], [285.02, 'Facebook was growing.'],
        [286.42, 'Its influence'], [287.18, 'was spreading.'], [288.28, 'And the questions'],
        [289.06, 'surrounding it'], [289.78, 'were getting'], [290.16, 'much harder'],
        [290.84, 'to answer.']]} />
    </AbsoluteFill>
  );
};

const Thumb = () => {
  const t = useT();
  if (t < 292 || t > 301.8) return null;
  const rise = tween(t, 292.1, 294.2, 620, 0, Easing.bezier(0.1, 0.7, 0.15, 1));
  const leave = tween(t, 301, 301.7);
  const boxes: [number, string][] = [[2
