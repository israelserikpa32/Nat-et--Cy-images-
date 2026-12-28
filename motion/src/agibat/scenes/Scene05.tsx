import React from 'react';
import {AbsoluteFill, Easing, Img} from 'remotion';
import TL from '../timeline.json';
import {bump, C, centered, Disc, eIn, eIO, f, Mention, mix, Move, NavyHill, prog, type, useT} from '../lib';

const S = TL.s5;
const WORDS = [
  {text: 'Réhabilitation', y: 1260, color: C.white},
  {text: 'Aménagement', y: 1420, color: C.white},
  {text: 'Construction', y: 1580, color: C.sky2},
];
/** DÉPLACEMENT au départ plus vif : la photo se découvre dès les premières images. */
const eOpen = Easing.bezier(0.35, 0, 0.3, 1);
const SIZE = 124, PAD = 30;

/** Mot en contour qui monte sous un masque, puis se remplit de gauche à droite quand la voix le dit. */
const Word: React.FC<{i: number}> = ({i}) => {
  const t = useT(), w = WORDS[i], a = S.outline[i], b = S.fill[i];
  if (t < a) return null;
  const up = prog(t, a, a + S.outlineDur), fill = prog(t, b, b + S.fillDur);
  const s = (1 + 0.06 * prog(t, b - 0.05, b + 0.02, eIO) * (1 - fill)) * (1 + 0.04 * bump(t, S.jump, S.jumpDur));
  const line: React.CSSProperties = {...type(SIZE, C.navy), paintOrder: 'stroke fill', WebkitTextStroke: `${8 * (1 - fill)}px ${w.color}`};
  return (
    <div style={{position: 'absolute', ...centered(w.y - PAD), height: SIZE + 2 * PAD, overflow: up < 1 ? 'hidden' : undefined, transform: `scale(${s})`}}>
      <div style={{position: 'relative', display: 'inline-block', marginTop: PAD, transform: `translateY(${(1 - up) * (SIZE + PAD)}px)`}}>
        <div style={line}>{w.text}</div>
        {fill > 0 && <div style={{position: 'absolute', left: 0, top: 0, ...type(SIZE, w.color), clipPath: `inset(-30px ${(1 - fill) * 104 - 4}% -30px -4%)`}}>{w.text}</div>}
      </div>
    </div>
  );
};

/** Descente de la courbe marine vers sa place de la scène 6 (qui la redessine devant la femme). */
export const hillDown = (t: number) => {
  const p = prog(t, S.exit, S.exitEnd, eIO);
  return {x: mix(-460, -310, p), y: mix(1140, 1680, p), d: mix(2000, 1700, p)};
};

/** 15,56 → 22,50 s : l'échafaudage, puis les ouvriers. Les mots, d'abord en contour, se remplissent un à un. */
export const Scene05: React.FC = () => {
  const t = useT();
  const travel = prog(t, S.start, S.travelEnd, eIO), push = mix(1, 1.08, prog(t, S.push, S.push + S.pushDur, eIO));
  const notch = S.notch.reduce((m, a, i) => m + (i < 2 ? 0.03 : 0.02) * prog(t, a, a + S.notchDur), 0);
  // grossissement total : 1,11 au plus, autour du visage
  const crew = 1 + 0.03 * prog(t, S.sweepEnd, S.exit, eIO) + notch;
  const white = prog(t, S.exit, S.cover, eIO);
  const hill = mix(-158, 1140, prog(t, S.reveal, S.curveEnd, eOpen));
  return (
    <AbsoluteFill style={{background: C.navy}}>
      {t < S.sweepMid ? (
        <Img src={f('echafaudage_13890649.jpg')} style={{position: 'absolute', left: -180, top: 0, width: 1440, maxWidth: 'none', transformOrigin: '660px 850px', transform: `translateY(${-220 * (1 - travel)}px) scale(${push})`}} />
      ) : (
        <Img src={f('chantier_ouvriers_hd.jpg')} style={{position: 'absolute', left: -679, top: -1250, width: 2224, maxWidth: 'none', transformOrigin: '1349px 1750px', transform: `scale(${crew})`}} />
      )}
      {t >= S.sweep && t < S.sweepEnd && (
        <Move id="sweep" style={{left: 540 - 1500, top: 650 - 1500, width: 3000, height: 3000}} f={(u) => ({x: mix(2080, -2080, prog(u, S.sweep, S.sweepEnd, eIO))})}>
          <Disc x={0} y={0} d={3000} color={C.sky} />
        </Move>
      )}
      {t < TL.s6.woman && <Mention />}
      {white > 0 && <Disc x={540 - 1300} y={mix(1250, -160, white)} d={2600} color={C.white} />}
      {t < S.exit ? <NavyHill y={hill} /> : <NavyHill {...hillDown(t)} />}
      {t < S.textOut + S.textOutDur && (
        <Move id="words" style={{width: 1080, height: 1920}} f={(u) => ({y: 760 * prog(u, S.textOut, S.textOut + S.textOutDur, eIn)})}>
          {WORDS.map((_, i) => <Word key={i} i={i} />)}
        </Move>
      )}
    </AbsoluteFill>
  );
};
