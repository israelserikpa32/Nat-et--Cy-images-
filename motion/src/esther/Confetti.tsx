import React from 'react';
import {C, mix, useT} from './lib';

/* Orange et blancs seulement ; `ok` écarte ceux qui passeraient sur un texte. */
/* ---------- confettis de couturière : chutes de tissu et boutons ---------- */
const rnd = (n: number) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
export type Scrap = {x: number; y: number; vx: number; vy: number; k: number; s: number};
const DRAG = 2.4;
export const at = (p: Scrap, u: number, g = 1050) => {
  const e = (1 - Math.exp(-DRAG * u)) / DRAG;
  return {x: p.x + p.vx * e + 22 * Math.sin(u * 5 + p.k) - 22 * Math.sin(p.k), y: p.y + p.vy * e + g * (u / DRAG - e / DRAG)};
};
/** `n` confettis lancés d'un point, dans un éventail d'angles (degrés). */
export const launch = (n: number, x: number, y: number, dx: number, a0: number, a1: number, v: number, seed: number, ok: (p: Scrap) => boolean = () => true) => {
  const out: Scrap[] = [];
  for (let k = 0; out.length < n && k < 400; k++) {
    const r = (j: number) => rnd(seed + k * 7 + j), th = (mix(a0, a1, (out.length + r(0)) / n) * Math.PI) / 180, sp = v * (0.55 + 0.75 * r(1));
    const p = {x: x + dx * (2 * r(3) - 1), y, vx: sp * Math.cos(th), vy: sp * Math.sin(th), k: seed + k, s: 0.8 + 0.4 * r(2)};
    if (ok(p)) out.push(p);
  }
  return out;
};
export const Scraps: React.FC<{pieces: Scrap[]; hit: number; g?: number}> = ({pieces, hit, g}) => {
  const t = useT(), u = t - hit;
  if (u <= 0) return null;
  return (
    <g>
      {pieces.map((p, i) => {
        const r = (j: number) => rnd(p.k * 3 + j), q = at(p, u, g), c = i % 2 ? C.white : C.hot, ink = c === C.white ? C.hot : C.white, s = p.s * Math.min(1, u / 0.09);
        const rot = 360 * r(3) + (r(4) - 0.5) * 620 * u, flip = 0.35 + 0.65 * Math.abs(Math.cos(u * (4 + 3 * r(5)) + i));
        return (
          <g key={i} transform={`translate(${q.x.toFixed(1)} ${q.y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s.toFixed(3)} ${(s * flip).toFixed(3)})`}>
            {i % 3 === 1 || i % 7 === 0 ? (
              <>
                <circle r={20} fill={c} /><circle r={13.5} fill="none" stroke={ink} strokeWidth={2.5} opacity={0.7} />
                {[[-5, -5], [5, -5], [-5, 5], [5, 5]].map(([a, b]) => <circle key={`${a}${b}`} cx={a} cy={b} r={2.8} fill={ink} />)}
              </>
            ) : (
              <>
                <path d="M-26 -15L-20 -10L-14 -15L-8 -10L-2 -15L4 -10L10 -15L16 -10L22 -15L26 -12V12L22 15L16 10L10 15L4 10L-2 15L-8 10L-14 15L-20 10L-26 15Z" fill={c} />
                <path d="M-20 0H22" stroke={ink} strokeWidth={3.5} strokeDasharray="7 6" strokeLinecap="round" />
              </>
            )}
          </g>
        );
      })}
    </g>
  );
};
