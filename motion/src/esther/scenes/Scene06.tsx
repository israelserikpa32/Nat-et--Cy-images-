import React from 'react';
import {AbsoluteFill, Img} from 'remotion';
import TL from '../timeline.json';
import {Scrap, Scraps, at, launch} from '../Confetti';
import {Bg, Burst, C, HandStroke, Icon, MONT, Move, SHADOW, Svg, Title, eIO, eIn, eSwift, f, mix, prog, pulse, settle, spr, useT, wiggle} from '../lib';

const S = TL.s6, B = TL.beat, T0 = TL.scenes[5], END = S.final;
/** Rebond amorti à partir de l'instant T : monte tout de suite, posé 0,4 s après. */
const bounce = (t: number, T: number) => (t > T - 0.05 ? Math.exp(-8 * (t - T + 0.05)) * Math.sin((t - T + 0.05) * 20) * 1.7 : 0);

/* ---------- bouton et numéro ---------- */
const PILL = {x: 50, y: 578, w: 980, h: 204};
const GROUPS = ['07', '48', '71', '34', '11'];
/** Contour autour du bouton : il se dessine, puis s'efface dans le même sens ; le dernier reste. */
const Outline: React.FC<{at: number; stay?: boolean}> = ({at, stay}) => {
  const t = useT(), a = prog(t, at, at + 0.55, eIO), b = stay ? 0 : prog(t, at + 0.6, at + 1.15, eIO);
  if (a <= 0.002 || a - b <= 0.002) return null;
  const m = 15, x = PILL.x - m, y = PILL.y - m, w = PILL.w + 2 * m, h = PILL.h + 17 + 2 * m, r = h / 2;
  return <path d={`M${x + w * 0.3} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x + r} ${y}H${x + w * 0.3}`} pathLength={1} fill="none" stroke={C.hot} strokeWidth={11} strokeLinecap="round" strokeDasharray={`${a - b} 2`} strokeDashoffset={-b} />;
};
const Phone: React.FC = () => {
  const t = useT(), open = spr(t, S.pill - 0.12, 25, 0.72), w = mix(PILL.h, PILL.w, open);
  if (t < S.pill - 0.12) return null;
  // Appui : 13 px, puis retour ; le numéro reste lisible.
  const down = prog(t, S.press - 0.07, S.press, eIn) * (1 - spr(t, S.press + 0.06, 20, 0.6)), s = Math.min(1, spr(t, S.pill - 0.12, 30, 0.9)) * (1 + 0.03 * bounce(t, END) - 0.012 * down);
  const ring = prog(t, END - 0.03, END + 0.4), ripple = prog(t, S.press, S.press + 0.4);
  return (
    <>
      <Svg>
        {[ring, ripple].map((q, i) => q > 0 && q < 1 && <rect key={i} x={PILL.x - 46 * q} y={PILL.y - 34 * q} width={PILL.w + 92 * q} height={PILL.h + 17 + 68 * q} rx={PILL.h} fill="none" stroke={C.white} strokeWidth={(i ? 14 : 24) * (1 - q)} />)}
        <Outline at={S.outline[0]} /><Outline at={S.outline[1]} /><Outline at={S.outline[2]} /><Outline at={END - 0.12} stay />
      </Svg>
      <div style={{position: 'absolute', left: PILL.x, top: PILL.y, width: PILL.w, height: PILL.h, transform: `translateY(${13 * down}px) scale(${s})`}}>
        <div style={{position: 'absolute', left: (PILL.w - w) / 2, top: 0, width: w, height: PILL.h, borderRadius: PILL.h, background: C.white, boxShadow: `0 ${17 - 13 * down}px 0 ${C.ink}, 0 36px 34px rgba(6,50,61,.2)`}} />
        <div style={{position: 'absolute', inset: 0, display: 'flex', justifyContent: 'center', gap: 34, font: `900 130px/${PILL.h}px ${MONT}`, color: C.ink}}>
          {GROUPS.map((g, i) => {
            const T = S.groups[i], p = spr(t, T - 0.1, 26, 0.62), u = t - S.say[i];
            // La voix dit le groupe : orange et 108 % pendant 0,25 s.
            const say = u > -0.03 && u < 0.29 ? Math.sin(Math.PI * Math.min(1, Math.max(0, (u + 0.03) / 0.32))) ** 0.6 : 0;
            return <span key={g} style={{display: 'inline-block', opacity: prog(t, T - 0.1, T - 0.04, (v) => v), color: `color-mix(in srgb, ${C.hot} ${Math.round(100 * say)}%, ${C.ink})`, transform: `translateY(${-46 * (1 - p)}px) scale(${mix(1.45, 1, p) * (1 + 0.08 * say)})`}}>{g}</span>;
          })}
        </div>
      </div>
    </>
  );
};

/** « et passez à la boutique » : lisible dès le début, chaque mot bondit quand la voix le dit. */
const WORDS = ['et', 'passez', 'à la', 'boutique'];
const Visit: React.FC = () => {
  const t = useT();
  return (
    <div style={{position: 'absolute', left: 0, width: 1080, top: 838, display: 'flex', justifyContent: 'center', gap: 25, font: `900 66px/1.1 ${MONT}`, color: C.ink, whiteSpace: 'pre'}}>
      {WORDS.map((w, i) => {
        const p = spr(t, T0 + 0.2 + i * 0.05, 20, 0.6), T = S.shop[i], u = t - T, say = u > 0 && u < 0.4 ? Math.sin((Math.PI * u) / 0.4) : 0;
        return <span key={w} style={{display: 'inline-block', opacity: Math.min(1, p * 2), textShadow: say > 0.02 ? `${7 * say}px ${8 * say}px 0 ${C.hot}` : undefined, transform: `translateY(${50 * (1 - p) - 22 * say - 12 * bounce(t, END + 0.03)}px) scale(${1 + 0.07 * say})`}}>{w}</span>;
      })}
    </div>
  );
};

/* ---------- la cliente ---------- */
type Hop = {land: number; d: number; h: number; x?: number};
// Elle saute un temps sur deux, il appuie sur les autres. Grand bond, saut de côté avant le sac, réception sur l'impact final.
const HOPS: Hop[] = [
  {land: T0 + 2 * B, d: 0.15, h: 38}, {land: T0 + 4 * B, d: 0.15, h: 38}, {land: S.leap, d: 0.17, h: 48},
  {land: T0 + 8 * B, d: 0.15, h: 34}, {land: S.press + B, d: 0.15, h: 34}, {land: S.bagPeak + 0.02, d: 0.19, h: 40, x: -22}, {land: END - B, d: 0.14, h: 30}, {land: END, d: 0.17, h: 50},
];
const arc = (t: number, q: Hop) => Math.max(0, 1 - ((t - q.land + q.d) / q.d) ** 2);
const Woman: React.FC = () => {
  const t = useT(), H = 905, W = (H * 555) / 1249;
  const sq = HOPS.reduce((a, q) => a + (t > q.land ? (q.h / 1500) * Math.exp(-10 * (t - q.land)) * Math.cos((t - q.land) * 20) : 0), 0) + 0.008 * pulse(t, 1, 0, 8);
  const tilt = 1.3 * Math.sin(((settle(t) - T0) / (4 * B)) * Math.PI * 2) + HOPS.reduce((a, q, i) => a + arc(t, q) * (i % 2 ? 1.6 : -1.6), 0);
  // Elle passe derrière le sac au sommet de son saut, quand sa chaussure et le sac ne se touchent pas ; elle y reste.
  const front = t < S.bagPeak - 0.17;
  return (
    <Move id="cliente" blur={0.7} style={{left: 8, top: 1893 - H, width: W, height: H, zIndex: front ? 3 : 1}}
      f={(u) => ({x: HOPS.reduce((a, q) => a + arc(u, q) * (q.x ?? 0), 0), y: 1200 * (1 - spr(u, S.woman - 0.3, 16, 0.8)) - HOPS.reduce((a, q) => a + arc(u, q) * q.h, 0)})}>
      <Img src={f('16385784-net.png')} style={{width: '100%', height: '100%', filter: SHADOW, transformOrigin: '34% 97%', transform: `rotate(${tilt}deg) scale(${1 + 0.6 * sq}, ${1 - sq})`}} />
    </Move>
  );
};

/* ---------- le client et son sac ---------- */
const MW = 770, K = MW / 1421, MH = 1404 * K, PK = S.bagPeak;
/** Le sac recule, jaillit vers la caméra, puis revient avant le final. */
const push = (t: number) => {
  const back = prog(t, PK - 0.3, PK - 0.13, eIO), go = prog(t, PK - 0.13, PK, eIn), rest = spr(t, PK + 0.06, 13, 0.62), home = prog(t, END - 0.42, END - 0.17, eIO);
  return -0.1 * back * (1 - go) + go - 0.72 * rest - 0.28 * home + 0.07 * bounce(t, END);
};
/** Pendant le recul, le sac s'écarte de la cliente. */
const aside = (t: number) => 78 * prog(t, PK - 0.32, PK - 0.17, eIO) * (1 - prog(t, PK - 0.15, PK, eIn));
const Man: React.FC = () => {
  const t = useT(), z = push(t), near = Math.max(0, z);
  const press = t > END - 0.05 ? 0.6 * Math.max(0, bounce(t, END)) : pulse(t, 2, 1, 8) + 0.5 * pulse(t, 2, 0, 8);
  const slide = (u: number) => 900 * (1 - spr(u, S.man - 0.3, 15, 0.96));
  const swing = 3.6 * Math.sin(((settle(t) - T0) / (2 * B)) * Math.PI) + 3 * wiggle(t, 2, 1);
  const box: React.CSSProperties = {position: 'absolute', left: 1080 - MW, top: 1920 - MH, width: MW, height: MH};
  return (
    <>
      {/* Le bras coupé et le bas du manteau restent toujours hors du cadre. */}
      <Move id="client" blur={0.8} style={{...box, zIndex: 0}} f={(u) => ({x: slide(u)})}>
        <Img src={f('4173175-homme.png')} style={{display: 'block', width: '100%', filter: SHADOW, transformOrigin: '100% 100%', transform: `translate(20px, 4px) scale(${1.016 + 0.006 * Math.sin(settle(t) * 3)}, ${1.016 + 0.045 * press}) rotate(${0.7 * Math.sin(((settle(t) - T0) / (4 * B)) * Math.PI * 2)}deg)`}} />
      </Move>
      <Move id="sac-final" blur={0.6} origin="42% 88%" style={{...box, zIndex: 2}} f={(u) => ({s: 1 + 0.42 * push(u), x: slide(u) + 16 + aside(u) - 40 * push(u), y: 60 * push(u)})}>
        <Img src={f('4173175-sac.png')} style={{display: 'block', width: '100%', transformOrigin: '30% 21%', transform: `rotate(${swing * (1 - 0.5 * near)}deg)`, filter: `drop-shadow(${8 + 24 * near}px ${20 + 46 * near}px ${20 + 28 * near}px rgba(6,50,61,.28))`}} />
      </Move>
    </>
  );
};

/** Confettis du final : derrière les personnes, sous les textes ; ils retombent et sortent par le bas en une seconde. */
const G = 3000, path = (p: Scrap) => Array.from({length: 66}, (_, i) => at(p, i * 0.02, G));
const PARTY = launch(34, 540, 1330, 430, 180, 360, 1500, 401, (p) => path(p).every((q) => q.y > 985))
  // aucun morceau coupé par le bord droit, aucun posé au-dessus du chapeau
  .filter((p) => path(p).every((q) => q.x < 1035 && !(q.x > 770 && q.y < 1230)));
export const Scene06: React.FC = () => {
  const t = useT(), hit = bounce(t, END);
  const wave = prog(t, END - 0.04, END + 0.42);
  // Après l'impact tout se pose ; il ne reste qu'une avancée très lente de l'ensemble.
  const slow = 1 + 0.018 * prog(t, TL.calm[0] - 0.1, TL.duration + 0.3, (v) => v * v * (3 - 2 * v));
  return (
    <AbsoluteFill style={{transform: slow > 1.00001 ? `scale(${slow})` : undefined, transformOrigin: '540px 760px'}}>
      <Bg seed={10} />
      <Svg>
        {wave > 0 && wave < 1 && <circle cx={540} cy={1430} r={260 + 640 * wave} fill="none" stroke={C.white} strokeWidth={70 * (1 - wave)} opacity={0.8} />}
        <Scraps pieces={PARTY} hit={END - 0.05} g={G} />
        <Burst x={540} y={1420} at={END - 0.02} r={345} n={22} len={68} w={18} a0={8} a1={368} />
        <Burst x={540} y={1420} at={PK - 0.03} r={420} n={12} len={70} w={15} a0={-165} a1={-15} />
      </Svg>
      <AbsoluteFill style={{isolation: 'isolate'}}><Man /><Woman /></AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, transformOrigin: '540px 380px', transform: `scale(${1 + 0.03 * hit})`}}>
        <Title text="ESTHER SHOP" top={176} size={128} at={S.name} step={S.nameStep} from={-170} w={21} z={0.58} waves={[T0 + 4 * B, T0 + 8 * B]} />
        <Title text="Appelez-nous" top={412} size={96} at={S.name + 0.06} step={0.018} from={-120} w={21} z={0.58} waves={[S.call, S.outline[1] + 0.3, S.press - 0.1]} color={C.white} echo={C.ink} />
      </div>
      <Icon id="cintre6" kind="hanger" x={94} y={394} at={S.icons[0]} s={1.05} r={-12} phase={1} />
      <Icon id="sac6" kind="bag" x={968} y={398} at={S.icons[1]} s={1.05} r={10} phase={0} />
      <Icon id="etiquette6" kind="tag" x={545} y={1042} at={S.icons[2]} s={1.1} r={8} phase={1} />
      <Visit />
      <Svg>
        <HandStroke d="M640 935C740 922 860 924 950 930" from={S.line} dur={0.24} w={13} ease={eSwift} />
      </Svg>
      <Phone />
    </AbsoluteFill>
  );
};
