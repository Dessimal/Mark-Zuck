import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile,
  useCurrentFrame, useVideoConfig} from 'remotion';

const VIDEO_START = 190.96; // same as START in Video.tsx
const HOLLYWOOD = 221.4;
const BENEATH = 226.34;
const WHO = 230.86;
const IDEA = 232.6;
const PRODUCT = 234.74;
const MILLIONS = 236.8;

const tween = (t: number, at: number, dur = 0.8) =>
  interpolate(t, [at, at + dur], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1)});

const line = 'rgba(255,255,255,.2)';
const grid =
  `linear-gradient(${line} 2px,transparent 2px) 0 60px/108px 120px,` +
  `linear-gradient(90deg,${line} 2px,transparent 2px) 0 0/108px 120px,` +
  'radial-gradient(ellipse 75% 80% at center,#d0d1d3 0%,#aeafb2 45%,#77787b 75%,#3b3c3f 100%)';

const abs = (left: number, top: number, more: React.CSSProperties = {}) =>
  ({position: 'absolute', left, top, ...more}) as React.CSSProperties;

export const Credit: React.FC = () => {
  const t = VIDEO_START + useCurrentFrame() / 30;
  const {width} = useVideoConfig();
  const film = tween(t, HOLLYWOOD, 1);
  const title = tween(t, HOLLYWOOD + 0.35, 1);
  const lift = tween(t, BENEATH, 1);
  const compare = tween(t, IDEA - 0.5, 0.7);
  const people = [
    {src: 'thinker', label: 'The idea?', at: IDEA, x: 80, fx: -700, fy: 0},
    {src: 'coder', label: 'The product?', at: PRODUCT, x: 850, fx: 700, fy: 0},
    {src: 'crowd', label: 'The millions?', at: MILLIONS, x: 465, fx: 0, fy: 700},
  ];

  return (
    <div style={{width: 1280, height: 720, position: 'relative', overflow: 'hidden',
      background: '#000', transform: `scale(${width / 1280})`,
      transformOrigin: '0 0', fontFamily: 'sans-serif', color: '#111'}}>

      {'Who deserves the credit?'.split(' ').map((w, i) => {
        const p = tween(t, WHO + i * 0.18, 0.5);
        return (
          <span key={w} style={abs([200, 355, 670, 800][i], 310, {color: '#fff',
            fontSize: 76, fontWeight: 900, opacity: p,
            transform: `translateY(${(1 - p) * 80}px)`})}>{w}</span>
        );
      })}

      <AbsoluteFill style={{background: grid, transform: `translateY(${-lift * 760}px)`}}>
        <Img src={staticFile('images/film.png')} style={abs(60, 200, {width: 480,
          borderRadius: 24, boxShadow: '0 30px 45px rgba(0,0,0,.35)',
          transform: `translateX(${(1 - film) * -700}px)`})} />
        <div style={abs(600, 235, {width: 620, opacity: title,
          transform: `translateX(${(1 - title) * 90}px)`})}>
          <div style={{fontSize: 26, letterSpacing: 6, fontWeight: 700}}>
            HOLLYWOOD’S VERSION
          </div>
          <div style={{fontSize: 80, lineHeight: 1.05, fontWeight: 900, margin: '20px 0'}}>
            The Social Network
          </div>
          <div style={{fontSize: 30}}>2010 · Directed by David Fincher</div>
        </div>
      </AbsoluteFill>

      <AbsoluteFill style={{background: grid, transform: `translateY(${(1 - compare) * 720}px)`}}>
        {people.map((p) => {
          const a = tween(t, p.at - 0.2, 0.8);
          return (
            <div key={p.src} style={abs(p.x, 100, {width: 350, opacity: a,
              textAlign: 'center',
              transform: `translate(${(1 - a) * p.fx}px,${(1 - a) * p.fy}px)`})}>
              <Img src={staticFile(`images/${p.src}.png`)} style={{width: 350,
                height: 430, objectFit: 'contain', objectPosition: 'bottom'}} />
              <div style={{fontSize: 36, fontWeight: 800, marginTop: 20}}>{p.label}</div>
            </div>
          );
        })}
      </AbsoluteFill>
    </div>
  );
};
