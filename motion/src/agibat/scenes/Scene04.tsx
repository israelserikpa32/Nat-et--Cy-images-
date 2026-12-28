import React from 'react';
import {AbsoluteFill, Img} from 'remotion';
import TL from '../timeline.json';
import {C, centered, Disc, eIO, f, MaskText, Mention, mix, Move, NavyHill, prog, type, useT} from '../lib';

const S = TL.s4;
/** Balancement qui s'éteint en `swing` secondes ; il part vers le bas, donc jamais vers le texte. */
const sway = (t: number, a: number, amp: number) => {
  const x = (t - a) / S.swing;
  return x <= 0 || x >= 1 ? 0 : -amp * Math.sin(x * Math.PI * 4) * (1 - x) ** 1.4;
};

/** 12,18 → 15,61 s : la main tend les clés, un mot à la fois, puis la courbe marine recouvre tout. */
export const Scene04: React.FC = () => {
  const t = useT(), D = S.wordDur, rise = prog(t, S.exit, S.cover, eIO);
  const curve = prog(t, S.curve, S.curve + S.curveDur), drift = prog(t, S.curve + S.curveDur, S.cover, eIO);
  const angle = sway(t, S.hand + 0.12, 2) + sway(t, S.push + 0.05, 1.5);
  return (
    <AbsoluteFill style={{background: C.red}}>
      <Disc x={-700 + 40 * drift} y={mix(1920, 900, curve)} d={1900} color={C.red2} />
      <Move id="hand" reach={600} origin="230px 1500px" style={{width: 1080, height: 1920}}
        f={(u) => ({x: 900 * (1 - prog(u, S.hand, S.hand + S.handDur)), y: 25 * prog(u, S.push, S.push + S.pushDur), s: mix(1.03, 1.1, prog(u, S.push, S.push + S.pushDur))})}>
        <Img src={f('cles.png')} style={{position: 'absolute', left: -520, top: 1080, width: 1600, maxWidth: 'none', transformOrigin: '1640px 520px', transform: `rotate(${angle}deg)`}} />
      </Move>
      {t >= S.words[0] && <Move id="acheter" style={{...centered(360), ...type(210)}} f={(u) => ({x: -1000 * (1 - prog(u, S.words[0], S.words[0] + D[0]))})}>Acheter</Move>}
      {t >= S.words[1] && <Move id="vendre" style={{...centered(560), ...type(210)}} f={(u) => ({x: 1000 * (1 - prog(u, S.words[1], S.words[1] + D[1]))})}>Vendre</Move>}
      {t >= S.words[2] && <Move id="louer" reach={280} style={{...centered(760), ...type(210, C.sky2)}}
        f={(u) => ({s: mix(1.8, 1, prog(u, S.words[2], S.words[2] + D[2])), o: prog(u, S.words[2] - 0.03, S.words[2] + 0.04)})}>Louer</Move>}
      <MaskText text="des biens immobiliers" y={990} size={70} at={S.sub} dur={S.subDur} />
      <Mention />
      {rise > 0 && <NavyHill y={mix(1940, -175, rise)} />}
    </AbsoluteFill>
  );
};
