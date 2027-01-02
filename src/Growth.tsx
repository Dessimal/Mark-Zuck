import React from 'react';
import {AbsoluteFill, Easing, Img, OffthreadVideo, Sequence, staticFile} from 'remotion';
import {FPS, OUT, tween, useT, VIDEO_START} from './Origin';

// Add each file's name (without extension) AFTER you upload it
const HAVE: string[] = ['family', 'shop', 'community'];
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
  const boxes: [number, string][] = [[295.58, 'Connect with friends'],
    [297.18, 'Share your life'], [298.5, 'Discover new people'], [300.34, 'Build communities']];
  return (
    <AbsoluteFill style={{transform: `translateY(${leave * 800}px)`}}>
      <div style={{position: 'absolute', left: 470, top: 170, width: 340, height: 420,
        zIndex: 2, transform: `translateY(${rise}px)`}}>
        {pic('thumb', {width: '100%', height: '100%', objectFit: 'contain'})}
      </div>
      {boxes.map(([at, text], i) => {
        const p = tween(t, at, at + 0.5, 0, 1, OUT);
        const a = Math.PI + (i * Math.PI) / 2 + (t - 295.58) * 0.6 - i * 0.25;
        const depth = Math.sin(a);
        return (
          <div key={text} style={{...center, position: 'absolute',
            left: 640 + Math.cos(a) * 440 - 150, top: 360 - depth * 220 - 55,
            width: 300, height: 110, borderRadius: 28, fontSize: 30,
            background: i % 2 ? '#1877f2' : '#fff', color: i % 2 ? '#fff' : '#1877f2',
            border: '3px solid #1877f2', boxShadow: '0 18px 30px rgba(0,0,0,.25)',
            zIndex: depth > 0 ? 1 : 3, opacity: p,
            transform: `scale(${p * (1 - depth * 0.12)})`}}>{text}</div>
        );
      })}
    </AbsoluteFill>
  );
};

const Value = () => {
  const t = useT();
  if (t < 301.3 || t > 313.8) return null;
  const cards: [string, number, number, string][] = [
    ['family', 305.5, 308, 'Connected across continents'],
    ['shop', 308, 310.2, 'Finding customers'],
    ['community', 310.2, 313.8, 'Organising around causes'],
  ];
  return (
    <AbsoluteFill>
      {t < 305.4 && (
        <Flash color="#111" list={[[301.34, 'For billions of users,'],
          [303.58, 'it delivered real value.']]} />
      )}
      {cards.map(([n, from, to, text]) => {
        if (t < from - 0.2 || t > to + 0.4) return null;
        const p = tween(t, from - 0.2, from + 0.6, 0, 1, OUT);
        const out = tween(t, to - 0.2, to + 0.4);
        return (
          <AbsoluteFill key={n} style={{transform: `translateX(${-out * 1300}px)`}}>
            <div style={{position: 'absolute', left: 80, top: 90, width: 640, height: 540,
              transform: `translateX(${(1 - p) * 1300}px)`}}>
              {pic(n, {width: '100%', height: '100%', objectFit: 'contain'})}
            </div>
            <div style={{position: 'absolute', left: 760, top: 270, width: 440, fontSize: 64,
              fontWeight: 900, opacity: p, transform: `translateY(${(1 - p) * 80}px)`}}>{text}</div>
          </AbsoluteFill>
        );
      })}
    </AbsoluteFill>
  );
};

const Business = () => {
  const t = useT();
  if (t < 313.4) return null;
  const clips: [string, number][] = [['stock1', 316.1], ['stock2', 322.7], ['stock3', 329.3]];
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: '#000', opacity: tween(t, 313.4, 313.9)}} />
      <AbsoluteFill style={{...center, color: '#fff', fontSize: 52,
        opacity: tween(t, 313.72, 314.6) * (1 - tween(t, 315.7, 316.1))}}>
        But there was another side to the business.
      </AbsoluteFill>
      {clips.map(([n, at]) => has(n) && (
        <Sequence key={n} from={Math.round((at - VIDEO_START) * FPS)}
          durationInFrames={Math.round(6.8 * FPS)}>
          <AbsoluteFill style={{opacity: tween(t, at, at + 0.4)}}>
            <OffthreadVideo muted src={staticFile(`videos/${n}.mp4`)}
              style={{width: '100%', height: '100%', objectFit: 'cover'}} />
          </AbsoluteFill>
        </Sequence>
      ))}
      {t >= 335.6 && (
        <AbsoluteFill style={{background: '#000', opacity: tween(t, 335.6, 336.1)}}>
          <Flash size={130} list={[[336.18, 'How'], [336.5, 'much'], [336.8, 'should'],
            [337.04, 'a'], [337.22, 'company'], [337.46, 'know'], [337.84, 'about'],
            [338.1, 'the'], [338.28, 'people'], [338.52, 'using'], [338.92, 'its'],
            [339.1, 'products?']]} />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

export const Growth = () => (
  <AbsoluteFill>
    <Crowd />
    <Opening />
    <Cliff />
    <Growing />
    <Thumb />
    <Value />
    <Business />
  </AbsoluteFill>
);
