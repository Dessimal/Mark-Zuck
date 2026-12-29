import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, spring, staticFile,
  useCurrentFrame} from 'remotion';
import captions from './captions.json';

export const FPS = 30;
export const VIDEO_START = 190.96;
export const useT = () => VIDEO_START + useCurrentFrame() / FPS;

export const IO = Easing.bezier(0.65, 0, 0.35, 1);
export const OUT = Easing.bezier(0.16, 1, 0.3, 1);
export const tween = (t: number, a: number, b: number, from = 0, to = 1, easing = IO) =>
  interpolate(t, [a, b], [from, to], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});

// Time the voice says a word
export const cue = (re: RegExp, after: number, fallback: number): number => {
  const w = captions.find((c) => c.startMs >= after * 1000 && re.test(c.text));
  return w && w.startMs / 1000 < after + 14 ? w.startMs / 1000 : fallback;
};
export const between = (a: number, b: number) =>
  captions.filter((c) => c.startMs >= a * 1000 && c.startMs < b * 1000);

const line = 'rgba(255,255,255,.2)';
export const GRID =
  `linear-gradient(${line} 2px,transparent 2px) 0 60px/108px 120px,` +
  `linear-gradient(90deg,${line} 2px,transparent 2px) 0 0/108px 120px,` +
  'radial-gradient(ellipse 75% 80% at center,#d0d1d3 0%,#aeafb2 45%,#77787b 75%,#3b3c3f 100%)';

export const Pic: React.FC<{name: string; style: React.CSSProperties}> = ({name, style}) => (
  <Img src={staticFile(`images/${name}.png`)} style={style} />
);

const HIDE_LEGS = true; // set to false after uploading true top-down images

const C = {
  before: cue(/before/i, 193, 193.46),
  split: cue(/harvard/i, 195.5, 196.56),
  cameron: cue(/cameron/i, 193.4, 197.14),
  tyler: cue(/tyler/i, 193.4, 198.54),
  divya: cue(/divya/i, 193.4, 199.54),
  harvard: cue(/harvard/i, 201, 202.66),
  known: cue(/known/i, 202, 204.24),
  connectU: cue(/connect\s?u/i, 201, 204.72),
  allege: cue(/they/i, 205.5, 206.14),
  dispute: cue(/zuckerberg/i, 212.5, 213.04),
  lawsuit: cue(/dispute/i, 214.6, 215.16),
  settle: cue(/settlement/i, 216, 218.6),
};

const abs = (x: number, y: number, w: number, h: number): React.CSSProperties => ({
  position: 'absolute', left: x, top: y, width: w, height: h,
  display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center'});

const Block = () => {
  const t = useT();
  if (t > C.allege + 0.4) return null;
  const rise = tween(t, VIDEO_START, C.before + 1.2, 620, 0, Easing.bezier(0.1, 0.6, 0.2, 1));
  const zoomIn = tween(t, C.before, C.split + 0.5, 1, 1.3, Easing.bezier(0.4, 0, 0.6, 1));
  const pullBack = tween(t, C.split, C.split + 0.8, 0, 0.3) -
    tween(t, C.split + 0.8, C.connectU, 0, 0.08, Easing.linear);
  const zoomOut = tween(t, C.connectU + 0.6, C.allege + 0.4, 0, 0.55);
  const fade = tween(t, C.allege - 0.3, C.allege + 0.4, 1, 0);
  const open = tween(t, C.split, C.split + 0.6);
  const join = tween(t, C.harvard - 0.45, C.harvard + 0.05);
  const spin = tween(t, C.known, C.known + 0.8, 0, 180);
  const people = [
    {img: 'cameron', name: 'Cameron Winklevoss', at: C.cameron},
    {img: 'tyler', name: 'Tyler Winklevoss', at: C.tyler},
    {img: 'divya', name: 'Divya Narendra', at: C.divya},
  ];
  const mix = (a: number, b: number, p: number) => a + (b - a) * p;
  const card = join >= 1;
  const gooey = t < C.split + 0.7 || join > 0;
  const face: React.CSSProperties = {...abs(0, 0, 720, 380), background: '#111',
    borderRadius: 30, color: '#fff', fontSize: 64, fontWeight: 900,
    backfaceVisibility: 'hidden'};

  return (
    <AbsoluteFill style={{opacity: fade,
      transform: `translateY(${rise}px) scale(${zoomIn - pullBack - zoomOut})`,
      filter: 'drop-shadow(0 30px 30px rgba(0,0,0,.35))'}}>
      {t < C.split && (
        <div style={abs(460, 180, 360, 360)}>
          <Pic name="tile" style={{position: 'absolute', width: 360}} />
          <Pic name="facebook-logo" style={{position: 'absolute', width: 200}} />
        </div>
      )}
      {t >= C.split && !card && (
        <>
          <AbsoluteFill style={{filter: gooey ? 'url(#goo)' : undefined}}>
            {people.map((p, i) => (
              <div key={p.img} style={{
                ...abs(mix(mix(460 + 120 * i, 130 + 360 * i, open), 280 + 240 * i, join),
                  mix(mix(180, 210, open), 170, join),
                  mix(mix(121, 300, open), 241, join),
                  mix(mix(360, 300, open), 380, join)),
                background: '#111', borderRadius: 30}} />
            ))}
          </AbsoluteFill>
          {join < 0.15 && people.map((p, i) => {
            const f = tween(t, p.at - 0.2, p.at + 0.2);
            return (
              <div key={p.img} style={{...abs(130 + 360 * i, 210, 300, 300),
                color: '#fff', fontSize: 170, fontWeight: 900,
                borderRadius: 30, overflow: 'hidden',
                opacity: open * (1 - join / 0.15),
                transform: `scaleX(${Math.abs(1 - 2 * f)})`}}>
                {f < 0.5 ? '?' : (
                  <>
                    <Pic name={p.img} style={{width: 300, height: 300}} />
                    <div style={{position: 'absolute', bottom: 0, width: '100%',
                      padding: '8px 0', fontSize: 26, background: 'rgba(0,0,0,.75)'}}>
                      {p.name}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </>
      )}
      {card && (
        <div style={{...abs(280, 170, 720, 380), perspective: 1400}}>
          <div style={{position: 'relative', width: 720, height: 380,
            transformStyle: 'preserve-3d', transform: `rotateY(${spin}deg)`}}>
            <div style={face}>HarvardConnection</div>
            <div style={{...face, transform: 'rotateY(180deg)'}}>ConnectU</div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

const Accuse = () => {
  const t = useT();
  if (t < C.allege - 0.5 || t >= C.lawsuit) return null;
  const scale = tween(t, C.allege - 0.5, C.allege + 1, 2.4, 1.08, OUT) -
    tween(t, C.allege + 1, C.lawsuit, 0, 0.08);
  const room = tween(t, C.dispute - 0.4, C.dispute + 0.2);
  const figures = [
    {n: 'hoodie', x: 640, y: 370, w: 210, r: 0},
    {n: 'pointer', x: 640, y: 100, w: 140, r: 180},
    {n: 'pointer', x: 330, y: 570, w: 140, r: 60},
    {n: 'pointer', x: 950, y: 570, w: 140, r: -60},
  ];
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{transform:
        `translateY(${-55 * room}px) scale(${scale * (1 - 0.22 * room)})`}}>
        {figures.map((f, i) => (
          <div key={i} style={abs(f.x - 250, f.y - 250, 500, 500)}>
            <Pic name={f.n} style={{width: f.w, transform: `rotate(${f.r}deg)`}} />
          </div>
        ))}
      </AbsoluteFill>
      <div style={{...abs(0, 605, 1280, 90), gap: 14, fontSize: 52, fontWeight: 900}}>
        {between(C.dispute - 0.1, C.lawsuit - 0.2).map((w) => {
          const p = tween(t, w.startMs / 1000, w.startMs / 1000 + 0.3, 0, 1, OUT);
          return (
            <span key={w.startMs} style={{opacity: p,
              transform: `translateY(${(1 - p) * 40}px)`}}>{w.text.trim()}</span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};


const Lawsuit = () => {
  const t = useT();
  if (t < C.lawsuit || t > 220.2) return null;
  const hot = t < C.settle;
  const span = C.settle - C.lawsuit;
  const u = Math.min(t - C.lawsuit, span);
  const build = (u / span) ** 2;
  const phase = 14 * u + (41 * u * u) / (2 * span);
  const amp = 28 * build;
  const shake = `translate(${Math.sin(phase) * amp}px,${Math.cos(phase * 0.77) * amp * 0.6}px) ` +
    `rotate(${Math.sin(phase * 0.64) * amp * 0.12}deg)`;
  const red = hot ? 0.08 + 0.37 * build : tween(t, C.settle, C.settle + 0.4, 0.45, 0);
  const word = between(C.lawsuit - 0.05, C.settle - 0.05)
    .filter((w) => w.startMs / 1000 <= t).pop();
  const pop = word ? tween(t, word.startMs / 1000, word.startMs / 1000 + 0.3, 1.25, 1, OUT) : 1;
  // frame 18 of the sheet is the impact
  const frame = Math.floor((t - (C.settle - 18 / FPS)) * FPS);
  const showStamp = frame >= 0 && frame < 40;
  const exit = tween(t, 219.8, 220.2, 0, -1300);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: '#c40000', opacity: red}} />
      {hot && word && (
        <div style={{...abs(0, 260, 1280, 200), fontSize: 130, fontWeight: 900,
          transform: `${shake} scale(${pop})`}}>{word.text.trim()}</div>
      )}
      {!hot && (
        <div style={{...abs(240, 240, 800, 240), border: '16px solid #a81812',
          borderRadius: 24, color: '#a81812', fontSize: 150, fontWeight: 900,
          transform: `translateX(${exit}px) rotate(-8deg)`}}>
          SETTLED
        </div>
      )}
      {/* always mounted so the image is loaded before the stamp drops */}
      <div style={{position: 'absolute', left: 271, top: 0, width: 741, height: 530,
        overflow: 'hidden', opacity: showStamp ? 1 : 0,
        transformOrigin: '369px 340px', transform: 'translateY(20px) scale(1.85)',
        filter: 'drop-shadow(0 18px 14px rgba(0,0,0,.4))'}}>
        <Img src={staticFile('images/stamp.webp')}
          style={{position: 'absolute', width: 5928, height: 2650, maxWidth: 'none',
            left: -741 * (Math.max(0, frame) % 8),
            top: -530 * Math.floor(Math.min(39, Math.max(0, frame)) / 8)}} />
      </div>
    </AbsoluteFill>
  );
};

    
export const Origin = () => (
  <AbsoluteFill>
    <Block />
    <Accuse />
    <Lawsuit />
  </AbsoluteFill>
);
