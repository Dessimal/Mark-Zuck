import React from 'react';
import { Composition } from 'remotion';
import { MainVideo } from './MainVideo';
import { Origin, ORIGIN_FRAMES } from './Origin';
import { getTotalDuration, FPS } from './timing';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="BlackboxDocumentary" component={MainVideo} durationInFrames={getTotalDuration()} fps={FPS} width={1920} height={1080} />
      <Composition id="Origin" component={Origin} durationInFrames={ORIGIN_FRAMES} fps={30} width={1920} height={1080} />
    </>
  );
};
