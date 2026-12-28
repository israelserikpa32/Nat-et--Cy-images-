import React from 'react';
import {AbsoluteFill, Img} from 'remotion';
import TL from '../timeline.json';
import {bump, C, type Cam, Disc, Dive, eIO, f, Mention, mix, Move, prog, type, useT} from '../lib';

const S = TL.s1;
/** Point du « ? » de « Chantier ? », mesuré sur le rendu (repère de la scène, avant caméra). Il est carré : r = demi-côté. */
const DOT = {x: 885, y: 846.4, r: 16};
/** Centre du cran de caméra : assez haut pour que les mots restent sous le logo et que l'homme ne remonte pas. */
const PIVOT = {x: 540, y: 420}, PUSH = 1.04;
const AIM = {x: mix(PIVOT.x, DOT.x, PUSH), y: mix(PIVOT.y, DOT.y, PUSH)};
const ZOOM = 64;

/** Plongée : l'échelle croît de façon exponentielle (vitesse ressentie régulière), le point vient au centre. */
const cam = (t: number): Cam => {
  const p = prog(t, S.zoom, S.zoomEnd, eIO);
  return {x: mix(AIM.x, 540, p), y: mix(AIM.y, 960, p), s: Math.exp(Math.log(ZOOM) * p)};
};
const jump = (t: number, i: number) => 1 + 0.04 * bump(t, S.jump + i * S.jumpStep, S.jumpDur);

const World: React.FC = () => {
  const t = useT(), s = cam(t).s;
  const circle = prog(t, S.circle, S.circle + S.circleDur), drift = prog(t, 0, S.zoom, eIO);
  const curve = prog(t, S.curve, S.curve + S.curveDur);
  const push = mix(1, PUSH, prog(t, S.push, S.push + S.pushDur, eIO));
  return (
    <>
      <AbsoluteFill style={{transform: `scale(${push})`, transformOrigin: `${PIVOT.x}px ${PIVOT.y}px`}}>
        <Disc x={380 - 40 * drift} y={620} d={1500} color={C.red2} style={{transform: `scale(${mix(0.6, 1, circle)})`}} />
        {curve > 0 && s < 25 && <Disc x={mix(1080, 330, curve)} y={mix(1920, 1250, curve)} d={1500} color={C.navy} />}
        <Move id="maison" origin="0 50%" reach={420} blur={t < 0.02 ? 0 : 1} style={{left: 70, top: 380, ...type(200)}}
          f={(u) => {
            const k = prog(u, S.tidy, S.tidy + S.wordDur, eIO);
            // corps 200 → 180 : l'échelle 0,9 part du milieu gauche, d'où la correction de hauteur
            return {y: -20 * k, s: mix(mix(1.08, 1, prog(u, S.maison, S.maison + S.maisonDur)), 0.9, k) * (1 + 0.05 * bump(u, S.pulse, S.pulseDur)) * jump(u, 0)};
          }}>Maison ?</Move>
        {t >= S.terrain && <Move id="terrain" origin="0 50%" reach={370} style={{left: 70, top: 540, ...type(180)}}
          f={(u) => ({x: mix(-770, 0, prog(u, S.terrain, S.terrain + S.wordDur)), s: jump(u, 1)})}>Terrain ?</Move>}
        {t >= S.chantier && <Move id="chantier" origin="50% 50%" reach={430} style={{left: 70, top: 710, ...type(180, C.sky2)}}
          f={(u) => ({x: 433 * (jump(u, 2) - 1), s: mix(2.2, 1, prog(u, S.chantier, S.chantier + S.wordDur)) * jump(u, 2), o: prog(u, S.chantier - 0.03, S.chantier + 0.04)})}>Chantier ?</Move>}
        {s < 25 && <Img src={f('homme_souriant.png')} style={{position: 'absolute', left: -25, top: 917, width: 1109, transformOrigin: '50% 100%',
          transform: `scale(${mix(1.08, 1, prog(t, S.man, S.man + S.manDur)) * mix(1, 1.05, prog(t, S.man + S.manDur, S.zoom, eIO))})`}} />}
      </AbsoluteFill>
      {s < 25 && <div style={{position: 'absolute', left: 54, top: 1530, width: 972, boxSizing: 'border-box', padding: '36px 0', textAlign: 'center', borderRadius: 30, background: C.white, ...type(66, C.navy)}}>Immobilier et construction</div>}
    </>
  );
};

/** 0 → 5,45 s : trois questions, puis la caméra plonge dans le point du dernier « ? », qui devient le fond marine. */
export const Scene01: React.FC = () => {
  const t = useT(), k = cam(t);
  // le disque s'ouvre dans le point (anneau ciel clair autour), puis déborde et couvre tout à `cover`
  const open = 0.86 * prog(t, S.disc - 0.02, S.disc + 0.12) + 0.75 * prog(t, S.disc + 0.1, S.cover, eIO), R = DOT.r * PUSH * k.s * open;
  return (
    <AbsoluteFill style={{background: C.red}}>
      <Dive at={AIM} cam={cam}><World /></Dive>
      <Mention />
      {R > 0 && <Disc x={k.x - R} y={k.y - R} d={2 * R} color={C.navy} />}
    </AbsoluteFill>
  );
};
