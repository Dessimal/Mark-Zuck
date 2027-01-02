import React from 'react';
import {Img, staticFile} from 'remotion';
import {a, Beat, Chain, has} from './motion';
import {BLACK, YELLOW} from './theme';

const FRIENDS = [[280, 360], [1000, 150], [1130, 330], [1010, 550], [800, 100], [820, 610]];

// phone pulling data from a network of people
const Harvest = (t: number) => (
  <>
    <svg width={1280} height={720} style={{position: 'absolute'}}>
      {FRIENDS.map(([x, y], i) => {
        const p = a(t, 352 + i * 0.7);
        const f = ((t - 352) * 0.8 + i * 0.17) % 1;
        return (
          <g key={i} opacity={p}>
            <line x1={640} y1={360} x2={640 + (x - 640) * p} y2={360 + (y - 360) * p}
              stroke={BLACK} strokeWidth={5} />
            <circle cx={x + (640 - x) * f} cy={y + (360 - y) * f} r={10} fill={YELLOW} />
            <circle cx={x} cy={y} r={58 * p} fill={BLACK} />
            <circle cx={x} cy={y - 14} r={17 * p} fill="#fff" />
            <path d={`M${x - 30} ${y + 36} Q${x} ${y - 6} ${x + 30} ${y + 36}`} fill="#fff" />
          </g>
        );
      })}
    </svg>
    {has('phone') && <Img src={staticFile('images/phone.png')} style={{position: 'absolute',
      left: 480, top: 190, width: 320, height: 340, objectFit: 'contain'}} />}
  </>
);

const MoneyRain = (t: number) => (
  <>
    {has('money') && Array.from({length: 11}, (_, i) => (
      <Img key={i} src={staticFile('images/money.png')} style={{position: 'absolute', width: 250,
        left: (i * 397) % 1100, top: -140 + (((t - 380) * (220 + (i % 4) * 70) + i * 97) % 900),
        transform: `rotate(${(i * 47 + t * 60) % 360}deg)`}} />
    ))}
  </>
);

const BEATS: Beat[] = [
  {at: 340.2, dark: true, text: 'When users dont *understand*'},
  {at: 342.7, dark: true, text: 'How their *data*'},
  {at: 343.7, dark: true, text: 'Is *collected*'},
  {at: 344.5, dark: true, text: 'Or shared'},
  {at: 346.1, text: '*2018*'},
  {at: 348.2, text: 'Cambridge *Analytica*'},
  {at: 351.7, node: Harvest},
  {at: 365.6, img: 'lock', doodle: 'burst', alt: '*Weaknesses* exposed'},
  {at: 371.4, text: 'Federal *Trade* Commission'},
  {at: 372.6, img: 'gavel', doodle: 'burst'},
  {at: 374.2, text: '*$5 billion* penalty'},
  {at: 376.9, text: '*Sweeping* changes'},
  {at: 378.6, text: 'Privacy *oversight*'},
  {at: 380.5, dark: true, node: MoneyRain},
  {at: 383, dark: true, text: 'For most *unimaginable*'},
  {at: 385.5, dark: true, text: 'For *Facebook*'},
  {at: 387.2, dark: true, text: 'A financial *penalty*'},
  {at: 389.2, img: 'founder', doodle: 'circle'},
  {at: 394.6, img: 'photos', alt: 'People shared their *lives*'},
  {at: 397.9, img: 'lock', doodle: 'arrow', alt: 'Was it *protected*'},
  {at: 403.2, dark: true, text: 'To many *critics*'},
  {at: 404.7, dark: true, text: 'The story had *changed*'},
  {at: 406.6, dark: true, text: 'Brilliant young *founder*'},
  {at: 410.4, dark: true, text: 'Face of a *powerful* company'},
  {at: 414.4, text: '*Privacy*'},
  {at: 415.5, text: '*Politics*'},
  {at: 416.4, text: 'Public *trust*'},
  {at: 418.1, dark: true, text: 'Heres where *success*'},
  {at: 418.9, dark: true, text: 'Gets *complicated*'},
  {at: 420.5, img: 'shop', w: 900},
  {at: 425.2, img: 'crowd', w: 1150},
  {at: 427.9, dark: true, text: 'A *public* crisis'},
  {at: 430, img: 'magnifier', alt: 'The same *scale*'},
  {at: 432.7, text: 'Failures *cant hide*'},
];

export const Privacy = () => <Chain beats={BEATS} end={435.7} />;
