import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile} from 'remotion';
import {FPS, VIDEO_START} from './Origin';
import {a, Beat, Chain, has} from './motion';

// newspaper readers: every uploaded person1..10 joins automatically
const People = (t: number) => {
  const list = Array.from({length: 10}, (_, i) => `person${i + 1}`).filter(has);
  return (
    <>
      {list.map((n, i) => (
        <Img key={n} src={staticFile(`images/${n}.png`)} style={{position: 'absolute', width: 300,
          height: 420, objectFit: 'contain', left: 40 + (i % 5) * 225,
          top: (i < 5 ? 80 : 300) + (1 - a(t, 271.4 + i * 0.3)) * 700}} />
      ))}
    </>
  );
};
const Clip = (name: string, at: number) => () => (
  <Sequence from={Math.round((at - 0.3 - VIDEO_START) * FPS)} durationInFrames={Math.round(8 * FPS)}>
    <AbsoluteFill>
      <OffthreadVideo muted src={staticFile(`videos/${name}.mp4`)}
        style={{width: '100%', height: '100%', objectFit: 'cover'}} />
    </AbsoluteFill>
  </Sequence>
);
const stock = (name: string, at: number, img: string, alt: string): Beat =>
  has(name) ? {at, node: Clip(name, at)} : {at, img, alt};

const WORDS: [number, string][] = [[336.18, 'How'], [336.5, 'much'], [336.8, 'should'], [337.04, 'a'],
  [337.22, 'company'], [337.46, '*know*'], [337.84, 'about'], [338.1, 'the'], [338.28, '*people*'],
  [338.52, 'using'], [338.92, 'its'], [339.1, '*products*']];

const BEATS: Beat[] = [
  {at: 266.72, dark: true, text: 'Some feelings are *justified*'},
  {at: 269, dark: true, text: 'Some stories are *complicated*'},
  has('person5') || has('person1') ? {at: 271.4, node: People} : {at: 271.4, img: 'crowd', w: 1150},
  {at: 276.8, img: 'cliff', w: 1280, h: 720, alt: 'Then came the *climb*'},
  {at: 281.24, dark: true, text: 'For *Zuckerberg*'},
  {at: 282.26, dark: true, text: 'The early *lawsuits*'},
  {at: 283.22, dark: true, text: 'Were only the *beginning*'},
  {at: 285.02, dark: true, text: 'Facebook was *growing*'},
  {at: 286.42, dark: true, text: 'Its influence *spreading*'},
  {at: 288.28, dark: true, text: 'And the *questions*'},
  {at: 289.9, dark: true, text: 'Got *much harder*'},
  {at: 292.1, img: 'thumb', alt: 'A *compelling* promise'},
  {at: 295.58, text: 'Connect with *friends*'},
  {at: 297.18, text: 'Share your *life*'},
  {at: 298.5, text: 'Discover *new* people'},
  {at: 300.34, text: 'Build *communities*'},
  {at: 301.5, text: 'For *billions* of users'},
  {at: 303.6, text: 'It delivered *real value*'},
  {at: 305.5, img: 'family', w: 950},
  {at: 308, img: 'shop', w: 900},
  {at: 310.2, img: 'community', w: 1100},
  {at: 313.7, dark: true, text: 'There was *another* side'},
  stock('stock1', 316.1, 'phone', 'Every *click*'),
  stock('stock2', 322.7, 'advertiser', 'Every *scroll*'),
  stock('stock3', 329.3, 'money', 'Worth *money*'),
  ...WORDS.map(([at, text]) => ({at, dark: true, text})),
];

export const Growth = () => <Chain beats={BEATS} end={340.2} />;
