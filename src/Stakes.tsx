import React from 'react';
import {AbsoluteFill, Easing, Img, staticFile} from 'remotion';
import {cue, FPS, GRID, OUT, tween, useT} from './Origin';
import {Line, Smoke} from './theme';

const C = {
  worth: cue(/worth/i, 241, 242.8),
  stakes: cue(/stakes/i, 244.5, 245.4),
  friends: cue(/friendships/i, 245.5, 247),
  dis: cue(/disagreements/i, 248, 249.12),
  person: cue(/and/i, 250.9, 251.2),
};
const TEAR = C.friends - 0.7;
const TEAR_LEN = 1.8;
const src = (f: string) => staticFile(`images/${f}`);

// Paper movement measured from the filmed tear, one [shift, lean] per frame
const L = [[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[-10,.161],[-24,.179],[-32,.111],[-23,.067],[-23,.059],[-22,.051],[-26,.057],[-28,.057],[-27,.055],[-25,.051],[-26,.053],[-26,.052],[-25,.039],[-55,.03],[-28,.045],[-30,.047],[-30,.047],[-30,.047],[-72,.026],[-121,.022],[-192,.035],[-243,.041],[-303,.052],[-361,.055],[-420,.062],[-477,.07],[-548,.089],[-594,.097],[-638,.105]];
const R = [[0,0],[0,0],[0,0],[0,0],[0,0],[29,-.406],[30,-.289],[34,-.156],[38,-.155],[39,-.12],[33,-.093],[32,-.077],[33,-.074],[36,-.074],[38,-.076],[37,-.074],[35,-.07],[36,-.071],[36,-.07],[29,-.056],[55,-.03],[39,-.064],[38,-.065],[38,-.064],[39,-.066],[81,-.059],[128,-.056],[199,-.071],[260,-.076],[331,-.07],[405,-.075],[470,-.086],[537,-.098],[616,-.125],[660,-.129],[651,-.064]];

const full: React.CSSProperties = {position: 'absolute', left: 0, top: 0, width: 1280, height: 720};

// A bank note built from joined strips so it bends like one sheet
const strip = (i: number, bend: number): React.ReactNode => {
  if (i === 14) return null;
  const face = (x: number, back: boolean) => (
    <div style={{position: 'absolute', left: 0, top: 0, width: 31, height: 180,
      overflow: 'hidden', backfaceVisibility: 'hidden',
      transform: back ? 'rotateY(180deg)' : undefined}}>
      <Img src={src('money.png')} style={{position: 'absolute', left: -x, top: 0,
        width: 420, height: 180, maxWidth: 'none'}} />
    </div>
  );
  return (
    <div style={{position: 'absolute', left: i === 0 ? 0 : 30, top: 0, width: 30, height: 180,
      transformOrigin: '0 50%', transformStyle: 'preserve-3d',
      transform: `rotateY(${(i === 0 ? -6.5 : 1) * bend}deg)`}}>
      {face(i * 30, false)}
      {face((13 - i) * 30, true)}
      {strip(i + 1, bend)}
    </div>
  );
};

const Money = () => {
  const t = useT();
  const grow = tween(t, 240.1, 241.4, 0, 1, OUT) * (1 + (t - 240) * 0.025);
  const apart = tween(t, C.worth - 0.3, C.worth + 0.8);
  const cross = tween(t, C.stakes - 0.8, C.stakes + 0.5);
  const mid = Math.sin(cross * Math.PI);
  return (
    <div style={{...full, perspective: 1100}}>
      {[-1, 1].map((d) => {
        const x = d * (60 * (1 - apart) + 475 * apart) * (1 - 2 * cross);
        const scale = grow * (1 - 0.28 * apart * (1 - mid) + 1.7 * mid);
        const spin = (1 - grow) * d * 720 + cross * d * 360;
        const bend = 3.5 * Math.sin(t * 3 + d * 1.5);
        return (
          <div key={d} style={{position: 'absolute', left: 430, top: 270, width: 420, height: 180,
            transformStyle: 'preserve-3d',
            transform: `translate(${x}px,${d * 40 * (1 - apart) + d * 70 * mid}px) ` +
              `scale3d(${scale},${scale},${scale}) rotateY(${spin}deg) rotate(${-d * 8 * (1 - mid)}deg)`}}>
            {strip(0, bend)}
          </div>
        );
      })}
    </div>
  );
};

const Tear = () => {
  const t = useT();
  const f = Math.max(0, Math.min(35, Math.floor(((t - TEAR) / TEAR_LEN) * 36)));
  const torn = t >= TEAR;
  const done = t >= TEAR + TEAR_LEN;
  const pos = `${(f % 6) * 20}% ${Math.floor(f / 6) * 20}%`;
  return (
    <>
      {/* loads the tear images before they are needed */}
      <div style={{opacity: 0}}>
        {['tear_left', 'tear_right', 'tear_shade'].map((n) => (
          <Img key={n} src={src(`${n}.webp`)} style={{position: 'absolute', width: 1, height: 1}} />
        ))}
      </div>
      {!torn && <Money />}
      {torn && !done && (
        <>
          {[{img: 'tear_left', m: L[f]}, {img: 'tear_right', m: R[f]}].map(({img, m}) => {
            const url = `url(${src(`${img}.webp`)})`;
            return (
              <div key={img} style={{...full, background: GRID, WebkitMaskImage: url,
                maskImage: url, WebkitMaskSize: '600% 600%', maskSize: '600% 600%',
                WebkitMaskPosition: pos, maskPosition: pos}}>
                <div style={{...full, transformOrigin: '0 0',
                  transform: `matrix(1,0,${m[1]},1,${m[0]},0)`}}>
                  <div style={{...full, background: GRID}} />
                  <Money />
                </div>
              </div>
            );
          })}
          <div style={{...full, overflow: 'hidden'}}>
            <Img src={src('tear_shade.webp')} style={{position: 'absolute', maxWidth: 'none',
              width: 7680, height: 4320, left: -(f % 6) * 1280,
              top: -Math.floor(f / 6) * 720}} />
          </div>
        </>
      )}
    </>
  );
};

const Under = () => {
  const t = useT();
  const first = tween(t, C.dis - 0.5, C.dis - 0.1, 1, 0);
  const second = tween(t, C.dis - 0.1, C.dis + 0.3) * tween(t, C.person - 0.3, C.person, 1, 0);
  const news = tween(t, C.person - 0.3, C.person + 0.2);
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      {[{at: C.dis - 1.6, o: first, s: 'Friendships can *collapse*'},
        {at: C.dis - 0.1, o: second, s: 'Disputes become *lawsuits*'}].map((l) => l.o > 0 && t >= l.at && (
        <AbsoluteFill key={l.s} style={{opacity: l.o}}>
          <Smoke at={l.at} />
          <AbsoluteFill style={{justifyContent: 'center', transform:
            `translateY(${(1 - tween(t, l.at, l.at + 1.2, 0, 1, OUT)) * 160}px) scale(${1 + (t - l.at) * 0.03})`}}>
            <Line text={l.s} at={l.at} dark />
          </AbsoluteFill>
        </AbsoluteFill>
      ))}
      <AbsoluteFill style={{opacity: news}}>
        {Array.from({length: 14}, (_, i) => {
          const dur = 2.1 + (i % 5) * 0.25;
          const p = ((t / dur + i * 0.37) % 1);
          return (
            <Img key={i} src={src(`news${i % 2}.webp`)} style={{position: 'absolute',
              left: (i % 7) * 190 - 70 + ((i * 53) % 90), top: -520 + p * 1620,
              width: 170 + ((i * 67) % 160),
              transform: `rotate(${((i * 29) % 70) - 35 + p * (i % 2 ? 60 : -60)}deg)`}} />
          );
        })}
        <AbsoluteFill style={{background: 'rgba(0,0,0,.5)'}} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Stakes = () => {
  const t = useT();
  // the whole screen slides up to hand over to the next section
  const leave = tween(t, 256.1, 256.7);
  return (
    <AbsoluteFill style={{transform: `translateY(${-leave * 720}px)`}}>
      {t >= TEAR && <Under />}
      {t < TEAR + TEAR_LEN && <Tear />}
    </AbsoluteFill>
  );
};
