import React from 'react';
import {AbsoluteFill, Easing, Img, staticFile} from 'remotion';
import {cue, GRID, OUT, tween, useT} from './Origin';

const C = {
  mark: cue(/zuckerberg/i, 256, 256.52),
  build: cue(/you/i, 259.4, 259.8),
  leave: cue(/leave/i, 261.5, 262.3),
};
const src = (f: string) => staticFile(`images/${f}`);

export const Ambition: React.FC = () => {
  const t = useT();
  const markIn = tween(t, C.mark - 0.3, C.mark + 0.9, 0, 1, OUT);
  const markOut = tween(t, C.build - 0.2, C.build + 0.8);
  const towerIn = tween(t, C.build - 0.2, C.build + 0.9, 0, 1, OUT);
  const tiltUp = tween(t, C.build + 0.9, C.leave - 0.3);
  const away = tween(t, C.leave - 0.3, C.leave + 1.2);
  const she = tween(t, C.leave - 0.3, C.leave + 1.6, 0, 1, OUT);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{transform: `scale(${1 + 0.1 * away})`,
        filter: away ? `blur(${7 * away}px) brightness(${1 - 0.65 * away})` : undefined}}>
        <AbsoluteFill style={{background: GRID, opacity: away}} />
        <Img src={src('mark.png')} style={{position: 'absolute', left: 192, top: 18, width: 896,
          opacity: 1 - markOut,
          transform: `translateX(${(1 - markIn) * -1200 + markOut * 500}px) ` +
            `scale(${1 + tween(t, C.mark, C.build, 0, 0.05, Easing.linear)})`}} />
        <Img src={src('tower.png')} style={{position: 'absolute', left: -60, top: 0,
          width: 1400, maxWidth: 'none',
          transform: `translate(${(1 - towerIn) * -1500}px,${-1000 * (1 - tiltUp)}px)`}} />
      </AbsoluteFill>
      {/* she arrives from behind the camera */}
      <AbsoluteFill style={{perspective: 900}}>
        <Img src={src('woman.png')} style={{position: 'absolute', left: 400, top: 12, width: 480,
          transformOrigin: '50% 30%',
          opacity: tween(t, C.leave - 0.3, C.leave + 0.2),
          filter: `blur(${18 * (1 - she)}px)`,
          transform: `translateZ(${820 * (1 - she) + tween(t, C.leave + 1.6, 266.6, 0, 70)}px)`}} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
