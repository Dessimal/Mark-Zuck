import React from 'react';
import {AbsoluteFill, Easing, Img, staticFile} from 'remotion';
import {tween, useT} from './Origin';

export const A = Easing.bezier(0.08, 0.72, 0.12, 1); // fast start, long ease-out
export const B = Easing.bezier(0.82, 0, 0.18, 1);    // speed peaks in the middle
export const a = (t: number, at: number, d = 1.2) => tween(t, at, at + d, 0, 1, A);
export const b = (t: number, at: number, d = 0.9) => tween(t, at, at + d, 0, 1, B);

// Add an image's name here AFTER uploading it. Missing ones are skipped.
export const HAVE = ['gavel', 'money', 'crowd', 'news2', 'news3',
  'phone', 'lock', 'founder', 'shop', 'child', 'parent',
  'politician', 'advertiser', 'courthouse', 'teen', 'family'];

export const Art = ({name, x, y, w, h, style}: {name: string; x: number; y: number;
  w: number; h: number; style?: React.CSSProperties}) =>
  HAVE.includes(name) ? (
    <Img src={staticFile(`images/${name}.png`)} style={{position: 'absolute',
      left: x - w / 2, top: y - h / 2, width: w, height: h, objectFit: 'contain', ...style}} />
  ) : null;

export const Shot = ({from, to, dark, children}:
  {from: number; to: number; dark?: boolean; children: React.ReactNode}) => {
  const t = useT();
  if (t < from - 0.45 || t > to + 0.45) return null;
  const inn = a(t, from - 0.45);
  const out = b(t, to - 0.45);
  return (
    <AbsoluteFill>
      {dark && <AbsoluteFill style={{background: '#000',
        opacity: tween(t, from - 0.45, from) * tween(t, to, to + 0.45, 1, 0)}} />}
      <AbsoluteFill style={{color: dark ? '#fff' : '#111', opacity: 1 - out,
        transform: `translateY(${(1 - inn) * 720 - out * 720}px) ` +
          `scale(${1 + Math.max(0, t - from) * 0.005})`}}>
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// One short phrase at a time; the old one leaves as the new one arrives
export const Words = ({list, size = 68, y = 360}:
  {list: [number, string][]; size?: number; y?: number}) => {
  const t = useT();
  return (
    <>
      {list.map(([at, text], i) => {
        const next = list[i + 1]?.[0] ?? 99999;
        if (t < at - 0.1 || t > next + 0.5) return null;
        const inn = a(t, at - 0.1, 0.8);
        const out = b(t, next - 0.1, 0.5);
        return (
          <div key={at} style={{position: 'absolute', left: 0, width: 1280,
            top: y - size, textAlign: 'center', fontSize: size, fontWeight: 900,
            opacity: inn * (1 - out),
            transform: `translateY(${(1 - inn) * 80 - out * 80}px)`}}>{text}</div>
        );
      })}
    </>
  );
};
