import React from 'react';
import {AbsoluteFill, Easing, Img} from 'remotion';
import TL from '../timeline.json';
import {bump, C, centered, eIn, eIO, f, Mention, mix, Move, NavyHill, prog, type, useT} from '../lib';
import {hillDown} from './Scene05';

const S = TL.s6;
const HORN = {x: 1000, y: 1178};
const cam = (t: number) => mix(mix(1.45, 1.5, prog(t, S.woman + S.womanDur, S.back, eIO)), 1, prog(t, S.back, S.back + S.backDur, eIO)) * mix(1, 1.02, prog(t, S.back + S.backDur, S.exit, eIO));

/** Onde du cri : anneau épais qui part du pavillon et sort du cadre. Arrivée plus douce qu'ENTRÉE, sinon l'onde ne dure que 2 images. */
const eWave = Easing.bezier(0.25, 0.5, 0.5, 1);
const Wave: React.FC<{at: number; color: string; far: number}> = ({at, color, far}) => {
  const t = useT(), p = prog(t, at, at + S.waveDur, eWave);
  return t < at || p >= 0.999 ? null : <circle cx={HORN.x} cy={HORN.y} r={mix(40, far, p)} fill="none" stroke={color} strokeWidth={mix(60, 120, p)} />;
};

/** Mot qui sort du pavillon en arc : il monte d'abord, puis glisse vers sa place. */
const Shouted: React.FC<{id: string; text: string; y: number; size: number; at: number; color: string; pulse?: number}> = ({id, text, y, size, at, color, pulse}) => {
  const t = useT(), P = (u: number) => prog(u, at, at + S.wordDur);
  if (t < at) return null;
  return (
    <Move id={id} reach={420} style={{...centered(y), ...type(size, color)}}
      f={(u) => {
        const p = P(u);
        return {x: (HORN.x - 540) * (1 - p ** 1.7), y: (HORN.y - y - size / 2) * (1 - p), s: mix(0.15, 1, p) * (1 + (pulse ? 0.03 * bump(u, pulse, 0.3) : 0)), r: 14 * (1 - p), o: prog(u, at - 0.03, at + 0.03)};
      }}>{text}</Move>
  );
};

/** 22,28 → 25,50 s : gros plan, le cri, le recul, les mots sortent du pavillon. Les mots passent ensuite à la scène 7. */
export const Scene06: React.FC = () => {
  const t = useT(), out = prog(t, S.exit, S.exit + S.exitDur, eIn);
  const x = t - S.shout, shake = x > 0 && x < S.shoutDur ? 1.5 * Math.sin((x / S.shoutDur) * Math.PI * 4) * (1 - x / S.shoutDur) : 0;
  return (
    <AbsoluteFill style={{background: t >= TL.s5.exitEnd ? C.white : undefined}}>
      <AbsoluteFill style={{transformOrigin: '540px 1680px', transform: `scale(${cam(t)})`}}>
        {t < S.wavesEnd + 0.2 && (
          <svg viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, overflow: 'visible'}}>
            {S.waves.map((a, i) => <Wave key={i} at={a} color={i % 2 ? C.red : C.sky} far={i < 2 ? 1180 : 1640} />)}
          </svg>
        )}
        {out < 1 && <Move id="woman" style={{width: 1080, height: 1920}} f={(u) => ({y: 760 * (1 - prog(u, S.woman, S.woman + S.womanDur)) + 1150 * prog(u, S.exit, S.exit + S.exitDur, eIn)})}>
          <Img src={f('megaphone_net.png')} style={{position: 'absolute', left: -400, top: 853, width: 1600, maxWidth: 'none', transformOrigin: '940px 827px', transform: `rotate(${shake}deg)`}} />
        </Move>}
      </AbsoluteFill>
      <NavyHill {...hillDown(t)} />
      {t < S.tag + S.tagDur && <Move id="mention6" style={{width: 1080, height: 1920}} f={(u) => ({y: -200 * prog(u, S.tag, S.tag + S.tagDur, eIn)})}><Mention /></Move>}
      {t < TL.s7.logo - 0.001 && <>
        <Shouted id="appelez" text="Appelez" y={420} size={230} at={S.call} color={C.navy} />
        <Shouted id="agibat6" text="AGIBAT" y={660} size={240} at={S.name} color={C.red} pulse={S.pulse} />
      </>}
    </AbsoluteFill>
  );
};
