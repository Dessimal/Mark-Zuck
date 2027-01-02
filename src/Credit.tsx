import React from 'react';
import {Img, staticFile} from 'remotion';
import {tween, useT} from './Origin';
import {Beat, Chain} from './motion';
import {BLACK, Line, YELLOW} from './theme';

const Year = (t: number) => {
  const year = Math.round(tween(t, 220, 222.1, 2004, 2026));
  return (
    <>
      {Array.from({length: 20}, (_, i) => (
        <div key={i} style={{position: 'absolute', left: 40 + ((i * 397) % 1200), width: 8,
          height: 90 + (i % 3) * 60, background: i % 4 ? BLACK : YELLOW,
          top: 860 - (((t - 219.8) * (900 + (i % 4) * 250) + i * 173) % 1100)}} />
      ))}
      <div style={{position: 'absolute', top: 220, width: 1280}}>
        <Line text={`*${year}*`} at={220} size={220} />
      </div>
    </>
  );
};
const Film = () => (
  <Img src={staticFile('images/film.png')} style={{position: 'absolute', left: 240, top: 110,
    width: 800, height: 500, objectFit: 'cover', borderRadius: 22,
    boxShadow: '0 30px 45px rgba(0,0,0,.4)'}} />
);

const BEATS: Beat[] = [
  {at: 220.1, node: Year},
  {at: 222.66, node: Film, doodle: 'arrow'},
  {at: 226.34, dark: true, text: 'Beneath all the *arguments*'},
  {at: 227.52, dark: true, text: 'Was a *question*'},
  {at: 228.5, dark: true, text: 'Founders face it *everywhere*'},
  {at: 230.86, dark: true, text: 'Who deserves the *credit*'},
  {at: 233.9, img: 'thinker', h: 640},
  {at: 235.76, img: 'coder', h: 640},
  {at: 239.1, img: 'crowd', w: 1150},
];

export const Credit = () => {
  const t = useT();
  return t < 219.8 ? null : <Chain beats={BEATS} end={240.5} />;
};
