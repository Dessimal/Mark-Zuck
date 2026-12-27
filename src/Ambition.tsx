import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {tween, useT} from './Origin';

// Add 'news2', 'news3', 'ambition' here AFTER uploading each one
const HAVE = ['money', 'papers', 'news2', 'news3', 'ambition'];

const LEFT = 'polygon(0 0,52% 0,47% 15%,53% 30%,46% 45%,54% 60%,48% 75%,52% 90%,49% 100%,0 100%)';
const RIGHT = 'polygon(52% 0,100% 0,100% 100%,49% 100%,52% 90%,48% 75%,54% 60%,46% 45%,53% 30%,47% 15%)';

export const Ambition: React.FC = () => {
  const t = useT();
  const move = (at: number, dur = 0.8) => tween(t, at, at + dur);

  const pic = (name: string, x: number, y: number, w: number, rot: number,
    opacity: number, scale = 1, clip?: string) =>
    HAVE.includes(name) ? (
      <div style={{position: 'absolute', left: x, top: y, width: w, opacity,
        transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${scale})`,
        filter: 'drop-shadow(0 25px 30px rgba(0,0,0,.4))'}}>
        <Img src={staticFile(`images/${name}.png`)}
          style={{width: '100%', display: 'block', clipPath: clip}} />
      </div>
    ) : null;

  const tear = move(248.4, 1);
  const newsOut = move(256.1);
  const aside = HAVE.includes('news2') ? move(251.1) : 0;

  return (
    <AbsoluteFill style={{transform: `scale(${1 + (t - 240) * 0.004})`}}>
      {[LEFT, RIGHT].map((clip, i) => {
        const d = i ? 1 : -1;
        return (
          <React.Fragment key={clip}>
            {pic('money', 640 + d * tear * 180,
              360 + (1 - move(240.3, 1)) * 600 + move(249.1) * 700,
              704, d * tear * 9, 1, 1, clip)}
          </React.Fragment>
        );
      })}

      {pic('papers', 640 - aside * 270 - newsOut * 900, 360, 520, -4,
        move(249.1), 1.3 - move(249.1) * 0.3)}
      {pic('news2', 900 + newsOut * 900, 380, 460, 8,
        move(251.1), 1.3 - move(251.1) * 0.3)}
      {pic('news3', 640, 360 - newsOut * 800, 500, -2,
        move(253.4), 1.3 - move(253.4) * 0.3)}

            {pic('ambition', 640, 1100 - move(256.4, 1.4) * 700, 620, 0,
        1, 1 + move(261.5, 4) * 0.08)}

      {[
        {word: 'CHEATED', x: 280, y: 200, at: 263.4, r: -6},
        {word: 'OVERLOOKED', x: 940, y: 200, at: 264.4, r: 6},
        {word: 'BETRAYED', x: 640, y: 580, at: 265.35, r: -4},
      ].map((s) => (
        <div key={s.word} style={{position: 'absolute', left: s.x, top: s.y,
          transform: `translate(-50%,-50%) rotate(${s.r}deg) scale(${2 - move(s.at, 0.35)})`,
          opacity: move(s.at, 0.35), fontSize: 80, fontWeight: 900, color: '#a11',
          border: '8px solid #a11', padding: '4px 24px',
          background: 'rgba(255,255,255,.85)'}}>
          {s.word}
        </div>
      ))}
    </AbsoluteFill>
  );
};
