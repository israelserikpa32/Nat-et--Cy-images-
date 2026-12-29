import React from 'react';
import {AbsoluteFill} from 'remotion';
import TL from '../timeline.json';
import {C, centered, Disc, eIn, eIO, Logo, MaskText, mix, Move, NavyHill, prog, type, useT} from '../lib';
import {hillDown} from './Scene05';

const S = TL.s7;
const TAB: React.CSSProperties = {fontVariantNumeric: 'tabular-nums'};
/** Largeur de « -nous » en em (Geist 850, espacement -0,04), pour ouvrir le mot de façon continue. */
const NOUS = 2.702;

/** Il rapetisse d'abord sur place, puis descend au même pas que le bloc des numéros : les deux mots ne se chevauchent jamais. */
/** « Appelez » devient « Appelez-nous » dans sa pilule : le texte est marine dehors, blanc dedans, toujours lisible. */
const Button: React.FC = () => {
  const t = useT(), p = prog(t, S.pill, S.pill + S.pillDur, eIO), open = prog(t, S.pill + 0.06, S.pill + S.pillDur, eIO);
  const size = mix(230, 90, p), cy = mix(535, 880, prog(t, S.block, S.block + S.blockDur, eIO)), w = 700 * open, h = 150 * Math.min(1, open * 1.25);
  const label = (color: string) => (
    <div style={{position: 'absolute', ...centered(cy - size / 2), ...type(size, color)}}>
      Appelez<span style={{display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', width: p < 1 ? `${NOUS * p}em` : undefined}}>-nous</span>
    </div>
  );
  return (
    <>
      {p < 1 && label(C.navy)}
      {open > 0 && (
        <AbsoluteFill style={{clipPath: `inset(${cy - h / 2}px ${540 - w / 2}px ${1920 - cy - h / 2}px ${540 - w / 2}px round 90px)`, background: C.navy}}>{label(C.white)}</AbsoluteFill>
      )}
    </>
  );
};

/** « AGIBAT » devient le bloc des numéros : les lettres s'épaississent, se soudent, puis le bloc de même couleur les avale. */
const Block: React.FC = () => {
  const t = useT(), p = prog(t, S.block, S.block + S.blockDur, eIO), cy = mix(780, 1170, p);
  const melt = prog(t, S.block, S.block + 0.17, eIO), q = Math.max(0, (p - 0.2) / 0.8), w = mix(800, 972, q), h = mix(130, 370, q);
  const hit = 0.04 * prog(t, S.impact, S.impact + 0.09) * (1 - prog(t, S.impact + 0.09, S.impactHit, eIn));
  return (
    <AbsoluteFill style={{transformOrigin: '540px 1170px', transform: `scale(${1 + hit})`}}>
      {p < 0.7 && (
        <svg viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, overflow: 'visible'}}>
          <text x={540} y={0} textAnchor="middle" transform={`translate(540 ${mix(780, 1170, p)}) scale(${mix(1, 0.72, p)}) translate(-540 85.2)`} style={type(240)} fill={C.red} stroke={C.red} strokeWidth={70 * melt} strokeLinejoin="round">AGIBAT</text>
        </svg>
      )}
      {q > 0 && <div style={{position: 'absolute', left: 540 - w / 2, top: cy - h / 2, width: w, height: h, borderRadius: 52, background: C.red}} />}
      <MaskText text="+225 01 61 95 85 14" y={1050} size={88} at={S.num1} dur={S.numDur} track={-0.02} style={TAB} />
      <MaskText text="+225 05 84 40 38 11" y={1210} size={88} at={S.num2} dur={S.numDur} track={-0.02} style={TAB} />
      <div style={{position: 'absolute', left: 190, top: 1168, width: 700, height: 4, background: 'rgba(255,255,255,.4)', transform: `scaleX(${prog(t, S.rule, S.rule + S.textDur)})`}} />
    </AbsoluteFill>
  );
};

/** 25,20 → 32,50 s : la carte finale. Plus rien ne bouge à partir de l'image 834 (27,8 s). */
export const Scene07: React.FC = () => {
  const t = useT(), l = prog(t, S.logo, S.logo + S.logoDur, eIO), c = prog(t, S.curve, S.curve + S.curveDur, eIO), a = hillDown(t);
  const k = 1 - l, info = {weight: 650, track: -0.02, color: C.navy, dur: S.textDur};
  return (
    <AbsoluteFill style={{background: t >= TL.windows[5][1] - 0.05 ? C.white : undefined}}>
      {t >= S.sky && <Move id="corner" style={{width: 760, height: 760}} f={(u) => ({x: mix(1080, 760, prog(u, S.sky, S.sky + S.skyDur)), y: mix(-760, -420, prog(u, S.sky, S.sky + S.skyDur))})}><Disc x={0} y={0} d={760} color={C.sky} /></Move>}
      <NavyHill x={mix(a.x, -460, c)} y={mix(a.y, 1660, c)} d={mix(a.d, 2000, c)} />
      <Block />
      <Button />
      <MaskText text="Agence de gestion immobilière," y={635} size={52} at={S.trade[0]} {...info} weight={700} />
      <MaskText text="de bâtiment et travaux publics" y={700} size={52} at={S.trade[1]} {...info} weight={700} />
      <MaskText text="agibatsarl20@gmail.com" y={1420} size={58} at={S.mail} {...info} />
      <MaskText text="Facebook : résidences Agibat" y={1520} size={58} at={S.facebook} {...info} />
      <div style={{position: 'absolute', left: mix(54, 220, l), top: mix(72, 100, l), width: mix(330, 640, l), height: mix(258, 505, l), borderRadius: 34, background: `rgba(255,255,255,${k})`, boxShadow: k > 0.01 ? `0 14px 34px rgba(0,0,0,${0.27 * k})` : undefined}} />
      <Logo width={mix(300, 620, l)} height={mix(235, 485, l)} style={{position: 'absolute', left: mix(69, 230, l), top: mix(83, 110, l)}} />
    </AbsoluteFill>
  );
};
