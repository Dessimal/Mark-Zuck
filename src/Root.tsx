import React from 'react';
import { Composition } from 'remotion';
import {Video, VIDEO_FRAMES} from './Video';
import { Origin, ORIGIN_FRAMES } from './Origin';
import { getTotalDuration, FPS } from './timing';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="Origin" component={Video} durationInFrames={VIDEO_FRAMES} fps={30} width={1920} height={1080} />
    </>
  );
};
