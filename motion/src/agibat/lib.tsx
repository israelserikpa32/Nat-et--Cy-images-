import React from 'react';
import {AbsoluteFill, Easing, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/fonts';

export const f = (n: string) => staticFile(`agibat/${n}`);
export const FONT = 'AgibatGeist';
loadFont({family: FONT, url: f('geist.woff2'), weight: '100 900'});

export const C = {
  navy: '#12246B', navy2: '#1b3590', red: '#B02E45', red2: '#c23a4c', sky: '#38A8D8', sky2: '#8fdcf7', white: '#ffffff',
  land: '#cfeedd', line: '#9fb0cf',
};

export const eOut = Easing.bezier(0.16, 1, 0.3, 1); // ENTRÉE
export const eIn = Easing.bezier(0.6, 0, 0.9, 0.35); // SORTIE
export const eIO = Easing.bezier(0.65, 0, 0.35, 1); // DÉPLACEMENT
export const mix = (a: number, b: number, p: number) => a + (b - a) * p;
export const prog = (t: number, a: number, b: number, e: (x: number) => number = eOut) => e(Math.min(1, Math.max(0, (t - a) / (b - a))));
/** Bosse 0 → 1 → 0, départ et arrivée à vitesse nulle (sursauts, pulsations). */
export const bump = (t: number, a: number, dur: number) => {
  const x = (t - a) / dur;
  return x <= 0 || x >= 1 ? 0 : Math.sin(Math.PI * x) ** 2;
};
export const useT = () => useCurrentFrame() / useVideoConfig().fps;

export type Pose = {x?: number; y?: number; s?: number; r?: number; o?: number};
/**
 * Élément mobile. Le flou suit la vitesse réelle (déplacement entre deux demi-images), 24 px au plus, nul à l'arrivée.
 * `reach` : distance entre l'origine et le bord de l'élément, pour le flou dû au changement d'échelle.
 */
export const Move: React.FC<{id: string; f: (t: number) => Pose; style?: React.CSSProperties; origin?: string; reach?: number; blur?: number; children?: React.ReactNode}> = ({
  id, f: fn, style, origin = '50% 50%', reach = 200, blur = 1, children,
}) => {
  const t = useT(), h = 1 / 60, p = fn(t), a = fn(t - h), b = fn(t + h);
  if ((p.o ?? 1) <= 0.001 || (p.s ?? 1) <= 0.001) return null;
  const d = (k: 'x' | 'y') => Math.abs((b[k] ?? 0) - (a[k] ?? 0)), ds = Math.abs((b.s ?? 1) - (a.s ?? 1)) * reach;
  const c = (v: number) => (v < 1 ? 0 : Math.min(24, v));
  const bx = c((d('x') + ds) * 0.15 * blur), by = c((d('y') + ds) * 0.15 * blur), on = bx + by > 0;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, ...style, transform: `translate(${p.x ?? 0}px, ${p.y ?? 0}px)`, opacity: p.o ?? 1, filter: on ? `url(#amb-${id})` : undefined}}>
      {on && (
        <svg width="0" height="0" style={{position: 'absolute'}}>
          <filter id={`amb-${id}`} x="-40%" y="-40%" width="180%" height="180%" colorInterpolationFilters="sRGB"><feGaussianBlur stdDeviation={`${bx} ${by}`} /></filter>
        </svg>
      )}
      <div style={{transform: `scale(${p.s ?? 1}) rotate(${p.r ?? 0}deg)`, transformOrigin: origin, width: '100%', height: '100%'}}>{children}</div>
    </div>
  );
};

export type Cam = {x: number; y: number; s: number};
/**
 * Caméra qui plonge vers un point de la scène, avec flou radial : le point visé reste net, les bords filent.
 * `cam(t)` donne la place à l'écran (x, y) du point `at`, et l'échelle.
 * `overlay(k)` : ce qui se dessine en repère écran à travers la scène (la photo vue dans un trou, par exemple).
 * `smear` : longueur de la traînée au bord du cadre, en part de la distance au point visé.
 */
export const Dive: React.FC<{at: {x: number; y: number}; cam: (t: number) => Cam; samples?: number; smear?: number; overlay?: (k: Cam) => React.ReactNode; children: React.ReactNode}> = ({
  at, cam, samples = 16, smear = 0.085, overlay, children,
}) => {
  const t = useT(), h = 1 / 60, a = cam(t - h), b = cam(t + h), now = cam(t);
  const speed = Math.abs(Math.log(b.s / a.s)); // changement d'échelle relatif sur une image
  const shutter = Math.min(0.5, smear / Math.max(speed, 1e-6)); // traînée bornée au bord du cadre
  const n = speed * 0.5 > 0.004 ? samples : 1;
  return (
    <>
      {Array.from({length: n}, (_, i) => {
        const k = n === 1 ? now : cam(t + ((i / (n - 1)) - 0.5) * shutter * 2 * h);
        return (
          <AbsoluteFill key={i} style={{opacity: 1 / (i + 1)}}>
            <AbsoluteFill style={{transformOrigin: '0 0', transform: `translate(${k.x - at.x * k.s}px, ${k.y - at.y * k.s}px) scale(${k.s})`}}>{children}</AbsoluteFill>
            {overlay?.(k)}
          </AbsoluteFill>
        );
      })}
    </>
  );
};

/* ---------- formes ---------- */
/** Disque plein : x, y = coin haut gauche, d = diamètre (comme dans le storyboard). */
export const Disc: React.FC<{x: number; y: number; d: number; color: string; style?: React.CSSProperties}> = ({x, y, d, color, style}) => (
  <div style={{position: 'absolute', left: x, top: y, width: d, height: d, borderRadius: '50%', background: color, ...style}} />
);

/** Grande courbe marine : sommet à la hauteur y, tout est marine dessous. À y = -200 elle couvre l'écran entier, coins compris. */
export const NavyHill: React.FC<{y: number; x?: number; d?: number}> = ({y, x = -460, d = 2000}) => (
  <>
    <Disc x={x} y={y} d={d} color={C.navy} />
    <div style={{position: 'absolute', left: x, top: y + d / 2, width: d, height: 1400, background: C.navy}} />
  </>
);

/* ---------- texte ---------- */
export const type = (size: number, color: string = C.white, weight = 850, track = -0.04): React.CSSProperties => ({
  fontFamily: FONT, fontWeight: weight, fontSize: size, lineHeight: 1, letterSpacing: `${track}em`, whiteSpace: 'pre', color,
});
/** Bloc centré de 1080 px, à la hauteur y du storyboard. */
export const centered = (y: number): React.CSSProperties => ({left: 0, top: y, width: 1080, textAlign: 'center'});

/** Mots qui montent sous un masque, un par un (`step` = 0 : la ligne entière d'un bloc). */
export const MaskText: React.FC<{text: string; y: number; size: number; at: number; dur: number; step?: number; color?: string; weight?: number; track?: number; style?: React.CSSProperties}> = ({
  text, y, size, at, dur, step = 0, color, weight, track, style,
}) => {
  const t = useT(), pad = size * 0.24;
  if (t < at) return null;
  return (
    <div style={{position: 'absolute', ...centered(y), ...type(size, color, weight, track), ...style}}>
      {(step ? text.split(' ') : [text]).map((m, i, all) => {
        const a = at + i * step;
        return (
          <React.Fragment key={i}>
            <span style={{display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', padding: `${pad}px ${pad / 2}px`, margin: `${-pad}px ${-pad / 2}px`}}>
              <span style={{display: 'inline-block', transform: `translateY(${(1 - prog(t, a, a + dur)) * (size + 2 * pad)}px)`}}>{m}</span>
            </span>
            {i < all.length - 1 ? ' ' : ''}
          </React.Fragment>
        );
      })}
    </div>
  );
};

/* ---------- logo et mention ---------- */
const Win: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect width="70" height="70" rx="4" fill="#fff" stroke={C.navy} strokeWidth="5" />
    <path fill={C.navy} d="M11 11h21v21H11zM38 11h21v21H38zM11 38h21v21H11zM38 38h21v21H38z" />
  </g>
);
/** Logo redessiné, viewBox 920×720. */
export const Logo: React.FC<{width: number; height: number; style?: React.CSSProperties}> = ({width, height, style}) => (
  <svg viewBox="0 0 920 720" width={width} height={height} style={{display: 'block', ...style}}>
    <g fill="none" stroke={C.red}>
      <path d="M366 196L446 134L492 154L600 68L898 214" strokeWidth="36" />
      <path d="M816 210V522" strokeWidth="32" />
      <path d="M298 296L446 194L650 310" strokeWidth="28" />
      <path d="M621 306V500" strokeWidth="30" />
      <path d="M36 336L245 184L352 258" strokeWidth="28" />
      <path d="M99 320V536" strokeWidth="30" />
    </g>
    <Win x={607} y={170} /><Win x={416} y={250} /><Win x={213} y={306} />
    <path d="M34 594C300 488 640 488 912 570C640 522 300 520 34 594Z" fill={C.navy} stroke={C.navy} strokeWidth="6" />
    <text x="462" y="692" textAnchor="middle" fontFamily={FONT} fontWeight="800" fontSize="112" fill={C.navy}>AGIBAT - Sarl</text>
  </svg>
);
/** Étiquette fixe du logo, au-dessus de tout, jamais emportée par la caméra. */
export const LogoLabel: React.FC = () => (
  <div style={{position: 'absolute', left: 54, top: 72, width: 330, height: 258, boxSizing: 'border-box', padding: '11px 15px', background: C.white, borderRadius: 34, boxShadow: '0 14px 34px rgba(0,0,0,.27)'}}>
    <Logo width={300} height={235} />
  </div>
);
/** Pastille obligatoire sur chaque photo. */
export const Mention: React.FC<{right?: number; top?: number; style?: React.CSSProperties}> = ({right = 54, top = 84, style}) => (
  <div style={{position: 'absolute', right, top, ...type(30, C.white, 600, 0), background: 'rgba(0,0,0,.67)', padding: '14px 22px', borderRadius: 40, ...style}}>Image d’illustration</div>
);
