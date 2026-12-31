import React, {useEffect, useRef} from 'react';
import {createRoot} from 'react-dom/client';
import {Player, PlayerRef} from '@remotion/player';
import {VIDEO_START} from './Origin';
import {Video, VIDEO_FRAMES} from './Video';

const showError = (msg: string) => {
  const box = document.createElement('pre');
  box.style.cssText = 'color:#ff6b6b;background:#1a0000;padding:12px;white-space:pre-wrap;';
  box.textContent = msg;
  document.body.prepend(box);
};
window.addEventListener('error', (e) => showError(`ERROR: ${e.message}`));
window.addEventListener('unhandledrejection', (e) => showError(`PROMISE: ${e.reason}`));

const Preview = () => {
  const player = useRef<PlayerRef>(null);
  const audio = useRef<HTMLAudioElement>(null);

  // The picture follows the audio clock
  useEffect(() => {
    let id = 0;
    let last = -1;
    const tick = () => {
      const a = audio.current;
      if (a && player.current) {
        const raw = Math.round((a.currentTime - VIDEO_START) * 30);
        if (raw >= VIDEO_FRAMES && !a.paused) a.pause();
        const frame = Math.max(0, Math.min(VIDEO_FRAMES - 1, raw));
        if (frame !== last) {
          player.current.seekTo(frame);
          last = frame;
        }
      }
      id = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div style={{width: '100vw', minHeight: '100vh', background: '#000'}}>
      <Player
        ref={player}
        component={Video}
        inputProps={{silent: true}}
                errorFallback={({error}) => (
          <pre style={{color: '#ff6b6b', background: '#1a0000', padding: 40,
            fontSize: 56, whiteSpace: 'pre-wrap', wordBreak: 'break-word'}}>
            {error.message}
          </pre>
        )}
        durationInFrames={VIDEO_FRAMES}
        fps={30}
        compositionWidth={1920}
        compositionHeight={1080}
        style={{width: '100%', aspectRatio: '16 / 9'}}
      />
      <audio ref={audio} controls preload="auto" src="/mark_voiceover.mp3"
        style={{width: '100%'}}
        onLoadedMetadata={(e) => {e.currentTarget.currentTime = VIDEO_START;}} />
    </div>
  );
};

createRoot(document.getElementById('root')!).render(<Preview />);
