import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile,
  useCurrentFrame} from 'remotion';
import {Origin} from './Origin';
import {Credit} from './Credit';
import {Ambition} from './Ambition';


const FPS = 30;
const HALF = 0.4; // the overlap is twice this, in seconds
const START = 190.96; // voiceover time where the video begins

// Add one line here for each new section
const SECTIONS = [
  {Scene: Origin, from: START, to: 219.86, enter: 'slide'},
  {Scene: Credit, from: 219.86, to: 240.46, enter: 'slide'},
{Scene: Ambition, from: 240.46, to: 265.88},
];

const END = SECTIONS[SECTIONS.length - 1].to;
export const VIDEO_FRAMES = Math.round((END - START) * FPS);

const ease = (t: number, at: number) =>
  interpolate(t, [at - HALF, at + HALF], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.bezier(0.7, 0, 0.2, 1)});

export const Video: React.FC = () => {
  const t = START + useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Audio src={staticFile('mark_voiceover.mp3')}
        startFrom={Math.round(START * FPS)} />
      {SECTIONS.map(({Scene, from, to, enter}, i) => {
        if (t < from - HALF || t > to + HALF) return null;
        const a = i === 0 ? 1 : ease(t, from);
        const b = i === SECTIONS.length - 1 ? 0 : ease(t, to);
        const move = enter === 'zoom'
          ? `scale(${1.6 - 0.6 * a})`
          : enter === 'up' ? `translateY(${(1 - a) * 100}%)`
          : `translateX(${(1 - a) * 100}%)`;
        return (
          <AbsoluteFill key={i} style={{opacity: enter === 'zoom' ? a : 1,
            transform: `${move} scale(${1 - 0.15 * b})`}}>
            <Scene />
          </AbsoluteFill>
        );
      })}
    </AbsoluteFill>
  );
};
