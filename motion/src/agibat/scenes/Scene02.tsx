import React from 'react';
import {AbsoluteFill, Img} from 'remotion';
import TL from '../timeline.json';
import {CARD, CardToFolder, Villa} from '../Folder';
import {C, type Cam, centered, Disc, Dive, eIn, eIO, f, MaskText, Mention, mix, Move, type Pose, prog, type, useT} from '../lib';

const S = TL.s2;

/* ---------- 2a : le nom ---------- */
/** Trou bas du B d'« AGIBAT » (Geist 850, 264 px, centré, y 800) : contour du glyphe, calé sur le rendu mesuré. */
const HOLE = {x0: 516.25, base: 1025.5, k: 0.264};
const NAME = {x: 540, y: 932}, NAME_S = 1.06;
const inName = (x: number, y: number) => ({x: mix(NAME.x, x, NAME_S), y: mix(NAME.y, y, NAME_S)});
const AIM = inName(599.5, 967), ZOOM = 55;
/** Le trou couvre l'écran à `zoomEnd` ; la courbe finit juste après, pour que la photo n'arrive pas figée. */
const dive = (t: number) => prog(t, S.zoom, S.zoomEnd + 0.06, eIO);
/** La caméra file vers le trou : échelle exponentielle, le trou vient au centre de l'écran. */
const cam = (t: number): Cam => {
  const p = dive(t);
  return {x: mix(AIM.x, 540, p), y: mix(AIM.y, 960, p), s: Math.exp(Math.log(ZOOM) * p)};
};
const hole = (k: Cam) => {
  const q = (u: number, v: number) => {
    const p = inName(HOLE.x0 + u * HOLE.k, HOLE.base - v * HOLE.k);
    return `${(k.x + (p.x - AIM.x) * k.s).toFixed(2)} ${(k.y + (p.y - AIM.y) * k.s).toFixed(2)}`;
  };
  return `path("M${q(250, 143.4)}L${q(376.9, 143.4)}Q${q(422.9, 143.4)} ${q(453.4, 162.15)}Q${q(483.9, 180.9)} ${q(483.9, 220.7)}Q${q(483.9, 260.5)} ${q(453.85, 279.85)}Q${q(423.8, 299.2)} ${q(376.9, 299.2)}L${q(250, 299.2)}Z")`;
};

const Curve2: React.FC = () => {
  const t = useT();
  return <Disc x={300 + mix(1300, 0, prog(t, S.curve2, S.curve2 + S.curveDur)) - 30 * prog(t, S.curve2 + S.curveDur, S.exit, eIO)} y={-520} d={1400} color={C.navy2} />;
};

const NameWorld: React.FC = () => {
  const t = useT(), pose = mix(1, NAME_S, prog(t, S.name + S.nameDur, S.zoom, eIO));
  return (
    <>
      {t >= S.curve2 && <Curve2 />}
      {t >= S.sky && <Disc x={-500 + 60 * prog(t, S.sky, S.zoom, eIO)} y={mix(1960, 1000, prog(t, S.sky, S.sky + S.curveDur))} d={1700} color={C.sky} />}
      <AbsoluteFill style={{transformOrigin: `${NAME.x}px ${NAME.y}px`, transform: `scale(${pose})`}}>
        {t >= S.chez - 0.001 && <Move id="chez" style={{...centered(650), ...type(120, C.sky2)}}
          f={(u) => ({y: 80 * (1 - prog(u, S.chez, S.chez + S.chezDur)), o: prog(u, S.chez - 0.03, S.chez + 0.05)})}>Chez</Move>}
        {t >= S.name && <Move id="name" reach={460} style={{...centered(800), ...type(264)}}
          f={(u) => ({s: mix(0.3, 1, prog(u, S.name, S.name + S.nameDur)), o: prog(u, S.name - 0.04, S.name + 0.02)})}>AGIBAT</Move>}
      </AbsoluteFill>
    </>
  );
};

const NamePart: React.FC = () => {
  const t = useT(), p = dive(t), now = cam(t), seen = prog(t, S.zoom - 0.04, S.zoom + 0.05, eIO);
  // la villa grandit dans le trou, toujours plus haute que lui, et arrive plein écran
  const k = Math.max(mix(0.35, 1, p), Math.min(1, (44 * now.s * 1.15) / 1920));
  return (
    <Dive at={AIM} cam={cam} smear={0.15} overlay={seen > 0 ? (c) => (
      <AbsoluteFill style={{clipPath: hole(c), opacity: seen}}>
        <AbsoluteFill style={{transformOrigin: '0 0', transform: `translate(${now.x - 540 * k}px, ${now.y - 960 * k}px) scale(${k})`}}><Villa w={1080} h={1920} /></AbsoluteFill>
        {now.s > 7 && <Mention right={1080 - Math.min(990, now.x + 36 * now.s)} top={Math.min(1620, now.y + 21.7 * now.s - 100)} />}
      </AbsoluteFill>
    ) : undefined}><NameWorld /></Dive>
  );
};

/* ---------- 2b : la gérance ---------- */
const SHADOW = '0 34px 70px rgba(0,0,0,.45)', STACK = '0 6px 18px rgba(0,0,0,.35)';
/** Carte photo complète, avec sa mention, dans le repère de l'écran. */
const Card: React.FC<{id: string; f: (t: number) => Pose; shadow?: string; children: React.ReactNode}> = ({id, f: fn, shadow = SHADOW, children}) => (
  <Move id={id} f={fn} reach={500} style={{left: CARD.x, top: CARD.y, width: CARD.w, height: CARD.h}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: CARD.r, overflow: 'hidden', boxShadow: shadow}}>
      {children}
      <Mention right={30} top={810} />
    </div>
  </Move>
);
const Photo: React.FC<{src: string; left: number; zoom: number}> = ({src, left, zoom}) => (
  <Img src={f(src)} style={{position: 'absolute', height: 900, left, top: 0, maxWidth: 'none', transform: `scale(${zoom})`}} />
);

const CardsPart: React.FC = () => {
  const t = useT();
  const back = (u: number) => prog(u, S.back, S.back + S.backDur, eIn), land = (u: number, a: number) => prog(u, a, a + S.cardDur);
  /** Rang dans la pile (0 = dessus) : 5 % plus étroite et 20 px plus haute à chaque rang, quel que soit le rétrécissement. */
  const rank = (u: number, ...over: number[]) => {
    const n = over.reduce((m, a) => m + land(u, a), 0) * (1 - prog(u, S.back, S.back + S.backDur, eIO));
    return {y: -n * (20 + 0.025 * CARD.h), s: 1 - 0.05 * n};
  };
  const zoom1 = mix(1, 1.05, prog(t, S.card1 + S.card1Dur, S.exit, eIO));
  const recede = prog(t, S.card1, S.card1 + S.card1Dur, eIO), out = (u: number) => -900 * prog(u, S.exit, S.exit + S.exitTextDur, eIn);
  const open = prog(t, S.skyOpen, S.fold, eIO), R = 1420 * open;
  return (
    <>
      <Curve2 />
      {R > 0 && <Disc x={mix(540, 420, open) - R} y={mix(1260, 1192, open) - R} d={2 * R} color={C.sky} />}
      {recede < 1 ? (
        <div style={{position: 'absolute', left: mix(0, CARD.x, recede), top: mix(0, CARD.y, recede), width: mix(1080, CARD.w, recede), height: mix(1920, CARD.h, recede), borderRadius: CARD.r * recede, overflow: 'hidden', boxShadow: SHADOW}}>
          <Villa w={mix(1080, CARD.w, recede)} h={mix(1920, CARD.h, recede)} />
          <Mention right={mix(90, 30, recede)} top={1620 - mix(0, CARD.y, recede)} />
        </div>
      ) : t < S.exit ? (
        <Card id="card1" f={(u) => { const k = rank(u, S.card2, S.card3); return {y: k.y, s: k.s * mix(1, 1.02, prog(u, S.back + S.backDur, S.exit, eIO))}; }}><Villa w={CARD.w} h={CARD.h} zoom={zoom1} /></Card>
      ) : null}
      {t >= S.card2 && back(t) < 1 && <Card id="card2" shadow={STACK} f={(u) => ({...rank(u, S.card3), x: 1250 * (1 - land(u, S.card2) + back(u)), r: 8 * (1 - land(u, S.card2) + back(u))})}>
        <Photo src="villa_moderne_19963719.jpg" left={-300} zoom={mix(1, 1.04, prog(t, S.card2, S.back, eIO))} /></Card>}
      {t >= S.card3 && back(t) < 1 && <Card id="card3" shadow={STACK} f={(u) => ({x: -1250 * (1 - land(u, S.card3) + back(u)), r: -8 * (1 - land(u, S.card3) + back(u))})}>
        <Photo src="immeuble_36355688.jpg" left={-240} zoom={mix(1, 1.04, prog(t, S.card3, S.back, eIO))} /></Card>}
      {t < S.exit + S.exitTextDur && <Move id="texts" f={(u) => ({y: out(u)})} style={{width: 1080, height: 800}}>
        {t >= S.title && <Move id="gerance" reach={400} style={{...centered(390), ...type(230)}}
          f={(u) => ({s: mix(1.6, 1, prog(u, S.title, S.title + S.titleDur)), o: prog(u, S.title - 0.03, S.title + 0.05)})}>Gérance</Move>}
        <MaskText text="de maisons et résidences" y={650} size={74} at={S.sub} dur={S.subDur} step={S.subStep} color={C.sky2} />
      </Move>}
      {t >= S.exit && <CardToFolder zoom={zoom1} />}
    </>
  );
};

/** 5,366 → 10,30 s : le nom, la traversée du B, les trois cartes, puis la carte qui se replie en dossier. */
export const Scene02: React.FC = () => {
  const t = useT();
  return <AbsoluteFill style={{background: C.navy}}>{t < S.zoomEnd ? <NamePart /> : <CardsPart />}</AbsoluteFill>;
};
