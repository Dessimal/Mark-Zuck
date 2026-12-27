import React from 'react';
import {AbsoluteFill, Audio, staticFile, useVideoConfig} from 'remotion';
import {Ambition} from './Ambition';
import {Credit} from './Credit';
import {FPS, GRID, Origin, useT, VIDEO_START} from './Origin';

// Windows overlap so one section's objects leave as the next arrive
const SECTIONS = [
  {Scene: Origin, from: VIDEO_START, to: 221.5},
  {Scene: Credit, from: 219.8, to: 240.46},
  {Scene: Ambition, from: 240.06, to: 266.6},
];
const END = SECTIONS[SECTIONS.length - 1].to;
export const VIDEO_FRAMES = Math.round((END - VIDEO_START) * FPS);

const Sections = () => {
  const t = useT();
  return (
    <>
      {SECTIONS.map(({Scene, from, to}, i) =>
        t >= from && t < to ? <Scene key={i} /> : null)}
    </>
  );
};

export const Video = () => {
  const {width} = useVideoConfig();
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Audio src={staticFile('mark_voiceover.mp3')}
        startFrom={Math.round(VIDEO_START * FPS)} />
      <div style={{width: 1280, height: 720, position: 'relative', overflow: 'hidden',
        transform: `scale(${width / 1280})`, transformOrigin: '0 0',
        fontFamily: 'sans-serif', color: '#111'}}>
        <svg width="0" height="0">
          <filter id="goo" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation="14" />
            <feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 26 -12" />
          </filter>
        </svg>
        <AbsoluteFill style={{background: GRID}} />
        <Sections />
      </div>
    </AbsoluteFill>
  );
};
