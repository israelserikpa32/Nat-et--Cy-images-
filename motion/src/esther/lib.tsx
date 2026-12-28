import React from 'react';
import {AbsoluteFill, Easing, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/fonts';
import TL from './timeline.json';

export const f = (n: string) => staticFile(`esther/${n}`);
export const MONT = 'EstherMont', MANUS = 'EstherManus';
loadFont({family: MONT, url: f('mont.woff2'), weight: '100 900'});
loadFont({family: MANUS, url: f('script.woff2')});

export const C = {bg: '#2ED3C6', glow: '#7FEBE0', ink: '#06323D', white: '#FFFFFF', hot: '#FF6B2C'};
export const SHADOW = 'drop-shadow(0 26px 26px rgba(6,50,61,.26)) drop-shadow(0 5px 8px rgba(6,50,61,.18))';

export const eOut = Easing.bezier(0.16, 1, 0.3, 1);
export const eIn = Easing.bezier(0.6, 0, 0.9, 0.35);
export const eIO = Easing.bezier(0.65, 0, 0.35, 1);
export const eSwift = Easing.bezier(0.3, 0.25, 0.3, 1);
export const mix = (a: number, b: number, p: number) => a + (b - a) * p;
export const prog = (t: number, a: number, b: number, e: (x: number) => number = eOut) => e(Math.min(1, Math.max(0, (t - a) / (b - a))));
/** Ressort sous-amorti analytique : 0 → 1. */
export const spr = (t: number, a: number, w = 15, z = 0.45) => {
  const x = t - a;
  if (x <= 0) return 0;
  const d = w * Math.sqrt(1 - z * z);
  return 1 - Math.exp(-z * w * x) * (Math.cos(d * x) + ((z * w) / d) * Math.sin(d * x));
};
export const useT = () => useCurrentFrame() / useVideoConfig().fps;
/** Fin de la pub : les battements s'éteignent entre calm[0] et calm[1]. */
export const calm = (t: number) => 1 - prog(t, TL.calm[0], TL.calm[1], eIO);
/** Temps qui ralentit après calm[0] : les balancements s'arrêtent en douceur (`rest` : vitesse restante). */
export const settle = (t: number, rest = 0) => { const a = TL.calm[0], x = t - a, k = 3.2; return x <= 0 ? t : a + rest * x + ((1 - rest) * (1 - Math.exp(-k * x))) / k; };
/** Impulsion 1 → 0 après chaque multiple de `every` temps musicaux. */
export const pulse = (t: number, every = 1, phase = 0, k = 7) => {
  const p = every * TL.beat, x = (((t - phase * TL.beat) % p) + p) % p;
  return Math.exp(-k * x) * Math.min(1, x / 0.04) * calm(t);
};
/** Trémoussement amorti (degrés) tous les `every` temps. */
export const wiggle = (t: number, every = 2, phase = 0) => {
  const p = every * TL.beat, x = (((t - phase * TL.beat) % p) + p) % p;
  return Math.exp(-6 * x) * Math.sin(x * 26) * calm(t);
};

/** Éclosion calée : part 0,1 s avant le temps `hit`, pleine taille sur `hit`, léger dépassement, posée 0,1 s après. */
export const pop = (t: number, hit: number) => spr(t, hit - 0.1, 26, 0.56);

type P = {x?: number; y?: number; s?: number; r?: number; o?: number};
/** Élément mobile avec flou mesuré sur le déplacement réel entre deux demi-images. */
export const Move: React.FC<{id: string; f: (t: number) => P; style?: React.CSSProperties; origin?: string; blur?: number; children?: React.ReactNode}> = ({
  id, f: fn, style, origin = '50% 50%', blur = 1, children,
}) => {
  const t = useT(), h = 1 / 60, p = fn(t), a = fn(t - h), b = fn(t + h);
  const ds = Math.abs((b.s ?? 1) - (a.s ?? 1)) * 22;
  const c = (v: number) => (v < 1.2 ? 0 : Math.min(50, v));
  const bx = c((Math.abs((b.x ?? 0) - (a.x ?? 0)) * 0.15 + ds) * blur), by = c((Math.abs((b.y ?? 0) - (a.y ?? 0)) * 0.15 + ds) * blur);
  if ((p.o ?? 1) <= 0.001 || (p.s ?? 1) <= 0.001) return null;
  const on = bx + by > 0;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, ...style, transform: `translate(${p.x ?? 0}px, ${p.y ?? 0}px)`, opacity: p.o ?? 1, filter: on ? `url(#emb-${id})` : undefined}}>
      {on && (
        <svg width="0" height="0" style={{position: 'absolute'}}>
          <filter id={`emb-${id}`} x="-40%" y="-40%" width="180%" height="180%" colorInterpolationFilters="sRGB"><feGaussianBlur stdDeviation={`${bx} ${by}`} /></filter>
        </svg>
      )}
      <div style={{transform: `scale(${p.s ?? 1}) rotate(${p.r ?? 0}deg)`, transformOrigin: origin, width: '100%', height: '100%'}}>{children}</div>
    </div>
  );
};

/* ---------- tracés échantillonnés ---------- */
export type Pt = {x: number; y: number};
/** Chemin SVG (M, C, S, L en absolu) → points. */
export const sample = (d: string, n = 40): Pt[] => {
  const out: Pt[] = [];
  let p: Pt = {x: 0, y: 0}, c2: Pt | null = null;
  for (const [, cmd, body] of d.matchAll(/([MCSL])([^MCSL]*)/g)) {
    const v = (body.match(/-?[\d.]+/g) ?? []).map(Number);
    const step = cmd === 'C' ? 6 : cmd === 'S' ? 4 : 2;
    for (let i = 0; i < v.length; i += step) {
      if (step === 2) {
        const q = {x: v[i], y: v[i + 1]};
        if (cmd === 'L') for (let j = 1; j <= n; j++) out.push({x: mix(p.x, q.x, j / n), y: mix(p.y, q.y, j / n)});
        else out.push(q);
        p = q; c2 = null;
        continue;
      }
      const a: Pt = cmd === 'C' ? {x: v[i], y: v[i + 1]} : c2 ? {x: 2 * p.x - c2.x, y: 2 * p.y - c2.y} : p;
      const o = cmd === 'C' ? 2 : 0;
      const b = {x: v[i + o], y: v[i + o + 1]}, e = {x: v[i + o + 2], y: v[i + o + 3]};
      for (let j = 1; j <= n; j++) {
        const u = j / n, w = 1 - u;
        const g = (k: 'x' | 'y') => w ** 3 * p[k] + 3 * w * w * u * a[k] + 3 * w * u * u * b[k] + u ** 3 * e[k];
        out.push({x: g('x'), y: g('y')});
      }
      p = e; c2 = b;
    }
  }
  return out;
};
/** Courbe repérée par sa longueur : point et normale à l'abscisse s. */
export const curve = (pts: Pt[]) => {
  const L = [0];
  for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
  const len = L[L.length - 1];
  const at = (s: number) => {
    let lo = 0, hi = L.length - 1;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (L[m] <= s) lo = m; else hi = m; }
    const u = (s - L[lo]) / (L[hi] - L[lo] || 1), a = pts[lo], b = pts[hi];
    // tangente interpolée entre les deux sommets : aucune cassure le long de la courbe
    const tan = (i: number) => { const p = pts[Math.max(0, i - 1)], q = pts[Math.min(pts.length - 1, i + 1)], d = Math.hypot(q.x - p.x, q.y - p.y) || 1; return {x: (q.x - p.x) / d, y: (q.y - p.y) / d}; };
    const t0 = tan(lo), t1 = tan(hi), mx = mix(t0.x, t1.x, u), my = mix(t0.y, t1.y, u), d = Math.hypot(mx, my) || 1, tx = mx / d, ty = my / d;
    return {x: mix(a.x, b.x, u), y: mix(a.y, b.y, u), nx: -ty, ny: tx, r: (Math.atan2(ty, tx) * 180) / Math.PI};
  };
  return {len, at};
};
const n1 = (v: number) => v.toFixed(1);
export const poly = (p: Pt[]) => `M${p.map((q) => `${n1(q.x)} ${n1(q.y)}`).join('L')}Z`;

/** Trait dessiné à la main : épaisseur variable, extrémités effilées, léger tremblé. */
export const HandStroke: React.FC<{d: string; from: number; dur: number; w?: number; color?: string; ease?: (x: number) => number}> = ({d, from, dur, w = 12, color = C.white, ease = eIO}) => {
  const t = useT(), p = prog(t, from, from + dur, ease);
  const c = React.useMemo(() => curve(sample(d)), [d]);
  if (p <= 0.004) return null;
  const end = c.len * p, N = Math.max(8, Math.ceil(end / 12)), boil = Math.floor(t * 7.5);
  const a: Pt[] = [], b: Pt[] = [];
  for (let i = 0; i <= N; i++) {
    const s = (end * i) / N, q = c.at(s);
    const h = (w / 2) * (0.82 + 0.3 * Math.sin(s / 95 + 1)) * Math.min(1, 0.35 + s / 60, 0.3 + (end - s) / 45);
    const j = 1.5 * Math.sin(s / 38 + boil * 2.1);
    a.push({x: q.x + q.nx * (h + j), y: q.y + q.ny * (h + j)});
    b.unshift({x: q.x - q.nx * (h - j), y: q.y - q.ny * (h - j)});
  }
  return <path d={poly([...a, ...b])} fill={color} stroke={color} strokeWidth={2} strokeLinejoin="round" />;
};

/** Petits traits d'éclat qui jaillissent puis disparaissent. */
export const Burst: React.FC<{x: number; y: number; at: number; r?: number; n?: number; len?: number; a0?: number; a1?: number; colors?: string[]; w?: number}> = ({
  x, y, at, r = 90, n = 10, len = 46, a0 = 0, a1 = 360, colors = [C.white, C.hot], w = 11,
}) => {
  const t = useT();
  if (t < at || t > at + 0.5) return null;
  const out = prog(t, at, at + 0.34), inn = prog(t, at + 0.09, at + 0.46), full = a1 - a0 === 360;
  return (
    <g strokeLinecap="round">
      {Array.from({length: n}, (_, i) => {
        const th = ((a0 + ((a1 - a0) * i) / (full ? n : n - 1)) * Math.PI) / 180, l = len * (i % 2 ? 0.7 : 1.15);
        const r1 = r + l * 1.5 * inn, r2 = r + l * 1.5 * out + 1;
        return r2 - r1 < 2 ? null : <path key={i} d={`M${x + r1 * Math.cos(th)} ${y + r1 * Math.sin(th)}L${x + r2 * Math.cos(th)} ${y + r2 * Math.sin(th)}`} stroke={colors[i % colors.length]} strokeWidth={w * (1 - 0.5 * inn)} />;
      })}
    </g>
  );
};

/** Éclats de part et d'autre d'une pastille, assez loin du texte pour ne pas se lire comme des tirets. */
export const ChipBurst: React.FC<{x?: number; y: number; width: number; at: number}> = ({x = 540, y, width, at}) => (
  <Svg>
    <Burst x={x} y={y} at={at} r={width / 2 + 76} n={3} a0={-12} a1={12} len={34} />
    <Burst x={x} y={y} at={at} r={width / 2 + 76} n={3} a0={168} a1={192} len={34} />
  </Svg>
);

export const Svg: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <svg viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, overflow: 'visible', ...style}}>{children}</svg>
);

/* ---------- pastilles ---------- */
const ICONS = {
  hanger: {fill: C.white, ink: C.ink, ring: C.white, d: ['M-8 -18a11 11 0 1 1 12 11V0L40 28H-34L4 0']},
  bag: {fill: C.hot, ink: C.white, ring: C.hot, d: ['M-28 -12H28L34 36H-34Z', 'M-14 -12v-8a14 14 0 0 1 28 0v8']},
  tag: {fill: C.ink, ink: C.white, ring: C.ink, d: ['M-32 -30H2L34 4L4 34L-32 -2Z', 'M-21 -13a6 6 0 1 0 12 0a6 6 0 1 0 -12 0']},
};
/** Pastille qui éclot : disque à ressort, pictogramme qui se dessine, anneau et éclats, puis trémoussement. */
export const Icon: React.FC<{id: string; kind: keyof typeof ICONS; x: number; y: number; at: number; s?: number; r?: number; phase?: number}> = ({id, kind, x, y, at, s = 1, r = 0, phase = 0}) => {
  const t = useT(), I = ICONS[kind];
  if (t < at - 0.1) return null;
  const ring = prog(t, at - 0.04, at + 0.38), draw = prog(t, at - 0.09, at - 0.005, (v) => v), R = 66 * s;
  return (
    <>
      <Svg>
        {ring < 1 && <circle cx={x} cy={y} r={R * (0.7 + 0.95 * ring)} fill="none" stroke={I.ring} strokeWidth={16 * (1 - ring)} />}
        <Burst x={x} y={y} at={at - 0.02} r={R * 1.12} n={9} len={40 * s} a0={14} a1={374} colors={[C.white, kind === 'bag' ? C.ink : C.hot]} />
      </Svg>
      <Move id={id} blur={0.3} style={{left: x - R, top: y - R, width: 2 * R, height: 2 * R}}
        f={(u) => ({s: Math.max(0, pop(u, at)) * (1 + 0.05 * pulse(u, 2, phase)), r: r - 60 * (1 - spr(u, at - 0.1, 22, 0.4)) + 11 * wiggle(u, 2, phase) * (u > at + 0.5 ? 1 : 0), y: 9 * Math.sin(settle(u) * 2.6 + phase * 2)})}>
        <svg viewBox="-66 -66 132 132" style={{width: '100%', height: '100%', overflow: 'visible', filter: 'drop-shadow(0 12px 12px rgba(6,50,61,.25))'}}>
          <circle r={66} fill={I.fill} />
          <g fill="none" stroke={I.ink} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round">
            {I.d.map((d) => <path key={d} d={d} pathLength={1} strokeDasharray="1.02 2" strokeDashoffset={1.02 * (1 - draw)} opacity={draw > 0.01 ? 1 : 0} />)}
          </g>
        </svg>
      </Move>
    </>
  );
};

/** Pastille de texte : un rond éclot, s'ouvre en largeur, les mots montent un à un. */
export const Chip: React.FC<{id: string; text: string; at: number; left: number; top: number; width: number; size?: number; tilt?: number}> = ({id, text, at, left, top, width, size = 62, tilt = -2}) => {
  const t = useT(), H = size + 52;
  if (t < at - 0.1) return null;
  const open = spr(t, at - 0.09, 27, 0.62), w = Math.max(H, mix(H, width, open));
  return (
    <Move id={id} blur={0.3} style={{left, top, width, height: H}}
      f={(u) => ({s: pop(u, at), r: tilt + 6 * (1 - spr(u, at - 0.1, 18, 0.4)) + 1.1 * wiggle(u, 2, 0) * (u > at + 0.7 ? 1 : 0)})}>
      <div style={{position: 'absolute', left: (width - w) / 2, top: 0, width: w, height: H, borderRadius: H, background: C.white, overflow: 'hidden',
        boxShadow: '0 14px 0 rgba(6,50,61,.2), 0 30px 34px rgba(6,50,61,.18)'}}>
        <div style={{position: 'absolute', left: (w - width) / 2, width, top: 26, textAlign: 'center', font: `900 ${size}px/1 ${MONT}`, color: C.ink, whiteSpace: 'pre'}}>
          {text.split(' ').map((m, i) => {
            const p = spr(t, at - 0.06 + i * 0.028, 27, 0.62);
            return <span key={i} style={{display: 'inline-block', transform: `translateY(${(1 - p) * 95}px)`}}>{m}{i < text.split(' ').length - 1 ? ' ' : ''}</span>;
          })}
        </div>
      </div>
    </Move>
  );
};

/**
 * Titre lettre par lettre, avec un écho orange qui suit chaque lettre en retard et bat sur le temps fort.
 * `wave` : lettres déjà là, une vague les traverse. `drop` : elles tombent une à une.
 */
export const Title: React.FC<{
  text: string; top: number; size: number; at: number; mode?: 'wave' | 'drop'; step?: number; dur?: number; waves?: number[]; color?: string; echo?: string; amp?: number;
  /** Entrée `drop` : décalage vertical de départ (négatif : d'en haut) et ressort. */
  from?: number; w?: number; z?: number;
  /** Mot qui bondit : lettres à partir de l'indice `i`, à l'instant `at`. */
  bump?: {i: number; at: number};
}> = ({text, top, size, at, mode = 'drop', step = 0.05, dur = 0.42, waves = [], color = C.ink, echo = C.hot, amp = 58, from = -230, w: sw = 17, z: sz = 0.5, bump}) => {
  const t = useT();
  const beat = pulse(t, 2, 0, 6), layer = (lag: number, main: boolean) => (
    <div style={{position: 'absolute', left: 0, width: 1080, top, textAlign: 'center', font: `900 ${size}px/1.1 ${MONT}`, whiteSpace: 'pre', color: main ? color : echo,
      transform: main ? undefined : `translate(${8 + 9 * beat}px, ${9 + 9 * beat}px)`}}>
      {[...text].map((ch, i) => {
        const u = t - lag;
        let y = 0, r = 0, sy = 1, sc = 1, o = 1;
        if (mode === 'drop') {
          const a = at + i * step, p = spr(u, a, sw, sz);
          y = (1 - p) * from; r = (1 - p) * (i % 2 ? 16 : -16); sc = mix(0.5, 1, Math.min(1, p)); o = prog(u, a, a + 0.07, (v) => v);
        }
        if (bump && i >= bump.i) {
          const x = u - bump.at + 0.08, b = x > 0 ? Math.exp(-6.5 * x) * Math.sin(Math.min(x, 0.6) * 17) * 1.5 : 0;
          y -= 30 * b; sc *= 1 + 0.13 * Math.max(0, b); r += (i - bump.i - 1.5) * 4 * b;
        }
        waves.forEach((w, k) => {
          const x = (u - w - i * step) / dur;
          if (x <= 0 || x >= 1.5) return;
          const up = x < 1 ? Math.sin(Math.PI * x) : -0.12 * Math.sin((Math.PI * (x - 1)) / 0.5), g = k || mode === 'drop' ? 0.5 : 1;
          y -= amp * g * up; r += (i % 2 ? 7 : -7) * g * up; sy += 0.12 * g * up;
        });
        return <span key={i} style={{display: 'inline-block', opacity: o, transformOrigin: '50% 85%', transform: `translateY(${y}px) rotate(${r}deg) scale(${sc}, ${sc * sy})`}}>{ch}</span>;
      })}
    </div>
  );
  return <>{layer(0.075, false)}{layer(0, true)}</>;
};

/* ---------- fond vivant ---------- */
const blob = (cx: number, cy: number, r: number, t: number, k: number) =>
  poly(Array.from({length: 72}, (_, i) => {
    const a = (i / 72) * Math.PI * 2, q = r * (1 + 0.13 * Math.sin(3 * a + t * 0.8 + k) + 0.07 * Math.sin(5 * a - t * 0.6 + k * 2));
    return {x: cx + q * Math.cos(a), y: cy + q * Math.sin(a)};
  }));
/** Turquoise, halo qui respire sur le temps, grandes formes ton sur ton et fils cousus qui défilent. */
export const Bg: React.FC<{seed?: number}> = ({seed = 0}) => {
  const now = useT(), t = settle(now, 0.35), g = 900 + 60 * pulse(now, 1);
  const seam = (y: number, a: number, k: number) => `M${Array.from({length: 41}, (_, i) => { const x = -100 + i * 32; return `${x} ${(y - x * 0.42 + a * Math.sin(x / 210 + t * 0.7 + k)).toFixed(1)}`; }).join('L')}`;
  return (
    <AbsoluteFill style={{background: `radial-gradient(${g}px ${g * 1.1}px at ${50 + 7 * Math.sin(t * 0.8 + seed)}% ${55 + 4 * Math.cos(t * 0.7 + seed)}%, ${C.glow}, ${C.bg} 78%)`}}>
      <Svg>
        <path d={blob(150 + 70 * Math.sin(t * 0.55 + seed), 430 + 60 * Math.cos(t * 0.5), 470, t, seed)} fill={C.white} opacity={0.13} />
        <path d={blob(990 - 60 * Math.sin(t * 0.5 + seed), 1500 + 80 * Math.sin(t * 0.6), 560, t, seed + 2)} fill="#12AFA6" opacity={0.22} />
        <path d={blob(900 + 50 * Math.cos(t * 0.7), 330, 250, t, seed + 4)} fill="#12AFA6" opacity={0.16} />
        <g fill="none" stroke={C.white} strokeLinecap="round" strokeWidth={9} strokeDasharray="34 30" opacity={0.3}>
          <path d={seam(1010, 70, seed)} strokeDashoffset={-t * 95} />
          <path d={seam(1950, 60, seed + 2)} strokeDashoffset={t * 80} />
        </g>
      </Svg>
    </AbsoluteFill>
  );
};
