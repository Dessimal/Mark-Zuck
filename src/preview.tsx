import React from 'react';
import {createRoot} from 'react-dom/client';
import {Player} from '@remotion/player';
import {Video, VIDEO_FRAMES} from './Video';

createRoot(document.getElementById('root')!).render(
  <Player component={Video} durationInFrames={VIDEO_FRAMES}
    fps={30} compositionWidth={1920} compositionHeight={1080}
    style={{width: '100%'}} controls clickToPlay />
);
