import React from 'react';
import {AbsoluteFill, Audio, staticFile, useVideoConfig} from 'remotion';
import {Credit} from './Credit';
import {FPS, GRID, Origin, VIDEO_START} from './Origin';

const END = 240.46;
export const VIDEO_FRAMES = Math.round((END - VIDEO_START) * FPS);

export const Video = () => {
  const {width} = useVideoConfig();
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Audio pauseWhenBuffering src={staticFile('mark_voiceover.mp3')}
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
        <Origin />
        <Credit />
      </div>
    </AbsoluteFill>
  );
};
