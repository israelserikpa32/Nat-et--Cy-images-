import React from 'react';
import {Img} from 'remotion';
import TL from './timeline.json';
import {C, eIO, f, Mention, mix, Move, prog, useT} from './lib';

const S = TL.s2;
export const CARD = {x: 60, y: 810, w: 960, h: 900, r: 60};
/** Dossier en vol à la fin du raccord : 70 px au-dessus de sa place, échelle 1,08, -7°. */
export const FOLDER = {x: 420, y: 1262, w: 508, h: 424, hover: 70, s: 1.08, r: -7};

/** Dossier de la maquette. `sheet` : avec le document et ses lignes sur la couverture. */
export const FolderShape: React.FC<{sheet?: boolean; color?: string; style?: React.CSSProperties}> = ({sheet = true, color = C.navy, style}) => (
  <svg viewBox="166 90 508 424" width={FOLDER.w} height={FOLDER.h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', ...style}}>
    <path d="M190 90h170l40 46h250a24 24 0 0 1 24 24v330a24 24 0 0 1-24 24H190a24 24 0 0 1-24-24V114a24 24 0 0 1 24-24Z" fill={color} />
    {sheet && <>
      <rect x="220" y="170" width="400" height="310" rx="14" fill="#fff" />
      <path d="M262 235h300M262 295h250M262 355h300M262 415h180" stroke={C.line} strokeWidth="20" strokeLinecap="round" />
    </>}
  </svg>
);

/** Photo de villa_jardin cadrée comme dans la maquette, pour une boîte de w × h : même point de la photo au centre. */
export const Villa: React.FC<{w: number; h: number; zoom?: number}> = ({w, h, zoom = 1}) => {
  const pw = (h * 2900) / 1935;
  return <Img src={f('villa_jardin_hd.jpg')} style={{position: 'absolute', height: h, width: pw, maxWidth: 'none', top: 0, left: w / 2 - pw * (869 / 1348.8), transformOrigin: `${pw * (869 / 1348.8)}px 50%`, transform: `scale(${zoom})`}} />;
};

/**
 * Raccord 9,95 → 10,30 : la carte photo rétrécit, blanchit en feuille, et une couverture marine se rabat dessus à 10,244.
 * À partir de 10,30 c'est exactement le dossier de la maquette, en vol (voir FOLDER).
 * La scène 3 peut le redessiner au-dessus de son arc blanc dès 9,95 : même rendu, au pixel près.
 */
export const CardToFolder: React.FC<{zoom?: number; scale?: number}> = ({zoom = 1.05, scale = 1.02}) => {
  const t = useT(), P = (u: number) => prog(u, S.exit, S.exitEnd, eIO), p = P(t);
  const white = prog(t, S.exit + 0.05, S.exit + 0.19, eIO), swing = prog(t, S.flap, S.fold, eIO);
  // repère local : la carte garde 960 de large, le dossier suit à l'échelle
  const end = (470 / 960) * FOLDER.s, k = 960 / 470, H = mix(900, 326 * k, p), W = 960;
  return (
    <Move id="fold" reach={300} style={{left: 540 - W / 2, top: 1260 - 450, width: W, height: 900}}
      f={(u) => ({x: mix(0, FOLDER.x - 540, P(u)), y: mix(0, FOLDER.y - FOLDER.hover - 1260, P(u)), s: mix(scale, end, P(u)), r: mix(0, FOLDER.r, P(u))})}>
      <div style={{position: 'absolute', left: 480 - FOLDER.w / 2, top: 450 - FOLDER.h / 2, width: FOLDER.w, height: FOLDER.h, transform: `scale(${k * mix(0.84, 1, p)})`, opacity: p > 0 ? 1 : 0}}>
        <FolderShape sheet={false} />
      </div>
      {swing < 1 && (
        <div style={{position: 'absolute', left: 0, top: 450 - H / 2, width: W, height: H, borderRadius: mix(CARD.r, 30, p), overflow: 'hidden', background: C.white, boxShadow: `0 34px 70px rgba(0,0,0,${0.45 * (1 - p)})`}}>
          <Villa w={W} h={H} zoom={zoom} />
          <Mention right={30} top={H - 90} />
          <div style={{position: 'absolute', inset: 0, background: C.white, opacity: white}} />
        </div>
      )}
      {swing > 0 && (
        <div style={{position: 'absolute', left: 480 - FOLDER.w / 2, top: 450 - FOLDER.h / 2, width: FOLDER.w, height: FOLDER.h, transform: `scale(${k * mix(0.84, 1, p)})`}}>
          <FolderShape style={{transformOrigin: '0 50%', transform: `perspective(1400px) rotateY(${-90 * (1 - swing)}deg)`}} />
        </div>
      )}
    </Move>
  );
};
