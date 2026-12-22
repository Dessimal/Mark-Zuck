import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { poppins } from './fonts';

export const Caption: React.FC<{ text: string; duration: number }> = ({ text, duration }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 8, duration - 8, duration], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const words = text.split(/\\s+/);
  return <div style={{ position: 'absolute', left: 150, right: 150, bottom: 72, display: 'flex', justifyContent: 'center', opacity }}>
    <div style={{ maxWidth: 1500, background: 'rgba(5,5,6,.90)', border: '1px solid rgba(255,255,255,.16)', borderLeft: '4px solid #E5484D', padding: '18px 30px', borderRadius: 4, color: '#F5F5F5', fontFamily: poppins, fontSize: 31, fontWeight: 500, lineHeight: 1.25, textAlign: 'center', textShadow: '0 2px 12px #000' }}>{words.join(' ')}</div>
  </div>;
};
