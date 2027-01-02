import React from 'react';
import {a, b, Beat, Chain} from './motion';
import {BLACK, ON_BLACK, YELLOW} from './theme';

// users, creators, critics circling one choice
const Every = (t: number) => (
  <>
    {Array.from({length: 18}, (_, i) => {
      const ang = (i / 18) * Math.PI * 2 + (t - 475) * 0.5;
      const r = a(t, 475.1 + (i % 6) * 0.1) * (1 - b(t, 479, 1.6) * 0.45);
      return <div key={i} style={{position: 'absolute', width: 60, height: 60, borderRadius: 30,
        left: 610 + Math.cos(ang) * 480 * r, top: 330 + Math.sin(ang) * 270 * r,
        background: i % 3 ? BLACK : YELLOW}} />;
    })}
  </>
);

const Bars = (at: number, up: boolean) => (t: number) => (
  <>
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const from = up ? 60 : 440 - i * 10;
      const to = up ? 110 + i * 75 : 200 - i * 30;
      const h = from + (to - from) * a(t, at + i * 0.08, 2);
      return <div key={i} style={{position: 'absolute', left: 300 + i * 120, top: 600 - h,
        width: 80, height: h, background: i === 5 ? YELLOW : BLACK}} />;
    })}
  </>
);

const Balance = (t: number) => {
  const tilt = -14 * a(t, 511.8) + 24 * b(t, 512.8, 1.4);
  const rad = (tilt * Math.PI) / 180;
  return (
    <>
      <div style={{position: 'absolute', left: 626, top: 330, width: 28, height: 270, background: BLACK}} />
      <div style={{position: 'absolute', left: 240, top: 322, width: 800, height: 18,
        background: BLACK, transform: `rotate(${tilt}deg)`}} />
      {[-1, 1].map((d) => (
        <div key={d} style={{position: 'absolute', left: 640 + d * 400 * Math.cos(rad) - 90,
          top: 331 + d * 400 * Math.sin(rad) - 90, width: 180, height: 90, borderRadius: 14,
          background: d < 0 ? YELLOW : BLACK}} />
      ))}
    </>
  );
};

// more people reached, more who disagree
const Ripple = (t: number) => (
  <>
    {Array.from({length: 130}, (_, i) => {
      const r = Math.sqrt(i + 1) * 52 * a(t, 522.1, 3);
      const ang = i * 2.4 + (t - 522) * 0.2;
      return <div key={i} style={{position: 'absolute', width: 22, height: 22, borderRadius: 11,
        left: 630 + Math.cos(ang) * r * 1.2, top: 350 + Math.sin(ang) * r * 0.62,
        background: (i * 37) % 100 < a(t, 523.5, 3) * 55 ? YELLOW : ON_BLACK}} />;
    })}
  </>
);

const BEATS: Beat[] = [
  {at: 435.7, dark: true, text: 'Privacy was only *one front*'},
  {at: 437.1, dark: true, text: 'The battle for *influence*'},
  {at: 438.7, dark: true, text: 'Another *question*'},
  {at: 440.3, dark: true, text: 'Harder to *avoid*'},
  {at: 443.2, img: 'child', doodle: 'circle'},
  {at: 446.1, img: 'phone', alt: 'Part of *everyday* life'},
  {at: 448.6, text: 'Especially for *children*'},
  {at: 451.2, img: 'crowd', w: 1150},
  {at: 454.5, text: '*Fewer* restrictions'},
  {at: 456.8, text: 'Remove *harmful* content'},
  {at: 459.9, text: 'You *censor* us'},
  {at: 462.3, text: 'Dangerous ideas *spread*'},
  {at: 464.6, img: 'parent', doodle: 'arrow'},
  {at: 468, img: 'politician'},
  {at: 471.2, img: 'advertiser', w: 900},
  {at: 475.3, node: Every},
  {at: 479.4, text: 'One *decision*'},
  {at: 483.8, text: 'Remove the post'},
  {at: 486.3, dark: true, text: '*Censorship*'},
  {at: 488.3, text: 'Leave it up'},
  {at: 489.8, dark: true, text: '*Irresponsible*'},
  {at: 491.7, text: 'Change the *algorithm*'},
  {at: 493.2, node: Bars(493.2, false), doodle: 'arrow'},
  {at: 495, dark: true, text: 'My reach *collapsed*'},
  {at: 496.7, text: 'Leave it alone'},
  {at: 497.9, node: Bars(497.9, true)},
  {at: 499.8, dark: true, text: 'Engagement over *wellbeing*'},
  {at: 503.7, dark: true, text: 'No easy *answers*'},
  {at: 505.3, dark: true, text: 'Pressure doesnt excuse'},
  {at: 506.8, dark: true, text: '*Every* decision'},
  {at: 508.8, text: 'Enormous *influence*'},
  {at: 510.4, text: 'Enormous *responsibility*'},
  {at: 511.8, node: Balance},
  {at: 513.9, text: '*Explain* your choices'},
  {at: 515.7, text: 'Face the *consequences*'},
  {at: 518.2, dark: true, text: 'A difficult *truth*'},
  {at: 520.7, dark: true, text: 'About *leadership*'},
  {at: 522.3, dark: true, node: Ripple},
  {at: 526.4, dark: true, text: 'The more *power* you have'},
  {at: 528.6, dark: true, text: 'The harder to say'},
  {at: 529.9, dark: true, text: 'It *doesnt matter*'},
];

export const Moderation = () => <Chain beats={BEATS} end={532.5} />;
