import React from 'react';
import {AbsoluteFill, Audio, staticFile, useVideoConfig} from 'remotion';
import {Stakes} from './Stakes';
import {Growth} from './Growth';
import {Ambition} from './Ambition';
import {Credit} from './Credit';
import {Privacy} from './Privacy';
import {Moderation} from './Moderation';
import {Courts} from './Courts';
import {FONT} from './theme';
import {FPS, GRID, Origin, useT, VIDEO_START} from './Origin';

// Timeline sections. Small overlaps allow transitions between scenes.
const SECTIONS = [
  {Scene: Origin, from: VIDEO_START, to: 221.5},
  {Scene: Credit, from: 219.8, to: 241.2},
  {Scene: Stakes, from: 240.06, to: 256.7},
  {Scene: Ambition, from: 256.1, to: 267.4},
  {Scene: Growth, from: 266.4, to: 340.9},
  {Scene: Privacy, from: 339.9, to: 436.4},
  {Scene: Moderation, from: 435.4, to: 533.2},
  {Scene: Courts, from: 532.1, to: 646.1},
];

const END = SECTIONS[SECTIONS.length - 1].to;

export const VIDEO_FRAMES = Math.ceil((END - VIDEO_START) * FPS);

const Sections = () => {
  const t = useT();
  return (
    <>
      {SECTIONS.map(({Scene, from, to}, i) =>
        t >= from && t < to ? <Scene key={i} /> : null
      )}
    </>
  );
};

// silent is true in the preview, where preview.tsx plays the audio itself
export const Video = ({silent}: {silent?: boolean}) => {
  const {width, height} = useVideoConfig();
  const scale = Math.min(width / 1280, height / 720);

  return (
    <AbsoluteFill style={{backgroundColor: '#000', overflow: 'hidden'}}>
      {!silent && (
        <Audio src={staticFile('mark_voiceover.mp3')}
          startFrom={Math.round(VIDEO_START * FPS)} />
      )}

      {/* 1280 x 720 layout canvas, scaled up to the 1920 x 1080 composition */}
      <div style={{position: 'absolute', top: 0, left: 0, width: 1280, height: 720,
        overflow: 'hidden', transform: `scale(${scale})`, transformOrigin: 'top left',
        fontFamily: FONT, color: '#111'}}>
        <svg width="0" height="0" style={{position: 'absolute'}}>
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
