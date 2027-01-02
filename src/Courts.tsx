import React from 'react';
import {AbsoluteFill, Easing} from 'remotion';
import {tween, useT} from './Origin';
import {a, b, Art, Shot, Words} from './motion';

const box = (x: number, y: number, w: number, h: number, bg = '#fff'): React.CSSProperties => ({
  position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, background: bg,
  color: bg === '#fff' ? '#111' : '#fff', borderRadius: 26, display: 'flex',
  alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontSize: 36,
  fontWeight: 900, padding: 20, boxSizing: 'border-box',
  boxShadow: '0 24px 40px rgba(0,0,0,.35)'});

const Lawsuits = () => {
  const t = useT();
  const from: [string, number, number, number][] = [['Families', 539.6, 190, 180],
    ['School districts', 540.3, 1090, 180], ['State governments', 541.2, 190, 480]];
  return (
    <>
      <Art name="courthouse" x={640} y={300} w={560} h={440}
        style={{transform: `scale(${a(t, 538)})`}} />
      {from.map(([n, at, x, y]) => {
        const p = a(t, at - 0.1);
        return <div key={n} style={{...box(x, y, 320, 110, '#111'),
          transform: `translateX(${(1 - p) * (x < 640 ? -500 : 500)}px)`}}>{n}</div>;
      })}
      <Words y={650} size={48} list={[[542.3, 'Lawsuits'], [543.7, 'alleging social platforms'],
        [544.9, 'harmed young people'], [546.4, 'and were designed'],
        [547.6, 'to encourage excessive use']]} />
    </>
  );
};

const Verdict = ({at, place, amount, label, note}:
  {at: number; place: string; amount: number; label: string; note: string}) => {
  const t = useT();
  const hit = b(t, at + 0.2, 0.7);
  const n = Math.round(tween(t, at + 1.5, at + 4.5, 0, amount, Easing.out(Easing.cubic)));
  return (
    <>
      <Art name="gavel" x={230} y={360} w={340} h={300}
        style={{transform: `translateY(${(1 - hit) * -300}px) rotate(${(1 - hit) * -50}deg)`}} />
      <div style={{position: 'absolute', left: 440, top: 150, width: 780}}>
        <div style={{fontSize: 36, fontWeight: 800, color: '#0f4a40'}}>{place}</div>
        <div style={{fontSize: 190, fontWeight: 900, fontVariantNumeric: 'tabular-nums'}}>
          ${n}M
        </div>
        <div style={{fontSize: 40, fontWeight: 900}}>{label}</div>
        <div style={{fontSize: 30, marginTop: 24, opacity: a(t, at + 4)}}>{note}</div>
      </div>
    </>
  );
};

// A neat explanation that breaks in two
const Easy = () => {
  const t = useT();
  const crack = b(t, 617.8, 1);
  return (
    <>
      {[-1, 1].map((d) => (
        <div key={d} style={{...box(640, 330, 860, 260), fontSize: 56,
          clipPath: d < 0 ? 'polygon(0 0,52% 0,46% 40%,54% 65%,48% 100%,0 100%)'
            : 'polygon(52% 0,100% 0,100% 100%,48% 100%,54% 65%,46% 40%)',
          boxShadow: 'none',
          transform: `translate(${d * crack * 130}px,${crack * 60}px) rotate(${d * crack * 9}deg)`}}>
          “Hated because he’s successful”
        </div>
      ))}
      <Words y={640} size={48} list={[[609.7, 'The easy version'], [611.8, 'breaks down.'],
        [613.3, 'It’s tempting to say it.'], [617.8, 'Too convenient.']]} />
    </>
  );
};

const Voices = () => {
  const t = useT();
  const list: [string, number][] = [['Envy', 620.8], ['Exaggeration', 622.3], ['Little knowledge', 624.6]];
  const harm = a(t, 627.6);
  return (
    <>
      {list.map(([n, at], i) => (
        <div key={n} style={{...box(250 + i * 390, 190, 340, 130), opacity: a(t, at) * (1 - harm * 0.65),
          transform: `translateY(${(1 - a(t, at)) * 200 - harm * 40}px)`}}>{n}</div>
      ))}
      <div style={{...box(640, 450, 760, 230, '#a81812'), fontSize: 62,
        transform: `translateY(${(1 - harm) * 500}px) scale(${1 + b(t, 631.3) * 0.12})`}}>
        People who believe they were harmed
      </div>
      <Words y={690} size={44} list={[[631.3, 'Those voices deserve to be heard.']]} />
    </>
  );
};

const Attention = () => {
  const t = useT();
  const grow = b(t, 639.5, 1.4) + b(t, 642.9, 1.4);
  const d = 150 + grow * 190;
  return (
    <>
      <div style={{position: 'absolute', left: 640 - d, top: 310 - d, width: d * 2, height: d * 2,
        borderRadius: d, background: '#111'}} />
      <div style={{position: 'absolute', top: 285, width: 1280, textAlign: 'center', color: '#fff',
        fontSize: 48, fontWeight: 900}}>Success</div>
      <Art name="magnifier" x={1500 - a(t, 643) * 560} y={340} w={360} h={360} />
      <Words y={690} size={46} list={[[633.8, 'The real lesson is more complicated.'],
        [636.4, 'Success doesn’t make you immune.'], [639, 'It makes consequences bigger,'],
        [642.9, 'and the world pays attention.']]} />
    </>
  );
};

export const Courts = () => (
  <AbsoluteFill>
    <Shot dark from={532.4} to={537.9}>
      <Words list={[[532.4, 'For Zuckerberg,'], [533.5, 'that burden'], [534.4, 'is most visible'],
        [535.8, 'in the debate over young users.']]} />
    </Shot>
    <Shot from={538} to={549.8}><Lawsuits /></Shot>
    <Shot from={550.3} to={555.2}>
      <Art name="teen" x={270} y={370} w={420} h={580} />
      <div style={{...box(840, 330, 680, 330), fontSize: 46}}>
        Meta disputes key allegations and says it works to protect young users.
      </div>
    </Shot>
    <Shot dark from={555.4} to={565.4}>
      <Words list={[[555.4, 'The legal battles'], [557.4, 'brought difficult questions'],
        [558.5, 'into courtrooms.'], [560, 'What did the company know?'],
        [561.6, 'What risks did it recognize?'], [563.4, 'What should it have done?']]} />
    </Shot>
    <Shot from={565.7} to={573.5}>
      <Verdict at={565.7} place="NEW MEXICO · MARCH 2026" amount={375}
        label="Civil penalty against Meta" note="Meta is appealing." />
    </Shot>
    <Shot from={573.8} to={583.8}>
      <Verdict at={573.8} place="CALIFORNIA · JURY VERDICT" amount={6}
        label="Damages against Meta and Google" note="Both companies said they will appeal." />
    </Shot>
    <Shot dark from={584.1} to={589.6}>
      <Words size={72} y={300} list={[[584.1, 'Not the final word'], [585.7, 'on every allegation.'],
        [587.2, 'Meta is challenging.']]} />
      <div style={{position: 'absolute', top: 560, width: 1280, textAlign: 'center', fontSize: 28}}>
        August 2026: a New Mexico judge ordered a further $567M. Meta said it would appeal.
      </div>
    </Shot>
    <Shot from={589.8} to={602.2}>
      <Art name="family" x={640} y={300} w={760} h={500} />
      <Words y={660} size={52} list={[[589.8, 'Still, the stakes are real.'], [592, 'Families are asking:'],
        [594.3, 'were these products'], [596.5, 'safe enough?'], [597.2, 'Behind the statements,'],
        [599.4, 'questions of responsibility.']]} />
    </Shot>
    <Shot from={602.5} to={609.4}>
      <Art name="news2" x={260} y={230} w={420} h={300} style={{transform: 'rotate(-9deg)'}} />
      <Art name="news3" x={1030} y={420} w={460} h={300} style={{transform: 'rotate(8deg)'}} />
      <Art name="founder" x={640} y={340} w={360} h={540} />
      <Words y={690} size={46} list={[[602.5, 'Behind the headlines'], [603.8, 'is a CEO'],
        [604.4, 'whose decisions are examined'], [606.4, 'at a scale few experience.']]} />
    </Shot>
    <Shot from={609.7} to={619.5}><Easy /></Shot>
    <Shot from={619.8} to={633.5}><Voices /></Shot>
    <Shot from={633.8} to={645.6}><Attention /></Shot>
  </AbsoluteFill>
);
