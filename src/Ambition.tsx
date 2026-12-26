import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

const FROM = 240.46;
const LEAD = 0.4; // same as HALF in Video.tsx

const LEFT = 'polygon(0 0,52% 0,47% 15%,53% 30%,46% 45%,54% 60%,48% 75%,52% 90%,49% 100%,0 100%)';
const RIGHT = 'polygon(52% 0,100% 0,100% 100%,49% 100%,52% 90%,48% 75%,54% 60%,46% 45%,53% 30%,47% 15%)';

export const Ambition: React.FC = () => {
  const {fps} = useVideoConfig();
  const t = useCurrentFrame() / fps - LEAD + FROM; // voiceover seconds

  const move = (at: number, dur = 0.8) =>
    interpolate(t, [at, at + dur], [0, 1], {
      extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
      easing: Easing.bezier(0.7, 0, 0.2, 1),
    });

  const pic = (file: string, x: number, y: number, w: number, rot: number,
    opacity: number, scale = 1, clip?: string) => (
    <div style={{position: 'absolute', left: `${x}%`, top: `${y}%`, width: `${w}%`, opacity,
      transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${scale})`,
      filter: 'drop-shadow(0 25px 30px rgba(0,0,0,.45))'}}>
      <Img src={staticFile(`images/${file}`)} style={{width: '100%', display: 'block', clipPath: clip}} />
    </div>
  );

  const tear = move(248.4, 1);
  const moneyOut = move(249.1);
  const newsOut = move(256.1);
  const drift = 1 + (t - FROM) * 0.004;

  return (
    <AbsoluteFill style={{background: '#a9abaf', overflow: 'hidden'}}>
      <AbsoluteFill style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,.25) 2px,transparent 2px),linear-gradient(90deg,rgba(255,255,255,.25) 2px,transparent 2px)',
        backgroundSize: '90px 90px',
        backgroundPosition: `${t * 8}px ${t * 5}px`}} />

      <AbsoluteFill style={{transform: `scale(${drift})`}}>
        {/* money, then tear */}
        {[LEFT, RIGHT].map((clip, i) => {
          const d = i ? 1 : -1;
          return <React.Fragment key={i}>
            {pic('money.png', 50 + d * tear * 14, 50 + moneyOut * 90, 55,
              d * tear * 9, move(240.3), 0.8 + move(240.3, 2) * 0.2, clip)}
          </React.Fragment>;
        })}

        {/* newspapers: lawsuits, reputation */}
        {pic('news1.png', 30 - newsOut * 60, 48, 36, -9, move(249.1), 1.4 - move(249.1) * 0.4)}
        {pic('news2.png', 70 + newsOut * 60, 52, 36, 8, move(251.1), 1.4 - move(251.1) * 0.4)}
        {pic('news3.png', 50, 50 - newsOut * 100, 40, -2, move(253.4), 1.4 - move(253.4) * 0.4)}

        {/* ambition */}
        {pic('ambition.png', 50, 100 - move(256.4, 1.4) * 46, 48, 0, move(256.4),
          1 + move(261.5, 4) * 0.12)}

        {[['CHEATED', 22, 263.4], ['OVERLOOKED', 76, 264.4], ['BETRAYED', 50, 265.0]].map(
          ([word, x, at], i) => (
            <div key={word} style={{position: 'absolute', left: `${x}%`, top: i === 2 ? '80%' : '28%',
              transform: `translate(-50%,-50%) rotate(${i === 1 ? 6 : -6}deg) scale(${2 - move(at as number, 0.35)})`,
              opacity: move(at as number, 0.35), font: '900 80px sans-serif',
              color: '#a11', border: '8px solid #a11', padding: '4px 24px',
              background: 'rgba(255,255,255,.85)'}}>
              {word}
            </div>
          ))}
      </AbsoluteFill>

      <AbsoluteFill style={{background: 'radial-gradient(circle,transparent 45%,rgba(0,0,0,.7))'}} />
    </AbsoluteFill>
  );
};
