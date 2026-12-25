import React from 'react';
import LOGO from './logo.json';
import {C, K, eIn, eOut, mix, prog, useT} from './lib';

/** Lignes médianes des deux lettres, dans le repère du logo (1410 × 1740). */
const MID = {
  c: [[1325, 806], [1245, 590], [1085, 405], [905, 305], [710, 270], [495, 315], [295, 440], [165, 635], [120, 855], [155, 1070], [285, 1265], [465, 1402], [650, 1478], [800, 1494], [930, 1470], [1040, 1398]],
  b: [[716, 1420], [612, 1290], [552, 1140], [552, 990], [628, 845], [770, 765], [910, 755], [1030, 798], [1088, 895], [1055, 1015], [930, 1120], [1055, 1175], [1132, 1310], [1112, 1455], [1000, 1555], [830, 1575], [640, 1537]],
};
type Pt = {x: number; y: number; nx: number; ny: number};
const N = 260;
const sample = (P: number[][]): Pt[] => {
  const raw: [number, number][] = [];
  for (let i = 0; i < P.length - 1; i++) {
    const [p0, p1, p2, p3] = [P[Math.max(i - 1, 0)], P[i], P[i + 1], P[Math.min(i + 2, P.length - 1)]];
    for (let j = 0; j < 40; j++) {
      const u = j / 40, f = (a: number, b: number, c: number, d: number) =>
        0.5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u * u * u);
      raw.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  raw.push(P[P.length - 1] as [number, number]);
  const len = [0];
  for (let i = 1; i < raw.length; i++) len.push(len[i - 1] + Math.hypot(raw[i][0] - raw[i - 1][0], raw[i][1] - raw[i - 1][1]));
  const out: Pt[] = [];
  let k = 0;
  for (let i = 0; i <= N; i++) {
    const L = (len[len.length - 1] * i) / N;
    while (k < raw.length - 2 && len[k + 1] < L) k++;
    const u = (L - len[k]) / (len[k + 1] - len[k] || 1), dx = raw[k + 1][0] - raw[k][0], dy = raw[k + 1][1] - raw[k][1], m = Math.hypot(dx, dy) || 1;
    out.push({x: raw[k][0] + dx * u, y: raw[k][1] + dy * u, nx: -dy / m, ny: dx / m});
  }
  return out;
};
const PTS = {c: sample(MID.c), b: sample(MID.b)};
const HW = {c: 150, b: 165};
const rnd = (n: number) => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };

const B = 15; // nombre de mèches
const line = (id: 'c' | 'b', o: number, from: number, to: number) => {
  const P = PTS[id];
  let d = '';
  for (let i = Math.max(0, Math.floor(from * N)); i <= Math.min(N, Math.floor(to * N)); i += 2) d += `${d ? 'L' : 'M'}${(P[i].x + P[i].nx * o).toFixed(1)} ${(P[i].y + P[i].ny * o).toFixed(1)}`;
  return d;
};

/** Lettre révélée par le passage des mèches : bord d'attaque irrégulier, stries de peinture fraîche qui sèchent. */
const Painted: React.FC<{id: 'c' | 'b'; p: number; dry: number; color: string; light: string; dark: string}> = ({id, p, dry, color, light, dark}) => {
  if (p <= 0) return null;
  const hw = HW[id];
  return (
    <g>
      <mask id={`pm-${id}`} maskUnits="userSpaceOnUse" x={-200} y={0} width={1800} height={1800}>
        {p >= 1 ? <rect x={-200} y={0} width={1800} height={1800} fill="#fff" /> : Array.from({length: B}, (_, i) => {
          const o = ((i + 0.5) / B) * 2 - 1;
          const lag = (0.004 + 0.03 * rnd(i + (id === 'b' ? 40 : 0)) + 0.02 * o * o) * Math.min(1, (1 - p) * 6);
          return <path key={i} d={line(id, o * hw, 0, p - lag)} fill="none" stroke="#fff" strokeWidth={((2 * hw) / B) * 1.7} strokeLinecap="round" strokeLinejoin="round" />;
        })}
      </mask>
      <clipPath id={`pc-${id}`}><path d={LOGO[id]} /></clipPath>
      <g mask={`url(#pm-${id})`}>
        <path d={LOGO[id]} fill={color} />
        {dry < 1 && (
          <g clipPath={`url(#pc-${id})`} opacity={1 - dry}>
            {Array.from({length: 26}, (_, i) => {
              const o = (rnd(i * 3 + 1) * 2 - 1) * hw * 0.85, a = rnd(i * 5 + 2) * 0.6;
              return <path key={i} d={line(id, o, a, Math.min(p, a + 0.3 + 0.5 * rnd(i + 9)))} fill="none" stroke={i % 2 ? light : dark} strokeOpacity={0.4} strokeWidth={3 + 8 * rnd(i * 7)} strokeLinecap="round" />;
            })}
          </g>
        )}
      </g>
    </g>
  );
};

/** Pinceau dont la pointe est à l'origine ; le manche part vers le haut. */
const BrushArt: React.FC<{paint: string; bend: number}> = ({paint, bend}) => (
  <g>
    <defs>
      <linearGradient id="bh" x1="0" x2="1"><stop offset="0" stopColor="#0b1f42" /><stop offset=".35" stopColor="#3f7fce" /><stop offset=".55" stopColor="#16407f" /><stop offset="1" stopColor="#071530" /></linearGradient>
      <linearGradient id="bf" x1="0" x2="1"><stop offset="0" stopColor="#8b97a8" /><stop offset=".3" stopColor="#ffffff" /><stop offset=".55" stopColor="#b9c4d2" /><stop offset="1" stopColor="#66758a" /></linearGradient>
      <linearGradient id="bs" x1="0" x2="1"><stop offset="0" stopColor="#5b3a1e" /><stop offset=".45" stopColor="#c89159" /><stop offset="1" stopColor="#4a2d15" /></linearGradient>
    </defs>
    <path d="M-52 -640 C-64 -900 -40 -1300 -20 -1640 Q0 -1690 20 -1640 C40 -1300 64 -900 52 -640Z" fill="url(#bh)" />
    <path d="M-30 -700 C-36 -950 -22 -1300 -10 -1580" stroke="#a9d0ff" strokeOpacity=".5" strokeWidth="9" fill="none" strokeLinecap="round" />
    <path d="M-80 -330 L-54 -650 L54 -650 L80 -330Z" fill="url(#bf)" />
    <path d="M-76 -385 L76 -385 M-72 -420 L72 -420 M-58 -600 L58 -600" stroke="#5f6d80" strokeWidth="7" />
    <path d={`M-80 -334 C-112 -210 ${-88 + bend * 0.4} -90 ${bend} 14 C${88 + bend * 0.4} -90 112 -210 80 -334Z`} fill="url(#bs)" />
    <path d={`M-100 -214 C-74 -196 -58 -226 -34 -200 C-12 -180 10 -224 36 -200 C60 -184 78 -218 101 -208 C98 -130 ${70 + bend * 0.5} -60 ${bend} 16 C${-70 + bend * 0.5} -60 -98 -130 -100 -214Z`} fill={paint} />
    <path d={`M-58 -160 C-52 -100 ${-28 + bend * 0.5} -50 ${bend * 0.8} -14`} stroke="#fff" strokeOpacity=".45" strokeWidth="11" fill="none" strokeLinecap="round" />
  </g>
);

const at = (id: 'c' | 'b', p: number) => {
  const f = Math.min(1, Math.max(0, p)) * N, i = Math.min(N - 1, Math.floor(f)), a = PTS[id][i], b = PTS[id][i + 1];
  return {x: mix(a.x, b.x, f - i), y: mix(a.y, b.y, f - i)};
};
const eStroke = (x: number) => x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2;

/** Dessin complet, à placer dans un <svg viewBox="0 0 1410 1740">. b0..b3 : temps musicaux des deux traits. */
export const paintP = (t: number, b: number[]) => ({c: prog(t, K(b[0]), K(b[1]), eStroke), b: prog(t, K(b[2]), K(b[3]), eStroke)});
export const PaintedMark: React.FC<{beats: number[]; bo?: number; brush?: boolean}> = ({beats, bo = 1, brush = true}) => {
  const t = useT();
  const p = paintP(t, beats);
  const [t0, t1, t2, t3] = beats.map(K);
  const pos = (u: number) => {
    const q = paintP(u, beats);
    const inn = prog(u, t0 - 0.34, t0, eOut), out = prog(u, t3, t3 + 0.42, eIn);
    if (u < t1) { const a = at('c', q.c); return {x: a.x + 900 * (1 - inn), y: a.y - 900 * (1 - inn), lift: 1 - inn}; }
    if (u < t2) { const h = prog(u, t1, t2, eStroke), a = at('c', 1), b = at('b', 0); return {x: mix(a.x, b.x, h), y: mix(a.y, b.y, h) - 120 * Math.sin(Math.PI * h), lift: Math.sin(Math.PI * h)}; }
    const a = at('b', q.b); return {x: a.x + 1500 * out, y: a.y - 700 * out, lift: out};
  };
  const now = pos(t), pre = pos(t - 1 / 30);
  const vx = now.x - pre.x, vy = now.y - pre.y;
  const dry = (e: number) => prog(t, e, e + 1.1, (v) => v);
  const ang = 38 + Math.max(-14, Math.min(14, vx * 0.09)) + 6 * now.lift;
  const rad = (-ang * Math.PI) / 180;
  const bend = Math.max(-60, Math.min(60, -(vx * Math.cos(rad) - vy * Math.sin(rad)) * 0.7)) * (1 - now.lift);
  const blur = Math.min(26, Math.hypot(vx, vy) * 0.05);
  const show = brush && t > t0 - 0.34 && t < t3 + 0.45;
  return (
    <svg width={1410} height={1740} viewBox="0 0 1410 1740" style={{overflow: 'visible', display: 'block'}}>
      <defs>
        <filter id="bmb" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={blur} /></filter>
        <filter id="bsh" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation={26 + 40 * now.lift} /></filter>
      </defs>
      <g opacity={bo}><Painted id="b" p={p.b} dry={dry(t3)} color={C.royal} light="#6cb0f2" dark="#12509a" /></g>
      <Painted id="c" p={p.c} dry={dry(t1)} color={C.cyan} light="#b5e6f7" dark="#2587b4" />
      {show && (
        <>
          <g transform={`translate(${now.x + 60 + 160 * now.lift}, ${now.y + 60 + 160 * now.lift}) rotate(${ang + 7})`} opacity={0.2 * (1 - 0.5 * now.lift)} filter="url(#bsh)">
            <path d="M0 0 C-110 -90 -90 -330 -60 -640 L-20 -1640 L20 -1640 L60 -640 C90 -330 110 -90 0 0Z" fill="#081730" />
          </g>
          <g transform={`translate(${now.x}, ${now.y}) rotate(${ang}) scale(${1 + 0.1 * now.lift})`} filter={blur > 2.5 ? 'url(#bmb)' : undefined}>
            <BrushArt paint={t < (t1 + t2) / 2 ? C.cyan : C.royal} bend={bend} />
          </g>
        </>
      )}
    </svg>
  );
};
