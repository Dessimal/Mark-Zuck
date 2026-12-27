import React from 'react';
import {AbsoluteFill} from 'remotion';
import {between, cue, GRID, OUT, Pic, tween, useT} from './Origin';

const C = {
  hollywood: cue(/hollywood/i, 219.8, 222.5),
  beneath: cue(/beneath/i, 225.5, 226.34),
  who: cue(/who/i, 230, 230.86),
  idea: cue(/idea/i, 231.8, 233),
  product: cue(/product/i, 233.5, 235),
  millions: cue(/millions/i, 236, 238.5),
};

export const Credit = () => {
  const t = useT();
  if (t < 219.8) return null;
  const film = tween(t, 219.8, 221.2, 0, 1, OUT);
  const lift = tween(t, C.beneath, C.beneath + 1);
  const compare = tween(t, C.idea - 0.8, C.idea - 0.1);
  const people = [
    {n: 'thinker', at: C.idea, x: 40, fx: -700, fy: 0},
    {n: 'coder', at: C.product, x: 850, fx: 700, fy: 0},
    {n: 'crowd', at: C.millions, x: 445, fx: 0, fy: 700},
  ];
  return (
    <AbsoluteFill>
      {t >= C.beneath && (
        <AbsoluteFill style={{background: '#000', color: '#fff', display: 'flex',
          flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
          gap: 22, fontSize: 80, fontWeight: 900}}>
          {between(C.who - 0.1, C.who + 1.8).slice(0, 4).map((w) => {
            const p = tween(t, w.startMs / 1000, w.startMs / 1000 + 0.35, 0, 1, OUT);
            return (
              <span key={w.startMs} style={{opacity: p,
                transform: `translateY(${(1 - p) * 70}px)`}}>{w.text.trim()}</span>
            );
          })}
        </AbsoluteFill>
      )}
      <AbsoluteFill style={{background: t >= C.beneath ? GRID : undefined,
        transform: `translateY(${-lift * 760}px)`}}>
        <Pic name="film" style={{position: 'absolute', left: 70, top: 190, width: 540,
          borderRadius: 24,
          transform: `translateX(${(1 - film) * -800}px) scale(${1 + tween(t, 219.8, 226.5, 0, 0.08)})`}} />
        <div style={{position: 'absolute', left: 660, top: 250, width: 560, fontSize: 90,
          lineHeight: 1.05, fontWeight: 900, opacity: film,
          transform: `translateX(${(1 - film) * 120}px)`}}>The Social Network</div>
      </AbsoluteFill>
      {compare > 0 && (
        <AbsoluteFill style={{background: GRID,
          transform: `translateY(${(1 - compare) * 720}px)`}}>
          {people.map((p) => {
            const a = tween(t, p.at - 0.3, p.at + 0.4, 0, 1, OUT);
            const gone = tween(t, 239.8, 240.46, 0, 720);
            return (
              <Pic key={p.n} name={p.n} style={{position: 'absolute', left: p.x, top: 90,
                width: 390, height: 560, objectFit: 'contain', objectPosition: 'bottom',
                opacity: a,
                transform: `translate(${(1 - a) * p.fx}px,${(1 - a) * p.fy + gone}px)`}} />
            );
          })}
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
