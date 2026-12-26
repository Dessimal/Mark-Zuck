import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, spring, staticFile,
  useCurrentFrame, useVideoConfig} from 'remotion';
import captions from './captions.json';

const FPS = 30;
const START = 190.96; // voiceover time (s) where this section begins
const END = 219.86;
export const ORIGIN_FRAMES = Math.round((END - START) * FPS);

// Voiceover time of the first word matching `re` after `after`
const cue = (re: RegExp, after: number, fallback: number): number => {
  const w = captions.find((c) => c.startMs >= after * 1000 && re.test(c.text));
  return w && w.startMs / 1000 < after + 14 ? w.startMs / 1000 : fallback;
};

const CUE = {
  split: 193.46,
  cameron: cue(/cameron/i, 193.4, 196),
  tyler: cue(/tyler/i, 193.4, 197.5),
  divya: cue(/divya/i, 193.4, 199),
  harvard: cue(/connection/i, 199, 202.5) - 0.4,
  connectU: cue(/connect\s?u/i, 201, 204.4),
  allege: 206.14,
  dispute: 213.04,
  lawsuit: 215.16,
  settle: cue(/settlement/i, 216, 218.6),
};

const IO = Easing.bezier(0.65, 0, 0.35, 1);
const OUT = Easing.bezier(0.16, 1, 0.3, 1);
const tween = (t: number, a: number, b: number, from = 0, to = 1, easing = IO) =>
  interpolate(t, [a, b], [from, to], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});

const useT = () => START + useCurrentFrame() / FPS;
const pop = (t: number, at: number, damping = 10) =>
  spring({frame: (t - at) * FPS, fps: FPS, config: {damping, stiffness: 140}});

const Box: React.FC<{x: number; y: number; w: number; h: number; children?: React.ReactNode;
  style?: React.CSSProperties}> = ({x, y, w, h, children, style}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    textAlign: 'center', ...style}}>{children}</div>
);
const Pic: React.FC<{name: string; style: React.CSSProperties}> = ({name, style}) => (
  <Img src={staticFile(`images/${name}.png`)} style={{position: 'absolute', ...style}} />
);

const line = 'rgba(255,255,255,.2)';
const Backdrop = () => (
  <AbsoluteFill style={{background:
    `linear-gradient(${line} 2px,transparent 2px) 0 60px/108px 120px,` +
    `linear-gradient(90deg,${line} 2px,transparent 2px) 0 0/108px 120px,` +
    'radial-gradient(ellipse 75% 80% at center,#d0d1d3 0%,#aeafb2 45%,#77787b 75%,#3b3c3f 100%)'}} />
);

// 1. Tile slides in, then rushes the camera
const Tile = () => {
  const t = useT();
  if (t > CUE.split + 0.15) return null;
  const x = (1 - pop(t, START, 13)) * -900;
  const rush = tween(t, CUE.split - 0.4, CUE.split + 0.1, 1, 1.6, Easing.in(Easing.cubic));
  const sweep = tween(t, START + 0.5, START + 1.5, -300, 500);
  return (
    <Box x={490} y={210} w={300} h={300} style={{transform: `translateX(${x}px) scale(${rush})`,
      filter: 'drop-shadow(0 40px 40px rgba(0,0,0,.4))'}}>
      <Pic name="tile" style={{width: 300}} />
      <Pic name="facebook-logo" style={{width: 170}} />
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden', borderRadius: 40}}>
        <div style={{position: 'absolute', left: sweep, top: -20, width: 80, height: 340,
          transform: 'skewX(-20deg)', background:
          'linear-gradient(90deg,transparent,rgba(255,255,255,.8),transparent)'}} />
      </div>
    </Box>
  );
};

// 2. Liquid split into three, snap back, flip to ConnectU, zoom out
const Split = () => {
  const t = useT();
  if (t < CUE.split || t > CUE.allege) return null;
  const open = tween(t, CUE.split, CUE.split + 0.9);
  const join = pop(t, CUE.harvard, 8);
  const flip = tween(t, CUE.connectU - 0.3, CUE.connectU + 0.6, 0, 360);
  const zoom = tween(t, CUE.allege - 0.4, CUE.allege, 1, 0.3, Easing.in(Easing.cubic));
  const names = ['Cameron Winklevoss', 'Tyler Winklevoss', 'Divya Narendra'];
  const times = [CUE.cameron, CUE.tyler, CUE.divya];
  const mix = (a: number, b: number) => a + (b - a) * join;
  const rects = names.map((_, i) => ({
    x: mix(400 + 160 * i + (130 + 360 * i - 400 - 160 * i) * open, 280 + 240 * i),
    y: mix(120 + 90 * open, 170),
    w: mix(161 + 139 * open, 241),
    h: mix(480 - 180 * open, 380),
    r: mix(4 + 36 * open, 6),
  }));
  return (
    <AbsoluteFill style={{transform: `scale(${zoom}) perspective(1400px) rotateY(${flip}deg)`}}>
      <AbsoluteFill style={{filter: 'drop-shadow(0 30px 30px rgba(0,0,0,.35))'}}>
        <AbsoluteFill style={{filter: 'url(#goo)'}}>
          {rects.map((r, i) => (
            <Box key={i} x={r.x} y={r.y} w={r.w} h={r.h}
              style={{background: '#111', borderRadius: r.r}} />
          ))}
        </AbsoluteFill>
      </AbsoluteFill>
      {join < 0.05 && rects.map((r, i) => {
        const f = tween(t, times[i] - 0.15, times[i] + 0.25);
        return (
          <Box key={i} {...r} style={{color: '#fff', opacity: open,
            fontSize: f < 0.5 ? 160 : 30, fontWeight: 800,
            transform: `scaleX(${Math.abs(1 - 2 * f)})`}}>
            {f < 0.5 ? '?' : names[i]}
          </Box>
        );
      })}
      <Box x={280} y={170} w={720} h={380} style={{color: '#fff', fontSize: 64, fontWeight: 800,
        opacity: tween(t, CUE.harvard + 0.15, CUE.harvard + 0.4)}}>
        {flip < 90 ? 'HarvardConnection' : 'ConnectU'}
      </Box>
    </AbsoluteFill>
  );
};

// 3. Overhead accusation, then the dispute line
const Allege = () => {
  const t = useT();
  if (t < CUE.allege || t > CUE.lawsuit) return null;
  const zoom = tween(t, CUE.allege, CUE.allege + 1.2, 3, 1.05, OUT) -
    tween(t, CUE.allege + 1.2, CUE.dispute, 0, 0.1, Easing.linear);
  const figures = [
    {n: 'hoodie', x: 640, y: 360, w: 180, rot: 0},
    {n: 'pointer', x: 640, y: 140, w: 120, rot: 180},
    {n: 'pointer', x: 350, y: 540, w: 120, rot: 60},
    {n: 'pointer', x: 930, y: 540, w: 120, rot: -60},
  ];
  const words = 'Zuckerberg disputed their claims.'.split(' ');
  const exit = tween(t, CUE.lawsuit - 0.35, CUE.lawsuit, 0, -1280, Easing.in(Easing.cubic));
  return (
    <AbsoluteFill style={{transform: `translateX(${exit}px)`}}>
      <AbsoluteFill style={{transform: `scale(${zoom})`}}>
        {figures.map((f, i) => (
          <Box key={i} x={f.x - 200} y={f.y - 200} w={400} h={400}>
            <Pic name={f.n} style={{width: f.w, transform: `rotate(${f.rot}deg)`,
              filter: 'drop-shadow(12px 18px 14px rgba(0,0,0,.3))'}} />
          </Box>
        ))}
      </AbsoluteFill>
      <div style={{position: 'absolute', left: 40, top: 36, padding: '10px 20px',
        background: '#111', color: '#fff', fontSize: 28}}>THEIR ALLEGATION</div>
      <AbsoluteFill style={{background: '#111',
        opacity: tween(t, CUE.dispute - 0.3, CUE.dispute, 0, 0.75)}} />
      <Box x={0} y={300} w={1280} h={120} style={{gap: 18, color: '#fff', fontSize: 56,
        fontWeight: 800}}>
        {words.map((w, i) => {
          const p = pop(t, CUE.dispute + i * 0.22);
          return <span key={w} style={{opacity: Math.min(1, p),
            transform: `translateY(${(1 - p) * 80}px)`}}>{w}</span>;
        })}
      </Box>
    </AbsoluteFill>
  );
};

// 4. Tug-of-war, gavel, settlement
const Lawsuit = () => {
  const t = useT();
  if (t < CUE.lawsuit - 0.35) return null;
  const enter = tween(t, CUE.lawsuit - 0.35, CUE.lawsuit + 0.15, 1280, 0, OUT);
  const hit = CUE.settle;
  const tension = tween(t, CUE.lawsuit + 0.3, hit, 0, 1, Easing.in(Easing.quad));
  const release = pop(t, hit, 7);
  const stretch = tension * (1 - release);
  const shake = t < hit ? Math.sin(t * 70) * 16 * tension : 0;
  const swing = tween(t, hit - 0.35, hit, 70, 0, Easing.in(Easing.cubic));
  const stamp = pop(t, hit + 0.2, 12);
  return (
    <AbsoluteFill style={{transform: `translateX(${enter}px)`}}>
      <AbsoluteFill style={{transform: `translateX(${shake}px)`}}>
        <div style={{position: 'absolute', left: 320, top: 397, width: 710, height: 6,
          background: '#666'}} />
        <Pic name="tile" style={{left: 100, top: 290, width: 220}} />
        <Pic name="facebook-logo" style={{left: 150, top: 340, width: 120}} />
        {[0, 1, 2].map((i) => (
          <Pic key={i} name="tile" style={{left: 1030, top: 200 + i * 140, width: 120,
            filter: 'brightness(.14)'}} />
        ))}
        <Pic name="bulb" style={{left: 585, top: 300, width: 110,
          transform: `scale(${1 + 1.6 * stretch}, ${1 - 0.45 * stretch})`,
          filter: 'drop-shadow(0 0 30px rgba(255,190,50,.9))'}} />
        {t > hit - 0.4 && t < hit + 0.5 && (
          <Pic name="gavel" style={{left: 590, top: 230, width: 460,
            transformOrigin: '97% 50%', transform: `rotate(${swing}deg)`}} />
        )}
      </AbsoluteFill>
      <Box x={0} y={50} w={1280} h={100} style={{fontSize: 90, fontWeight: 800}}>
        {Math.round(2004 + 4 * tension)}
      </Box>
      <Box x={320} y={520} w={640} h={130} style={{border: '10px solid #b3261e',
        borderRadius: 16, color: '#b3261e', fontSize: 66, fontWeight: 900,
        opacity: Math.min(1, stamp), transform: `scale(${3 - 2 * stamp}) rotate(-8deg)`}}>
        SETTLED · 2008
      </Box>
    </AbsoluteFill>
  );
};

export const Origin: React.FC = () => {
  const {width} = useVideoConfig();
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <div style={{width: 1280, height: 720, position: 'relative', overflow: 'hidden',
        transform: `scale(${width / 1280})`, transformOrigin: '0 0',
        fontFamily: 'sans-serif', color: '#111'}}>
        <svg width="0" height="0">
          <filter id="goo" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation="14" />
            <feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 26 -12" />
          </filter>
        </svg>
        <Backdrop />
        <Tile />
        <Split />
        <Allege />
        <Lawsuit />
      </div>
    </AbsoluteFill>
  );
};
