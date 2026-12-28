import React from 'react';
import {AbsoluteFill, Easing} from 'remotion';
import TL from './timeline.json';
import {C, MONT, Pt, curve, eIO, mix, poly, prog, sample, useT} from './lib';

/**
 * Passage de ruban. Trois rubans filent du bas à gauche vers le haut à droite et se rejoignent en travers de l'écran,
 * puis le blanc et le pétrole s'écartent. La scène suivante est découpée entre leurs lignes médianes :
 * la limite entre les deux scènes est donc toujours cachée sous un ruban.
 */
// Cinq tracés, utilisés à tour de rôle : la courbe et les couleurs qui s'écartent changent d'un passage à l'autre.
const VAR: {pts: Pt[]; up: 'white' | 'ink'; rise: number; fall: number}[] = [
  {pts: sample('M-330 1590C120 1180 420 1420 700 1120S1050 700 1420 590', 44), up: 'white', rise: -1680, fall: 1580},
  {pts: sample('M-330 1960C-60 1800 60 1330 400 1130S840 1040 1420 420', 44), up: 'ink', rise: -1960, fall: 1560},
  {pts: sample('M-330 1330C0 1420 180 1330 420 1090S800 800 980 830S1240 780 1420 520', 44), up: 'white', rise: -1720, fall: 1500},
  {pts: sample('M-330 1760C-140 1420 80 1120 400 1070S820 1060 1000 920S1260 600 1420 360', 44), up: 'ink', rise: -1980, fall: 1500},
  {pts: sample('M-330 1560C20 1580 300 1440 540 1150S900 700 1420 620', 44), up: 'white', rise: -1780, fall: 1580},
];
const variant = (at: number) => VAR[Math.max(0, TL.scenes.indexOf(at) - 1) % VAR.length];
const trace = Easing.bezier(0.3, 0.1, 0.35, 1), sweep = Easing.bezier(0.45, 0, 0.7, 0.85);

type Kind = 'white' | 'tape' | 'ink';
/** Fenêtres de temps relatives au temps musical du passage. */
const SPEC: Record<Kind, {in: [number, number]; out: [number, number]; w: number; w2: number; rest: number; wave: number}> = {
  tape: {in: [-0.3, -0.07], out: [0.05, 0.3], w: 364, w2: 364, rest: 0, wave: 0},
  white: {in: [-0.23, -0.02], out: [0, 0.27], w: 240, w2: 330, rest: -298, wave: 1.1},
  ink: {in: [-0.2, 0.01], out: [0.035, 0.3], w: 262, w2: 340, rest: 308, wave: 2.3},
};
/** Rôle d'une bande : réglages du ruban qui monte (white) ou qui descend (ink), selon le tracé. */
const role = (k: Kind, at: number) => (k === 'tape' ? SPEC.tape : (k === variant(at).up) ? SPEC.white : SPEC.ink);
const center = (k: Kind, u: number, at: number): Pt[] => {
  const S = role(k, at), V = variant(at), q = prog(u, S.out[0], S.out[1], sweep), away = k === 'tape' ? 0 : k === V.up ? V.rise : V.fall, dy = mix(S.rest, away, q);
  return V.pts.map((p) => ({x: p.x, y: p.y + dy + 24 * Math.sin(p.x / 230 - u * 13 + S.wave)}));
};

const Band: React.FC<{k: Kind; u: number; at: number; id: string; pass: 'body' | 'shadow' | 'fold'}> = ({k, u, at, id, pass}) => {
  const S = role(k, at);
  if (u < S.in[0]) return null;
  const c = curve(center(k, u, at)), L = c.len;
  const head = L * prog(u, S.in[0], S.in[1], trace);
  const tail = k === 'tape' ? L * prog(u, S.out[0], S.out[1], eIO) : 0;
  if (head - tail < 6) return null;
  // Le motif est imprimé sur le ruban : il avance avec la tête, puis continue de filer.
  const slide = head + 300 * Math.max(0, u + 0.08) / 0.3 + (k === 'tape' ? tail * 0.5 : 0);
  const hw = mix(S.w, S.w2, prog(u, S.out[0], S.out[1], eIO)) / 2;
  const P = (s: number, v: number): Pt => { const q = c.at(s); return {x: q.x + q.nx * v * hw, y: q.y + q.ny * v * hw}; };
  const strip = (v0: number, v1: number, dx = 0, dy = 0) => {
    const n = Math.max(4, Math.ceil((head - tail) / 26)), a: Pt[] = [], b: Pt[] = [];
    for (let i = 0; i <= n; i++) {
      const s = tail + ((head - tail) * i) / n, p = P(s, v0), q = P(s, v1);
      a.push({x: p.x + dx, y: p.y + dy}); b.unshift({x: q.x + dx, y: q.y + dy});
    }
    return poly([...a, ...b]);
  };
  const marks = (gap: number, fn: (s: number, i: number) => string | null) => {
    let d = '';
    for (let i = Math.max(0, Math.ceil((slide - head) / gap)); slide - i * gap > tail; i++) d += fn(slide - i * gap, i) ?? '';
    return d;
  };
  const line = (s0: number, v0: number, s1: number, v1: number) => { const a = P(s0, v0), b = P(s1, v1); return `M${a.x.toFixed(1)} ${a.y.toFixed(1)}L${b.x.toFixed(1)} ${b.y.toFixed(1)}`; };
  const col = {white: C.white, tape: C.hot, ink: C.ink}[k], edge = {white: '#B9DEDC', tape: '#C9470F', ink: '#021C23'}[k], thread = k === 'white' ? C.ink : C.white;
  const nums: {s: number; n: number}[] = [];
  if (k === 'tape') marks(360, (s, i) => { if (s > tail + 90 && s < head - 60) nums.push({s, n: i + 1}); return null; });
  const h = P(Math.max(tail, head - 34), -1), h2 = P(head, -1), h3 = P(head, 1), h4 = P(Math.max(tail, head - 34), 1);
  if (pass === 'shadow') return <path d={strip(-0.98, 1.04, 6, 34)} fill={C.ink} opacity={0.34} />;
  if (pass === 'fold') return (
    <g>
      <defs>
        <linearGradient id={`${id}-f`} gradientUnits="userSpaceOnUse" x1={-300 + slide * 0.12} y1={0} x2={260 + slide * 0.12} y2={220} spreadMethod="reflect">
          <stop offset="0" stopColor="#06323D" stopOpacity={k === 'white' ? 0.13 : 0.2} />
          <stop offset="0.45" stopColor="#06323D" stopOpacity="0" />
          <stop offset="0.75" stopColor="#fff" stopOpacity={k === 'ink' ? 0.14 : 0.2} />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={strip(-0.98, 0.98)} fill={`url(#${id}-f)`} />
    </g>
  );
  return (
    <g>
      <path d={strip(-1, 1, 4, 13)} fill={edge} />
      <path d={strip(-1, 1)} fill={col} />
      <path d={strip(-1, -0.93)} fill="#fff" opacity={k === 'ink' ? 0.2 : 0.4} />
      {k === 'tape' ? (
        <>
          <path d={marks(36, (s, i) => line(s, -0.96, s, i % 10 === 0 ? -0.02 : i % 5 === 0 ? -0.3 : -0.55))} stroke={C.ink} strokeWidth={10} fill="none" />
          <path d={marks(36, (s) => line(s, 0.96, s, 0.8))} stroke={C.ink} strokeWidth={6} fill="none" />
          {nums.map(({s, n}) => {
            const q = c.at(s - 82), p = P(s - 82, 0.27);
            return <text key={n} transform={`translate(${p.x} ${p.y}) rotate(${q.r})`} textAnchor="middle" dominantBaseline="central" fontFamily={MONT} fontWeight={900} fontSize={128} fill={C.ink}>{n}</text>;
          })}
          {head < L && <path d={poly([h, h2, h3, h4])} fill={C.white} stroke={C.ink} strokeWidth={5} />}
        </>
      ) : (
        <path d={marks(46, (s) => (s - 27 > tail && s < head ? line(s, -0.76, s - 27, -0.76) + line(s, 0.76, s - 27, 0.76) : null))} stroke={thread} opacity={1 - prog(u, S.out[0] - 0.015, S.out[0] + 0.025, (v) => v)} strokeWidth={10} strokeLinecap="round" fill="none" />
      )}
    </g>
  );
};

/** Moyenne de 2^depth calques, deux par deux : couleurs exactes, sans l'arrondi d'une somme de calques très transparents. */
const Average: React.FC<{depth: number; n: number; draw: (n: number) => React.ReactNode}> = ({depth, n, draw}) => depth === 0 ? <>{draw(n)}</> : (
  <>
    {[0, 1].map((i) => (
      <AbsoluteFill key={i} style={{opacity: 0.5, isolation: 'isolate', mixBlendMode: 'plus-lighter'}}>
        <Average depth={depth - 1} n={n * 2 + i} draw={draw} />
      </AbsoluteFill>
    ))}
  </>
);

/** Les rubans, moyennés sur une demi-image d'obturation (vrai flou de mouvement). */
export const Ribbons: React.FC<{at: number}> = ({at}) => {
  const u = useT() - at;
  if (u < -TL.ribbon.before || u > TL.ribbon.after + 0.03) return null;
  const kinds: Kind[] = ['white', 'ink', 'tape'], full = {position: 'absolute', width: 1080, height: 1920} as const;
  const id = `rb${Math.round(at * 100)}`;
  // Ombre et plis : un seul passage (transparences fines, sans bandes de couleur). Corps du ruban : moyenne de N instants.
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" style={{...full, filter: 'blur(16px)'}}>
        {kinds.map((k) => <Band key={k} k={k} at={at} u={u} id={`${id}-s-${k}`} pass="shadow" />)}
      </svg>
      <AbsoluteFill style={{isolation: 'isolate'}}>
        <Average depth={5} n={0} draw={(n) => (
          <svg viewBox="0 0 1080 1920" style={full}>
            {kinds.map((k) => <Band key={k} k={k} at={at} u={u + (n / 31 - 0.5) / 60} id={`${id}-${n}-${k}`} pass="body" />)}
          </svg>
        )} />
      </AbsoluteFill>
      <svg viewBox="0 0 1080 1920" style={full}><Band k="tape" at={at} u={u} id={`${id}-f`} pass="fold" /></svg>
    </AbsoluteFill>
  );
};

/** Scène découverte derrière les rubans du passage `at`. Sans `at` : visible dès le début. */
export const Behind: React.FC<{at?: number; children: React.ReactNode}> = ({at, children}) => {
  const t = useT();
  if (at === undefined) return <AbsoluteFill>{children}</AbsoluteFill>;
  const u = t - at;
  if (u < 0.012) return null;
  const s = 1 + 0.07 * (1 - prog(u, 0, 0.5));
  return (
    <AbsoluteFill style={{clipPath: u < TL.ribbon.after ? `path("${poly([...center('white', u, at), ...center('ink', u, at).reverse()])}")` : undefined}}>
      <AbsoluteFill style={{transform: s > 1.0002 ? `scale(${s})` : undefined, transformOrigin: '50% 60%'}}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};
