import React from 'react';
import {AbsoluteFill, Easing, Img, staticFile} from 'remotion';
import {tween, useT} from './Origin';
import {Doodle, DoodleKind, Line, Smoke} from './theme';

export const A = Easing.bezier(0.08, 0.72, 0.12, 1); // fast start, long ease out
export const B = Easing.bezier(0.82, 0, 0.18, 1);    // speed peaks in the middle
export const a = (t: number, at: number, d = 1.4) => tween(t, at, at + d, 0, 1, A);
export const b = (t: number, at: number, d = 0.9) => tween(t, at, at + d, 0, 1, B);

// Add a name here AFTER uploading the file. Missing ones are skipped.
export const HAVE = ['gavel', 'money', 'crowd', 'news2', 'news3',
  'phone', 'lock', 'founder', 'shop', 'child', 'parent', 'politician',
  'advertiser', 'courthouse', 'teen', 'family', 'community',
  'mark', 'tower', 'woman', 'film', 'thinker', 'coder'];
export const has = (n: string) => HAVE.includes(n);

export type Beat = {
  at: number;
  dark?: boolean;        // black screen
  text?: string;         // one line, only when there is no image
  img?: string;          // image name: never gets text
  alt?: string;          // line to show if the image is not uploaded yet
  node?: (t: number) => React.ReactNode; // custom graphic
  w?: number; h?: number;
  doodle?: DoodleKind;
};

const DIRS = [[0, 1], [1, 0], [0, -1], [-1, 0]]; // bottom, right, top, left

// Beats push each other: fast in (curve A), keeps drifting, pushed out (curve B)
// while the next one is already arriving. Nothing ever stops.
export const Chain = ({beats, end}: {beats: Beat[]; end: number}) => {
  const t = useT();
  const list = beats
    .map((x) => (x.img && !has(x.img) ? {...x, img: undefined, text: x.alt} : x))
    .filter((x) => x.img || x.text || x.node);
  let cur = -1;
  list.forEach((x, i) => { if (t >= x.at - 0.25) cur = i; });
  if (cur < 0) return null;
  const now = list[cur].dark ? 1 : 0;
  const before = cur > 0 && list[cur - 1].dark ? 1 : 0;
  const black = before + (now - before) * tween(t, list[cur].at - 0.25, list[cur].at + 0.15);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: '#000', opacity: black}} />
      {list.map((x, i) => {
        const next = list[i + 1]?.at ?? end;
        if (t < x.at - 0.25 || t > next + 0.7) return null;
        const [dx, dy] = DIRS[i % 4];
        const [nx, ny] = DIRS[(i + 1) % 4];
        const inn = a(t, x.at - 0.25);
        const out = b(t, next - 0.3);
        const age = t - x.at;
        const move = (1 - inn) * 900;
        const isText = !!x.text && !x.img && !x.node;
        // text leaves quickly so only one line is ever readable
        const opacity = isText ? 1 - tween(t, next - 0.3, next - 0.12) : 1 - tween(out, 0.6, 1);
        const blur = isText && x.dark ? (1 - a(t, x.at - 0.25, 1)) * 22 : 0;
        return (
          <React.Fragment key={x.at}>
            {isText && x.dark && opacity > 0 && <Smoke at={x.at} />}
            <AbsoluteFill style={{opacity, filter: blur > 0.3 ? `blur(${blur}px)` : undefined,
              transform: `translate(${dx * move - dx * age * 14 - nx * out * 1300}px,` +
                `${dy * move - dy * age * 10 - ny * out * 800}px) ` +
                `scale(${1 + age * 0.018})`}}>
              {x.node?.(t)}
              {x.img && (
                <Img src={staticFile(`images/${x.img}.png`)} style={{position: 'absolute',
                  left: 640 - (x.w ?? 720) / 2, top: 360 - (x.h ?? 580) / 2,
                  width: x.w ?? 720, height: x.h ?? 580, objectFit: 'contain',
                  transform: `translateY(${Math.sin(age * 1.7) * 7}px) ` +
                    `rotate(${dx * (1 - inn) * 14 + Math.sin(age * 1.1) * 0.8}deg)`}} />
              )}
              {isText && (
                <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
                  <Line text={x.text!} at={x.at} dark={x.dark} />
                </AbsoluteFill>
              )}
              {x.doodle && (x.img || x.node) && (
                <Doodle kind={x.doodle} at={x.at} x={x.doodle === 'arrow' ? 230 : 640}
                  y={x.doodle === 'arrow' ? 200 : 330} s={x.doodle === 'circle' ? 660 : 420} />
              )}
            </AbsoluteFill>
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};
