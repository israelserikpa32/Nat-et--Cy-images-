import React from 'react';
import {AbsoluteFill} from 'remotion';
import TL from '../timeline.json';
import {Bg, Burst, C, Chip, ChipBurst, HandStroke, Move, SHADOW, Svg, Title, eSwift, spr, useT} from '../lib';
import {Cloth, Warp} from '../Defile';
import {Scrap, Scraps, at, launch} from '../Confetti';

const S = TL.s5, B = TL.beat;
const bump = (y: number, a: number, b: number) => (y <= a || y >= b ? 0 : Math.sin((Math.PI * (y - a)) / (b - a)) ** 1.6);
const swing = (t: number, k = 0) => Math.sin((t / (2 * B)) * Math.PI * 2 + k);

/* ---------- sauts ---------- */
type Hop = {peak: number; d: number; h: number};
/** Sauts : la femme s'échauffe, grand saut de « fête », petit saut chacun son tour, saut général sur « élégants », dernier sous le ruban. */
const hops = (i: number): Hop[] => [
  {peak: S.warm - 0.13, d: 0.13, h: i ? 0 : 40},
  {peak: S.jump[i], d: 0.19, h: 74},
  {peak: S.land[i] - 0.15, d: 0.15, h: 48},
  {peak: S.jump2, d: 0.17, h: 44},
  {peak: S.last - 0.13, d: 0.13, h: i === 2 ? 0 : 34},
];
const air = (t: number, H: Hop[]) => H.reduce((a, {peak, d, h}) => a + h * Math.max(0, 1 - ((t - peak) / d) ** 2), 0);
/** Écrasement : élan avant le saut, réception amortie après. */
const squash = (t: number, H: Hop[], arrive: number) => {
  const land = (T: number, k: number) => (t > T ? k * Math.exp(-10 * (t - T)) * Math.cos((t - T) * 20) : 0);
  return H.reduce((a, {peak, d, h}) => {
    const u = (t - (peak - d - 0.11)) / 0.11;
    return a + (h ? 0.03 * (u > 0 && u < 1 ? Math.sin(Math.PI * u) : 0) + land(peak + d, h / 1700) : 0);
  }, land(arrive, 0.04));
};
/** Souffle dans le tissu après chaque réception. */
const puff = (t: number, i: number) => Math.min(1, [S.in[i], ...hops(i).filter((q) => q.h).map((q) => q.peak + q.d * 0.4)].reduce((a, T) => a + (t > T ? Math.exp(-4 * (t - T)) * Math.min(1, (t - T) / 0.07) : 0), 0));

/* ---------- les trois tenues ---------- */
type One = {img: string; w: number; h: number; height: number; x: number; feet: number; foot: number; lean: number; warp?: Warp; run?: number};
// Ordre : femme au centre (devant), costume à gauche, boubou à droite.
const TRIO: One[] = [
  {img: '28649427-net.png', w: 631, h: 1337, height: 1125, x: 494, feet: 1890, foot: 300, lean: 2.2,
    warp: (t, y) => ({sx: 1 + bump(y, 420, 1000) * (0.02 + 0.03 * swing(t) + 0.09 * puff(t, 0)), dx: 8 * bump(y, 420, 1000) * swing(t, -y / 150), cx: 320})},
  {img: '9512950-net.png', w: 495, h: 1431, height: 1180, x: 240, feet: 1862, foot: 235, lean: 1.3},
  {img: '37283126-net.png', w: 635, h: 1441, height: 1180, x: 787, feet: 1866, foot: 340, lean: -1.4, run: 0.35,
    warp: (t, y) => ({sx: 1 + bump(y, 560, 1330) * (0.01 + 0.02 * swing(t) + 0.05 * puff(t, 2)) + 0.03 * bump(y, 230, 620) * puff(t, 2), cx: 402})},
];
const Person: React.FC<{i: number}> = ({i}) => {
  const t = useT(), p = TRIO[i], H = hops(i), W = (p.height * p.w) / p.h, T = S.in[i];
  const run = p.run ?? 0.28;
  if (t < T - run - 0.02) return null;
  const up = (u: number) => 1500 * (1 - spr(u, T - run, (17 * 0.28) / run, 0.78)), a = air(t, H), sq = squash(t, H, T);
  const tilt = (p.lean * a) / 74 + 0.9 * swing(t / 2, i * 2), ground = Math.max(0, 1 - Math.abs(up(t)) / 300), sh = 1 - a / 150;
  return (
    <>
      <Svg style={{filter: 'blur(9px)'}}>
        <ellipse cx={p.x - W / 2 + (p.foot / p.w) * W} cy={p.feet - 12} rx={W * 0.36 * sh} ry={17 * sh} fill={C.ink} opacity={0.3 * ground * sh} />
      </Svg>
      <Move id={`trio${i}`} blur={0.8} style={{left: p.x - W / 2, top: p.feet - p.height, width: W, height: p.height}} f={(u) => ({y: up(u) - air(u, H)})}>
        <div style={{position: 'absolute', inset: 0, transformOrigin: `${(p.foot / p.w) * 100}% 97%`, transform: `rotate(${tilt}deg) scale(${1 + 0.6 * sq}, ${1 - sq})`}}>
          <Cloth src={p.img} w={p.w} h={p.h} warp={p.warp} filter={SHADOW} />
        </div>
      </Move>
    </>
  );
};

/* ---------- confettis ---------- */
/** Titre et cercle, vague comprise : un confetti dont le bord passerait à moins de 20 px est écarté d'office. */
const TITLE = [[140, 155, 940, 312], [55, 308, 1045, 482]];
const clear = (p: Scrap) => {
  for (let u = 0; u < 1.7; u += 0.02) {
    const q = at(p, u), m = 20 + 30 * p.s;
    if (TITLE.some(([a, b, c, d]) => q.x > a - m && q.x < c + m && q.y > b - m && q.y < d + m)) return false;
    if (u > 0.55 && q.y < 520 && q.x < 1110 && q.y > -30) return false;
  }
  return true;
};
const SCRAPS = [...launch(4, 1020, 250, 20, -85, -15, 1500, 3, clear), ...launch(9, 860, 575, 110, 5, 175, 900, 57, clear), ...launch(7, 70, 585, 40, -20, 95, 800, 211, clear)];

/** Centre du mot « fête ». */
const F = {x: 868, y: 404};
const RING = `M${F.x - 60} ${F.y - 62}C${F.x + 60} ${F.y - 84} ${F.x + 172} ${F.y - 50} ${F.x + 172} ${F.y + 4}C${F.x + 172} ${F.y + 66} ${F.x + 20} ${F.y + 76} ${F.x - 60} ${F.y + 66}C${F.x - 112} ${F.y + 58} ${F.x - 120} ${F.y - 2} ${F.x - 110} ${F.y - 22}C${F.x - 94} ${F.y - 56} ${F.x - 30} ${F.y - 78} ${F.x + 30} ${F.y - 76}`;
/** Le cercle suit la hauteur du mot : bond de « fête », puis vague du titre (mêmes courbes que Title). */
const Ring: React.FC = () => {
  const t = useT(), x = t - S.burst + 0.08, b = x > 0 ? Math.exp(-6.5 * x) * Math.sin(Math.min(x, 0.6) * 17) * 1.5 : 0;
  const w = (t - S.wave - 0.12 - 12.5 * S.line2Step) / 0.42, up = w <= 0 || w >= 1.5 ? 0 : w < 1 ? Math.sin(Math.PI * w) : -0.12 * Math.sin((Math.PI * (w - 1)) / 0.5);
  return <Svg style={{transform: `translateY(${-30 * b - 29 * up}px)`}}><HandStroke d={RING} from={S.ring} dur={S.ringDur} w={13} ease={eSwift} /></Svg>;
};
/** Dernière pastille : elle se pose avant « élégants », puis rebondit avec tout le monde. */
const Elegant: React.FC = () => {
  const t = useT(), x = t - S.jump2 + 0.05, b = x > 0 ? Math.exp(-7 * x) * Math.sin(x * 18) : 0;
  return (
    <div style={{position: 'absolute', inset: 0, transformOrigin: '540px 545px', transform: `scale(${1 + 0.08 * b})`}}>
      <Chip id="elegants" text="toujours élégants !" at={S.chip} left={215} top={494} width={650} size={50} tilt={-1.5} />
    </div>
  );
};
export const Scene05: React.FC = () => (
  <AbsoluteFill>
    <Bg seed={8} />
    <Svg>
      <Scraps pieces={SCRAPS} hit={S.burst - 0.06} />
      <Burst x={540} y={1180} at={S.burst - 0.02} r={560} n={26} len={80} w={17} a0={4} a1={364} />
      <Burst x={540} y={1240} at={S.jump2 - 0.02} r={520} n={18} len={60} w={14} a0={10} a1={370} />
    </Svg>
    <Person i={1} />
    <Person i={2} />
    <Person i={0} />
    <Ring />
    <Title text="Au travail" top={164} size={150} at={S.name} step={S.nameStep} from={-170} w={21} z={0.58} waves={[S.wave]} />
    <Title text="comme à la fête" top={334} size={110} at={S.line2} step={S.line2Step} from={120} w={23} z={0.6} bump={{i: 11, at: S.burst}} waves={[S.wave + 0.12]} />
    <Elegant />
    <ChipBurst y={545} width={650} at={S.chip + 0.02} />
    <ChipBurst y={545} width={650} at={S.jump2} />
  </AbsoluteFill>
);
