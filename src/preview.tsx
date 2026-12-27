import React from 'react';
import {createRoot} from 'react-dom/client';
import {Player} from '@remotion/player';
import {Video, VIDEO_FRAMES} from './Video';

// Catch any runtime crash and show it on screen (helpful on mobile)
const showError = (msg: string) => {
  let box = document.getElementById('err-box');
  if (!box) {
    box = document.createElement('pre');
    box.id = 'err-box';
    box.style.cssText =
      'color:#ff6b6b;background:#1a0000;padding:12px;margin:0;font-size:12px;white-space:pre-wrap;word-break:break-word;';
    document.body.prepend(box);
  }
  box.textContent += msg + '\n';
};
window.addEventListener('error', (e) => showError(`ERROR: ${e.message}`));
window.addEventListener('unhandledrejection', (e) =>
  showError(`PROMISE: ${String(e.reason)}`)
);

createRoot(document.getElementById('root')!).render(
  <div style={{width: '100vw', minHeight: '100vh', background: '#000'}}>
    <Player
      component={Video}
      durationInFrames={VIDEO_FRAMES}
      fps={30}
      compositionWidth={1920}
      compositionHeight={1080}
      style={{width: '100%', aspectRatio: '16 / 9'}}
      controls
      clickToPlay
      errorFallback={({error}) => (
        <pre
          style={{
            color: '#ff6b6b',
            background: '#1a0000',
            padding: 16,
            fontSize: 14,
            whiteSpace: 'pre-wrap',
          }}
        >
          Player Error: {error.message}
        </pre>
      )}
    />
        <audio controls src="/mark_voiceover.mp3" style={{width: '100%'}} />
  </div>
);
