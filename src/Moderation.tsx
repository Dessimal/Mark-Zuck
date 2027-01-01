import React from 'react';
import {AbsoluteFill} from 'remotion';
import {tween, useT} from './Origin';
import {a, b, Art, Shot, Words} from './motion';

const card = (x: number, y: number, w: number, h: number, bg = '#fff'): React.CSSProperties => ({
  position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, background: bg,
  color: bg === '#fff' ? '#111' : '#fff', borderRadius: 26, display: 'flex',
  alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontSize: 36,
  fontWeight: 900, padding: 20, boxSizing: 'border-box',
  boxShadow: '0 24px 40px rgba(0,0,0,.35)'});

// A post pulled left and right by competing demands
const Pull = () => {
  const t = useT();
  const pull = (b(t, 454.5) - b(t, 456.8) * 2 + b(t, 459.9) * 2 - b(t, 462.3) * 2) * 90;
  const demands: [string, number, number, number][] = [
    ['Fewer restrictions', 454.5, 220, 210], ['Remove harmful content', 456.8, 1060, 210],
    ['“You censor us”', 459.9, 220, 520], ['“Dangerous ideas spread”', 462.3, 1060, 520]];
  return (
    <>
      <div style={{...card(640 - pull, 360, 340, 400), transform:
        `scale(${a(t, 454.2)}) rotate(${-pull / 18}deg)`}}>A single post</div>
      {demands.map(([text, at, x, y]) => {
        const p = a(t, at - 0.1);
        return (
          <div key={text} style={{...card(x, y, 340, 160, '#111'),
            transform: `translateX(${(1 - p) * (x < 640 ? -600 : 600)}px)`}}>{text}</div>
        );
      })}
    </>
  );
};

const Groups = () => {
  const t = useT();
  const list: [string, string, number, number][] = [
    ['parent', 'Parents worry', 464.6, 250], ['politician', 'Politicians argue', 468, 640],
    ['advertiser', 'Advertisers worry', 471.2, 1030]];
  return (
    <>
      {list.map(([n, text, at, x]) => {
        const p = a(t, at - 0.1);
        return (
          <div key={n} style={{transform: `translateY(${(1 - p) * 720}px)`,
            position: 'absolute', inset: 0}}>
            <Art name={n} x={x} y={320} w={360} h={430} />
            <div style={card(x, 610, 340, 100)}>{text}</div>
          </div>
        );
      })}
    </>
  );
};

const Every = () => {
  const t = useT();
  const names = ['Users', 'Creators', 'Parents', 'Politicians', 'Advertisers', 'Critics'];
  const together = b(t, 479.4, 1.4);
  return (
    <>
      {names.map((n, i) => {
        const ang = (i / 6) * Math.PI * 2 + (t - 475) * 0.18;
        const p = a(t, 475.3 + i * 0.15);
        const r = p * (1 - together * 0.35);
        return (
          <div key={n} style={card(640 + Math.cos(ang) * 470 * r,
            360 + Math.sin(ang) * 250 * r, 250, 100, i % 2 ? '#111' : '#fff')}>{n}</div>
        );
      })}
      <div style={{...card(640, 360, 300, 140, '#a81812'),
        transform: `scale(${a(t, 479.4)})`}}>One decision</div>
    </>
  );
};

// An action, then the accusation that follows it
const Dilemma = ({at, then, action, result, remove}:
  {at: number; then: number; action: string; result: string; remove?: boolean}) => {
  const t = useT();
  const act = b(t, at + 0.5);
  const hit = a(t, then - 0.1, 0.8);
  return (
    <>
      <div style={{...card(640, 300, 520, 300), opacity: remove ? 1 - act * 0.75 : 1,
        transform: remove ? `translateX(${-act * 260}px) rotate(${-act * 8}deg)`
          : `translateY(${-act * 40}px)`}}>
        <div style={{fontSize: 52}}>{action}</div>
      </div>
      <div style={{...card(640, 540, 820, 130, '#a81812'), fontSize: 50, opacity: hit,
        transform: `scale(${1.6 - hit * 0.6}) rotate(-3deg)`}}>{result}</div>
    </>
  );
};

const Bars = ({at, up}: {at: number; up?: boolean}) => {
  const t = useT();
  const p = b(t, at, 1.4);
  return (
    <>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const start = up ? 60 : 300 - i * 12;
        const end = up ? 90 + i * 55 : 130 - i * 18;
        const h = start + (end - start) * p;
        return (
          <div key={i} style={{position: 'absolute', left: 70 + i * 40, top: 470 - h,
            width: 28, height: h, borderRadius: 8, background: '#0f4a40'}} />
        );
      })}
    </>
  );
};

const Balance = () => {
  const t = useT();
  const tilt = -14 * a(t, 508.8) + 14 * b(t, 510.4);
  const rad = (tilt * Math.PI) / 180;
  return (
    <>
      <div style={{position: 'absolute', left: 628, top: 300, width: 24, height: 250,
        background: '#111', borderRadius: 12}} />
      <div style={{position: 'absolute', left: 240, top: 292, width: 800, height: 16,
        background: '#111', borderRadius: 8, transform: `rotate(${tilt}deg)`}} />
      {([['Influence', -1], ['Responsibility', 1]] as const).map(([n, d]) => (
        <div key={n} style={card(640 + d * 400 * Math.cos(rad),
          210 + d * 400 * Math.sin(rad), 330, 130)}>{n}</div>
      ))}
      <Words y={650} size={52} list={[[508.8, 'Enormous influence'], [510.4, 'enormous responsibility'],
        [513.9, 'Explain your choices'], [515.7, 'Face the consequences']]} />
    </>
  );
};

// More people affected, more who disagree
const Ripple = () => {
  const t = useT();
  const grow = a(t, 522.3, 3);
  const angry = tween(t, 524.2, 528, 0, 1);
  return (
    <>
      {Array.from({length: 120}, (_, i) => {
        const r = Math.sqrt(i + 1) * 52 * grow;
        const ang = i * 2.4 + (t - 522) * 0.08;
        return (
          <div key={i} style={{position: 'absolute', width: 20, height: 20, borderRadius: 10,
            left: 630 + Math.cos(ang) * r * 1.2, top: 330 + Math.sin(ang) * r * 0.62,
            background: (i * 37) % 100 < angry * 55 ? '#e0352b' : '#fff'}} />
        );
      })}
      <div style={{position: 'absolute', left: 575, top: 295, width: 130, height: 90,
        borderRadius: 20, background: '#1877f2', transform: `scale(${1 + b(t, 526.4) * 0.5})`}} />
      <Words y={660} size={50} list={[[522.3, 'The more people you affect,'],
        [524.2, 'the more will disagree.'], [526.4, 'The more power you have,'],
        [528, 'the harder it is to say'], [529.9, 'your decisions don’t matter.']]} />
    </>
  );
};

export const Moderation = () => (
  <AbsoluteFill>
    <Shot dark from={435.6} to={443}>
      <Words list={[[435.7, 'Privacy was only one front'], [437.1, 'in the battle over influence.'],
        [438.7, 'Another question'], [440.3, 'was getting harder to avoid.']]} />
    </Shot>
    <Shot from={443.2} to={451}>
      <Art name="child" x={940} y={370} w={520} h={560} />
      <div style={{position: 'absolute', left: 80, top: 220, width: 560, fontSize: 70,
        fontWeight: 900, lineHeight: 1.15}}>What responsibility does a company have?</div>
      <Words y={650} size={40} list={[[446.1, 'When it’s part of everyday life'],
        [448.6, 'especially for children']]} />
    </Shot>
    <Shot from={451.2} to={454.2}>
      <Art name="crowd" x={640} y={310} w={1100} h={520} />
      <Words y={660} list={[[451.2, 'Imagine running a platform'], [452.3, 'used by billions']]} />
    </Shot>
    <Shot from={454.5} to={464.4}><Pull /></Shot>
    <Shot from={464.6} to={475}><Groups /></Shot>
    <Shot from={475.3} to={483.6}><Every /></Shot>
    <Shot from={483.8} to={488}>
      <Dilemma remove at={483.8} then={486.3} action="Remove the post" result="Censorship!" />
    </Shot>
    <Shot from={488.3} to={491.5}>
      <Dilemma at={488.3} then={489.8} action="Leave it up" result="Irresponsible!" />
    </Shot>
    <Shot from={491.7} to={496.5}>
      <Bars at={494.4} />
      <Dilemma at={491.7} then={494.4} action="Change the algorithm" result="My reach collapsed!" />
    </Shot>
    <Shot from={496.7} to={503.4}>
      <Bars up at={499.2} />
      <Dilemma at={496.7} then={499.2} action="Leave it alone" result="Engagement over well-being!" />
    </Shot>
    <Shot dark from={503.7} to={508.5}>
      <Words list={[[503.7, 'No easy answers.'], [505.3, 'But pressure doesn’t excuse'],
        [506.8, 'every decision.']]} />
    </Shot>
    <Shot from={508.8} to={518}><Balance /></Shot>
    <Shot dark from={518.2} to={522}>
      <Words list={[[518.2, 'It reveals a difficult truth'], [520.7, 'about leadership.']]} />
    </Shot>
    <Shot dark from={522.3} to={531.9}><Ripple /></Shot>
  </AbsoluteFill>
);
