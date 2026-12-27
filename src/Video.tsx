
import React from 'react';
import {
  AbsoluteFill,
  Audio,
  staticFile,
  useVideoConfig,
} from 'remotion';

import { Ambition } from './Ambition';
import { Credit } from './Credit';
import {
  FPS,
  GRID,
  Origin,
  useT,
  VIDEO_START,
} from './Origin';

// Timeline sections. Small overlaps allow transitions between scenes.
const SECTIONS = [
  { Scene: Origin, from: VIDEO_START, to: 221.5 },
  { Scene: Credit, from: 219.8, to: 240.46 },
  { Scene: Ambition, from: 240.06, to: 266.6 },
];

const END = SECTIONS[SECTIONS.length - 1].to;

// Total composition duration in frames.
export const VIDEO_FRAMES = Math.ceil(
  (END - VIDEO_START) * FPS
);

// Render scenes according to the current timeline position.
const Sections = () => {
  const t = useT();

  return (
    <>
      {SECTIONS.map(({ Scene, from, to }, i) =>
        t >= from && t < to ? (
          <Scene key={i} />
        ) : null
      )}
    </>
  );
};

export const Video = () => {
  const { width, height } = useVideoConfig();

  // Maintain the correct 16:9 layout.
  const scale = Math.min(width / 1280, height / 720);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#000',
        overflow: 'hidden',
      }}
    >
      {/* Voiceover */}
      <Audio
        src={staticFile('mark_voiceover.mp3')}
        pauseWhenBuffering
        startFrom={Math.round(VIDEO_START * FPS)}
      />

      {/* Main 1280 × 720 composition */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 1280,
          height: 720,
          overflow: 'hidden',
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
          fontFamily: 'sans-serif',
          color: '#111',
        }}
      >
        {/* SVG effects */}
        <svg
          width="0"
          height="0"
          style={{ position: 'absolute' }}
        >
          <filter
            id="goo"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur
              in="SourceGraphic"
              stdDeviation="14"
            />
            <feColorMatrix
              values="
                1 0 0 0 0
                0 1 0 0 0
                0 0 1 0 0
                0 0 0 26 -12
              "
            />
          </filter>
        </svg>

        {/* Background grid */}
        <AbsoluteFill
          style={{ background: GRID }}
        />

        {/* Timeline scenes */}
        <Sections />
      </div>
    </AbsoluteFill>
  );
};
