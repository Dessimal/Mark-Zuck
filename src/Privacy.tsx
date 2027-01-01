import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {useT} from './Origin';
import {a, b, Art, HAVE, Shot, Words} from './motion';

const Face = ({i, x, y, s}: {i: number; x: number; y: number; s: number}) => (
  <div style={{position: 'absolute', left: x - 55, top: y - 55, width: 110, height: 110,
    borderRadius: 60, overflow: 'hidden', background: '#222', border: '5px solid #fff',
    transform: `scale(${s})`, boxShadow: '0 14px 24px rgba(0,0,0,.35)'}}>
    {HAVE.includes(`face${i}`) && <Img src={staticFile(`images/face${i}.png`)}
      style={{width: '100%', height: '100%', objectFit: 'cover'}} />}
  </div>
);

const FRIENDS = [[1000, 150], [1140, 330], [1010, 540], [800, 110], [820, 590], [1150, 540]];

const Harvest = () => {
  const t = useT();
  return (
    <>
      <svg width={1280} height={720} style={{position: 'absolute'}}>
        <line x1={200} y1={360} x2={200 + 440 * a(t, 356.3)} y2={360} stroke="#1877f2" strokeWidth={6} />
        {FRIENDS.map(([x, y], i) => {
          const p = a(t, 358.2 + i * 0.18);
          return <line key={i} x1={640} y1={360} x2={640 + (x - 640) * p}
            y2={360 + (y - 360) * p} stroke="#1877f2" strokeWidth={4} />;
        })}
        {/* data flowing into the app */}
        {t > 359 && [[200, 360], ...FRIENDS].map(([x, y], i) => {
          const p = ((t - 359) * 0.9 + i * 0.17) % 1;
          return <circle key={i} cx={x + (640 - x) * p} cy={y + (360 - y) * p} r={9} fill="#1877f2" />;
        })}
      </svg>
      <div style={{position: 'absolute', left: 560, top: 225, width: 160, height: 270,
        borderRadius: 28, background: '#111', border: '6px solid #fff',
        transform: `scale(${a(t, 356)})`}} />
      <Art name="phone" x={640} y={360} w={260} h={340} style={{transform: `scale(${a(t, 356)})`}} />
      <Face i={1} x={200} y={360} s={a(t, 352.6) * 1.5} />
      {FRIENDS.map(([x, y], i) => (
        <React.Fragment key={i}>
          <Face i={i + 2} x={x} y={y} s={a(t, 358.2 + i * 0.18)} />
          <div style={{position: 'absolute', left: x - 75, top: y - 75, width: 142, height: 142,
            borderRadius: 80, border: '4px solid #c40000', opacity: a(t, 362.8 + i * 0.1, 0.5),
            transform: `scale(${2 - a(t, 362.8 + i * 0.1, 0.7)})`}} />
        </React.Fragment>
      ))}
      <Words y={690} size={42} list={[[352.4, 'Harvesting personal information'], [356.3, 'through an app'],
        [358.2, 'and from friends'], [362.6, 'Political profiling & targeting']]} />
    </>
  );
};

const Penalty = () => {
  const t = useT();
  const hit = b(t, 372.3, 0.7);
  return (
    <>
      <Art name="gavel" x={640} y={250} w={420} h={340}
        style={{transform: `translateY(${(1 - hit) * -420}px) rotate(${(1 - hit) * -45}deg)`}} />
      <Words y={600} list={[[371.4, 'Federal Trade Commission'], [373.5, '$5 billion civil penalty'],
        [376.9, 'Sweeping changes'], [378.6, 'Privacy oversight']]} />
    </>
  );
};

const Fortune = () => {
  const t = useT();
  return (
    <>
      {t > 383 && Array.from({length: 10}, (_, i) => (
        <Art key={i} name="money" x={90 + ((i * 397) % 1100)} w={190} h={90}
          y={-80 + (((t - 383) * (150 + (i % 4) * 45) + i * 97) % 900)}
          style={{opacity: 0.35, transform: `rotate(${(i * 47 + t * 30) % 360}deg)`}} />
      ))}
      <Words size={150} y={420} list={[[380.6, '$5 billion.'], [383, 'For most people,'],
        [384.3, 'unimaginable.']]} />
    </>
  );
};

const Company = () => {
  const t = useT();
  const p = a(t, 394.6);
  return (
    <>
      <Art name="founder" x={330} y={400} w={420} h={600}
        style={{transform: `translateX(${(1 - a(t, 389.2)) * -500}px)`}} />
      <Art name="photos" x={950} y={270} w={420} h={340}
        style={{transform: `translate(${(1 - p) * 600}px,0) rotate(${(1 - p) * 30}deg)`}} />
      <div style={{position: 'absolute', left: 560, top: 480, width: 660, textAlign: 'center',
        fontSize: 48, fontWeight: 900}}>
        {t < 394.6 ? 'A bigger reputational problem' : t < 397.9 ? 'People shared their lives'
          : 'Was it protected?'}
      </div>
    </>
  );
};

const Story = () => {
  const t = useT();
  const flip = b(t, 410.4) * 180;
  const face: React.CSSProperties = {position: 'absolute', width: 760, height: 300,
    borderRadius: 30, display: 'flex', alignItems: 'center', justifyContent: 'center',
    textAlign: 'center', fontSize: 58, fontWeight: 900, backfaceVisibility: 'hidden',
    padding: 30, boxSizing: 'border-box'};
  return (
    <>
      <Words y={320} list={[[403.2, 'To many critics,'], [404.7, 'the story had changed.'],
        [406.6, '']]} />
      {t > 406.6 && (
        <div style={{position: 'absolute', left: 260, top: 130, width: 760, height: 300,
          perspective: 1400, transform: `scale(${a(t, 406.6)})`}}>
          <div style={{position: 'relative', width: 760, height: 300,
            transformStyle: 'preserve-3d', transform: `rotateY(${flip}deg)`}}>
            <div style={{...face, background: '#fff', color: '#111'}}>The brilliant young founder</div>
            <div style={{...face, background: '#a81812', color: '#fff',
              transform: 'rotateY(180deg)'}}>The face of a powerful company</div>
          </div>
        </div>
      )}
      {([['Privacy', 414.4], ['Politics', 415.5], ['Public trust', 416.4]] as const).map(([w, at], i) => (
        <div key={w} style={{position: 'absolute', left: 190 + i * 310, top: 520, width: 280,
          padding: '18px 0', borderRadius: 50, border: '4px solid #fff', textAlign: 'center',
          fontSize: 38, fontWeight: 900, opacity: a(t, at, 0.6),
          transform: `translateY(${(1 - a(t, at)) * 120}px)`}}>{w}</div>
      ))}
    </>
  );
};

const Scale = () => {
  const t = useT();
  const zoom = b(t, 424.6, 1.2);
  return (
    <>
      <Art name="shop" x={640} y={330} w={620} h={480}
        style={{transform: `scale(${1 - zoom * 0.8})`, opacity: 1 - zoom}} />
      <Art name="crowd" x={640} y={340} w={1100} h={520}
        style={{transform: `scale(${2.4 - zoom * 1.4})`, opacity: zoom}} />
      <Art name="magnifier" x={1600 - a(t, 430) * 760} y={330} w={360} h={360} />
      <Words y={680} size={50} list={[[420.5, 'A small company’s mistake'], [423, 'affects a few'],
        [425.2, 'Serving billions,'], [427.9, 'it’s a public crisis'], [430, 'The same scale'],
        [430.9, 'that makes it valuable'], [432.7, 'makes failures'], [433.6, 'impossible to ignore']]} />
    </>
  );
};

export const Privacy = () => (
  <AbsoluteFill>
    <Shot dark from={340.2} to={345.9}>
      <Words list={[[340.2, 'And what happens'], [341, 'when users don’t fully understand'],
        [342.7, 'how their information'], [343.7, 'is being collected'], [344.5, 'or shared?']]} />
    </Shot>
    <Shot from={346.1} to={351.6}>
      <Art name="phone" x={960} y={360} w={420} h={520} />
      <div style={{position: 'absolute', left: 90, top: 150, fontSize: 210, fontWeight: 900}}>2018</div>
      <div style={{position: 'absolute', left: 100, top: 430, width: 700, fontSize: 60,
        fontWeight: 900, color: '#0f4a40'}}>The Cambridge Analytica scandal</div>
    </Shot>
    <Shot from={351.7} to={365.4}><Harvest /></Shot>
    <Shot from={365.6} to={371.2}>
      <Art name="lock" x={640} y={290} w={420} h={440} />
      <Words y={640} list={[[365.6, 'The scandal exposed'], [366.5, 'serious weaknesses'],
        [368.5, 'in third-party access'], [370, 'to user data']]} />
    </Shot>
    <Shot from={371.4} to={380.3}><Penalty /></Shot>
    <Shot dark from={380.5} to={385.4}><Fortune /></Shot>
    <Shot dark from={385.5} to={389}>
      <Words size={80} list={[[385.5, 'For Facebook,'], [387.2, 'a financial penalty.']]} />
    </Shot>
    <Shot from={389.2} to={403}><Company /></Shot>
    <Shot dark from={403.2} to={417.9}><Story /></Shot>
    <Shot dark from={418.1} to={420.3}>
      <Words size={72} list={[[418.1, 'Here’s where success'], [418.8, 'becomes complicated.']]} />
    </Shot>
    <Shot from={420.5} to={434.6}><Scale /></Shot>
  </AbsoluteFill>
);
