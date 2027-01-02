import React from 'react';
import {continueRender, delayRender, staticFile} from 'remotion';
import {tween, useT} from './Origin';

// COLOURS: change them here only
export const YELLOW = '#FDCA40';
export const RED = '#DF2935';
export const BLACK = '#080708';
export const ON_BLACK = '#E6E8E6'; // plain words on black screens (black would be invisible)
export const FONT = 'AntonLocal, Impact, sans-serif';

// public/fonts/Anton-Regular.ttf (Impact is the fallback if it is missing)
if (typeof document !== 'undefined' && 'FontFace' in window) {
  const handle = delayRender('font');
  new FontFace('AntonLocal', `url(${staticFile('fonts/Anton-Regular.ttf')})`).load()
    .then((f) => (document.fonts as any).add(f))
    .catch(() => undefined)
    .then(() => continueRender(handle));
}

// capitals, no punctuation
export const clean = (s: string) =>
  s.replace(/&/g, 'and').replace(/[-–—]/g, ' ').replace(/[.,!?;:'"’‘“”()·]/g, '').toUpperCase();

// ONE line of text. Wrap words in *stars* for yellow emphasis with a hand drawn underline
export const Line = ({text, at, dark, size = 110}:
  {text: string; at: number; dark?: boolean; size?: number}) => {
  const t = useT();
  const parts = text.split('*').map((s, i) => ({s: clean(s), em: i % 2 === 1}));
  const length = parts.reduce((n, p) => n + p.s.length, 0);
  const fontSize = Math.min(size, 1120 / (Math.max(1, length) * 0.52));
  const draw = tween(t, at + 0.15, at + 0.65);
  return (
    <div style={{whiteSpace: 'nowrap', fontFamily: FONT, fontSize, lineHeight: 1.3,
      color: dark ? ON_BLACK : BLACK, textAlign: 'center'}}>
      {parts.map((p, i) => !p.em ? <span key={i} style={{whiteSpace: 'pre'}}>{p.s}</span> : (
        <span key={i} style={{whiteSpace: 'pre', position: 'relative', display: 'inline-block',
          color: dark ? YELLOW : BLACK}}>
          {!dark && <span style={{position: 'absolute', left: -8, top: '8%', height: '84%',
            width: `calc(${draw * 100}% + ${draw * 16}px)`, background: YELLOW,
            transform: 'rotate(-1.2deg)'}} />}
          <span style={{position: 'relative'}}>{p.s}</span>
          <svg viewBox="0 0 200 30" preserveAspectRatio="none" style={{position: 'absolute',
            left: 0, bottom: -fontSize * 0.16, width: '100%', height: fontSize * 0.24,
            overflow: 'visible'}}>
            <path d="M3 18 C45 8 110 6 197 12 C140 16 80 20 40 27" fill="none" stroke={YELLOW}
              strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray="1 1"
              strokeDashoffset={1 - draw} />
          </svg>
        </span>
      ))}
    </div>
  );
};

// soft smoke that rolls across a line on black screens
export const Smoke = ({at}: {at: number}) => {
  const t = useT();
  const age = Math.max(0, t - at + 0.25);
  return (
    <>
      {Array.from({length: 9}, (_, i) => {
        const size = 240 + ((i * 97) % 200) + age * 60;
        const x = 180 + i * 115 + Math.sin(age * 0.9 + i) * 50 + (i - 4) * age * 14;
        const y = 380 - age * (22 + (i % 3) * 12) + Math.cos(i * 2.1) * 40;
        const o = tween(age, 0, 0.35, 0, 0.34) * tween(age, 0.5, 2.6, 1, 0.3);
        return (
          <div key={i} style={{position: 'absolute', left: x - size / 2, top: y - size * 0.35,
            width: size, height: size * 0.7, opacity: o, mixBlendMode: 'screen',
            background: 'radial-gradient(closest-side, rgba(190,190,190,.9), rgba(150,150,150,0))'}} />
        );
      })}
    </>
  );
};

// yellow hand drawn marks
const PATHS = {
  circle: ['M150 18 C60 10 14 70 20 150 C28 240 110 286 180 270 C260 252 290 170 270 100 C250 40 190 8 110 30'],
  burst: ['M40 60 L80 95', 'M150 15 L150 70', 'M262 58 L222 96', 'M25 165 L75 165', 'M278 165 L228 165'],
  arrow: ['M20 40 C110 30 200 90 215 210', 'M170 180 L216 214 L246 166'],
};
export type DoodleKind = keyof typeof PATHS;
export const Doodle = ({kind, at, x, y, s = 300}:
  {kind: DoodleKind; at: number; x: number; y: number; s?: number}) => {
  const t = useT();
  const boil = Math.floor(t * 8) % 2 ? 1.2 : -1.2; // keeps the line alive
  return (
    <svg viewBox="0 0 300 300" width={s} height={s} style={{position: 'absolute',
      left: x - s / 2, top: y - s / 2, overflow: 'visible', transform: `rotate(${boil}deg)`}}>
      {PATHS[kind].map((d, i) => (
        <path key={i} d={d} fill="none" stroke={YELLOW} strokeWidth={9} strokeLinecap="round"
          pathLength={1} strokeDasharray="1 1"
          strokeDashoffset={1 - tween(t, at + 0.3 + i * 0.08, at + 0.8 + i * 0.08)} />
      ))}
    </svg>
  );
};
