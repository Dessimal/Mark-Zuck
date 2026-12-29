import React from 'react';
import {AbsoluteFill, Easing} from 'remotion';
import {between, cue, GRID, OUT, Pic, tween, useT} from './Origin';

const C = {
  hollywood: cue(/and/i, 222.4, 222.66),
  but: cue(/but/i, 225.5, 226.34),
  was: cue(/was/i, 227, 227.52),
  that: cue(/that/i, 227.8, 228.12),
  every: cue(/everywhere/i, 229, 229.42),
  who: cue(/who/i, 230, 230.86),
  idea: cue(/idea/i, 231.8, 233.9),
  product: cue(/product/i, 233.5, 235.76),
  millions: cue(/millions/i, 236, 239.1),
};

const Rise = () => {
  const t = useT();
  if (t < 219.85 || t > C.hollywood + 0.3) return null;
  const enter = tween(t, 219.85, 220.35, 0, 1, OUT);
  const leave = tween(t, C.hollywood - 0.3, C.hollywood + 0.3);
  const year = Math.round(tween(t, 220.1, 222.1, 2004, 2026));
  return (
    <AbsoluteFill style={{opacity: enter * (1 - leave),
      transform: `translateY(${(1 - enter) * 300 - leave * 500}px)`}}>
      {Array.from({length: 18}, (_, i) => {
        const y = 860 - (((t - 219.85) * (1100 + (i % 4) * 250) + i * 173) % 1100);
        return (
          <div key={i} style={{position: 'absolute', left: 40 + ((i * 397) % 1200), top: y,
            width: 6, height: 90 + (i % 3) * 60, borderRadius: 3,
            background: 'linear-gradient(#0f4a40, rgba(15,74,64,0))'}} />
        );
      })}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const y = 760 - (((t - 219.85) * 700 + i * 150) % 900);
        return (
          <div key={i} style={{position: 'absolute', left: i % 2 ? 1060 : 160, top: y,
            width: 60, height: 60, borderTop: '14px solid #111',
            borderLeft: '14px solid #111', transform: 'rotate(45deg)'}} />
        );
      })}
      <div style={{position: 'absolute', top: 220, width: 1280, textAlign: 'center',
        fontSize: 250, fontWeight: 900, fontVariantNumeric: 'tabular-nums'}}>{year}</div>
    </AbsoluteFill>
  );
};

export const Credit = () => {
  const t = useT();
  if (t < 219.8) return null;
  const film = tween(t, C.hollywood, C.hollywood + 0.8, 0, 1, OUT);
  const lift = tween(t, C.but - 0.8, C.but, 0, 1, Easing.inOut(Easing.cubic));
  const compare = tween(t, C.idea - 0.8, C.idea - 0.1);
  const textOut = tween(t, C.who - 0.5, C.who - 0.1);
  const lines = [
    {text: 'But beneath all the arguments', at: C.but},
    {text: 'was a question', at: C.was},
    {text: 'that follows successful founders', at: C.that},
    {text: 'everywhere.', at: C.every},
  ];
  const people = [
    {n: 'thinker', at: C.idea, x: 40, fx: -700, fy: 0},
    {n: 'coder', at: C.product, x: 850, fx: 700, fy: 0},
    {n: 'crowd', at: C.millions, x: 445, fx: 0, fy: 700},
  ];
  const up = (delay: number): React.CSSProperties => {
    const p = tween(t, C.hollywood + delay, C.hollywood + delay + 0.6, 0, 1, OUT);
    return {opacity: p, transform: `translateY(${(1 - p) * 50}px)`};
  };
  return (
    <AbsoluteFill>
      {lift > 0 && (
        <AbsoluteFill style={{background: '#000', color: '#fff'}}>
          {lines.map((l, i) => {
            const p = tween(t, l.at, l.at + 0.6, 0, 1, OUT);
            const drift = Math.max(0, t - l.at) * 12;
            return (
              <div key={l.text} style={{position: 'absolute', left: 160, top: 160 + i * 105,
                fontSize: 60, fontWeight: 900, whiteSpace: 'nowrap',
                opacity: p * (1 - textOut),
                transform: `translate(${(1 - p) * 280 - drift - textOut * 300}px,${(1 - p) * 140}px)`}}>
                {l.text}
              </div>
            );
          })}
          <div style={{position: 'absolute', top: 310, width: 1280, display: 'flex',
            justifyContent: 'center', gap: 22, fontSize: 80, fontWeight: 900}}>
            {between(C.who - 0.1, C.who + 1.8).slice(0, 4).map((w) => {
              const p = tween(t, w.startMs / 1000, w.startMs / 1000 + 0.35, 0, 1, OUT);
              return (
                <span key={w.startMs} style={{opacity: p,
                  transform: `translateY(${(1 - p) * 70}px)`}}>{w.text.trim()}</span>
              );
            })}
          </div>
        </AbsoluteFill>
      )}
      <AbsoluteFill style={{background: lift > 0 ? GRID : undefined,
        transform: `translateY(${-lift * 760}px)`}}>
        <Rise />
        {t >= C.hollywood && (
          <>
            <div style={{position: 'absolute', left: 50, top: 210, width: 480, height: 300,
              borderRadius: 22, overflow: 'hidden', opacity: film,
              boxShadow: '0 30px 45px rgba(0,0,0,.4)',
              transform: `translateX(${(1 - film) * -600}px) scale(${1 + tween(t, C.hollywood, C.but, 0, 0.06)})`}}>
              <Pic name="film" style={{width: '100%', height: '100%', objectFit: 'cover'}} />
            </div>
            <div style={{position: 'absolute', left: 575, top: 195, width: 660}}>
              <div style={{...up(0.1), fontSize: 27, fontWeight: 800, letterSpacing: 7,
                color: '#0f4a40'}}>HOLLYWOOD’S VERSION</div>
              <div style={{...up(0.25), fontSize: 94, fontWeight: 900, lineHeight: 1,
                marginTop: 22}}>The Social<br />Network</div>
              <div style={{...up(0.4), fontSize: 30, marginTop: 30, color: '#333'}}>
                2010 · Directed by David Fincher
              </div>
            </div>
          </>
        )}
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
