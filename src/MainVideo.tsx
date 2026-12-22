import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import { Scene } from './Scene';
import { TIMING } from './timing';

// Set to 'voiceover.mp3' after placing the file in public/. Leave null for a silent timing-preview render.
const AUDIO_FILE: string | null = null;

export const MainVideo: React.FC = () => {
  return <AbsoluteFill style={{ background: '#090909' }}>
    {TIMING.map((scene, index) => <Sequence key={scene.id} from={scene.start} durationInFrames={scene.duration} premountFor={30}>
      <Scene scene={scene} sceneIndex={index} />
    </Sequence>)}
    {AUDIO_FILE ? <Audio src={staticFile(AUDIO_FILE)} /> : null}
  </AbsoluteFill>;
};
