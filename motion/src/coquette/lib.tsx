import React from 'react';
import {Easing, useCurrentFrame, useVideoConfig} from 'remotion';
import TL from './timeline.json';

export const C = {
  navy: '#081730', ink: '#0B1F42', royal: '#1F6FC4', cyan: '#49AFD6',
  haze: '#EAF1F8', white: '#FFFFFF', red: '#E0342B',
};
export const SANS = 'Geist';
export const SERIF = 'Young Serif';

export const eOut = Easing.bezier(0.16, 1, 0.3, 1);
export const eIn = Easing.bezier(0.6, 0, 0.9, 0.35);
export const eIO = Easing.bezier(0.76, 0, 0.18, 1);

/** Temps vidéo (s) du k-ième temps musical après le « drop ». */
export const K = (k: number) => TL.drop + k * TL.beat;
export const prog = (t: number, a: number, b: number, e: (x: number) => number = eOut) =>
  e(Math.min(1, Math.max(0, (t - a) / (b - a))));
export const mix = (a: number, b: number, p: number) => a + (b - a) * p;
/** Ressort sous-amorti analytique : 0 → 1. */
export const spr = (t: number, a: number, w = 13, z = 0.55) => {
  const x = t - a;
  if (x <= 0) return 0;
  const d = w * Math.sqrt(1 - z * z);
  return 1 - Math.exp(-z * w * x) * (Math.cos(d * x) + ((z * w) / d) * Math.sin(d * x));
};
export const useT = () => useCurrentFrame() / useVideoConfig().fps;

type P = {x?: number; y?: number; s?: number; r?: number; o?: number};
/**
 * Élément mobile avec flou de vitesse réel : le flou horizontal et vertical
 * vient du déplacement mesuré entre deux images.
 */
export const Move: React.FC<{
  id: string; f: (t: number) => P; style?: React.CSSProperties; origin?: string; blur?: number; children?: React.ReactNode;
}> = ({id, f, style, origin = '50% 50%', blur = 1, children}) => {
  const t = useT();
  const h = 1 / 60;
  const p = f(t), a = f(t - h), b = f(t + h);
  const ds = Math.abs((b.s ?? 1) - (a.s ?? 1)) * 60;
  const c = (v: number) => (v < 1.2 ? 0 : Math.min(60, v));
  const bx = c((Math.abs((b.x ?? 0) - (a.x ?? 0)) * 0.17 + ds) * blur);
  const by = c((Math.abs((b.y ?? 0) - (a.y ?? 0)) * 0.17 + ds) * blur);
  if ((p.o ?? 1) <= 0.001) return null;
  const on = bx + by > 0;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, ...style,
      transform: `translate(${p.x ?? 0}px, ${p.y ?? 0}px)`, opacity: p.o ?? 1, filter: on ? `url(#mb-${id})` : undefined}}>
      {on && (
        <svg width="0" height="0" style={{position: 'absolute'}}>
          <filter id={`mb-${id}`} x="-40%" y="-40%" width="180%" height="180%" colorInterpolationFilters="sRGB">
            <feGaussianBlur stdDeviation={`${bx} ${by}`} />
          </filter>
        </svg>
      )}
      <div style={{transform: `scale(${p.s ?? 1}) rotate(${p.r ?? 0}deg)`, transformOrigin: origin, width: '100%', height: '100%'}}>{children}</div>
    </div>
  );
};

/** Texte révélé mot à mot (masque), chaque mot à son instant ; sortie commune. */
export const Words: React.FC<{
  id: string; words: [string, number][]; out: number; size: number; color: string; y: number;
  font?: string; weight?: number; accent?: string; accentColor?: string; width?: number; lh?: number; ls?: string;
  /** Début (par rapport à l'instant du mot), durée d'entrée et durée de sortie. */
  lead?: number; dur?: number; exit?: number;
}> = ({id, words, out, size, color, y, font = SANS, weight = 750, accent, accentColor, width = 900, lh = 1.12, ls = '-0.035em', lead = 0.08, dur = 0.5, exit = 0.3}) => {
  const t = useT();
  if (t < words[0][1] - 0.2 || t > out + 0.4) return null;
  const q = prog(t, out, out + exit, eIn);
  return (
    <div style={{position: 'absolute', left: (1080 - width) / 2, width, top: y, textAlign: 'center', textWrap: 'balance', fontFamily: font,
      fontWeight: weight, fontSize: size, lineHeight: lh, letterSpacing: ls, color, opacity: 1 - q,
      transform: `translateY(${-60 * q}px)`, filter: q > 0.02 ? `blur(${q * 10}px)` : undefined}}>
      {words.map(([w, a], i) => {
        const p = prog(t, a - lead, a - lead + dur);
        return (
          <React.Fragment key={id + i}>
            <span style={{display: 'inline-block', overflow: 'hidden', padding: '0.06em 0.05em 0.2em', margin: '-0.06em -0.05em -0.2em', verticalAlign: 'top'}}>
              <span style={{display: 'inline-block', transform: `translateY(${(1 - p) * 140}%) rotate(${(1 - p) * 5}deg)`,
                filter: p > 0 && p < 0.9 ? `blur(${(1 - p) * 9}px)` : undefined,
                color: accent && w.replace(/[.,!]/g, '') === accent ? accentColor : undefined}}>{w}</span>
            </span>{' '}
          </React.Fragment>
        );
      })}
    </div>
  );
};
