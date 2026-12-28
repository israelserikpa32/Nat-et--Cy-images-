import React from 'react';
import {AbsoluteFill} from 'remotion';
import TL from '../timeline.json';
import {CardToFolder, FOLDER, FolderShape} from '../Folder';
import {bump, C, Disc, eIn, eIO, MaskText, mix, Move, prog, useT} from '../lib';

const S = TL.s3;
const CORNERS = [[90, 1480], [520, 1290], [990, 1440], [540, 1680]];
const LAND = `M${CORNERS.map((p) => p.join(' ')).join('L')}Z`;
const MID = {x: 535, y: 1472};
const svg: React.CSSProperties = {position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, overflow: 'visible'};

/** Terrain : contour en tirets qui se trace, puis vert, puis les bornes. */
const Land: React.FC = () => {
  const t = useT(), draw = prog(t, S.land, S.land + S.landDur, eIO), green = prog(t, S.land + S.landDur, S.land + S.landDur + S.landFill);
  if (t < S.land) return null;
  return (
    <svg viewBox="0 0 1080 1920" style={svg}>
      <mask id="agi-trace" maskUnits="userSpaceOnUse" x="0" y="1200" width="1080" height="560">
        <path d={LAND} pathLength={1} fill="none" stroke="#fff" strokeWidth={26} strokeDasharray="1 2" strokeDashoffset={1 - draw} />
      </mask>
      {green > 0 && <path d={LAND} fill={C.land} transform={`translate(${MID.x} ${MID.y}) scale(${green}) translate(${-MID.x} ${-MID.y})`} />}
      <path d={LAND} fill="none" stroke={C.navy} strokeWidth={10} strokeDasharray="34 22" strokeDashoffset={-(t - S.land) * 45} mask={draw < 1 ? 'url(#agi-trace)' : undefined} />
      {CORNERS.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={30 * prog(t, S.stakes[i], S.stakes[i] + S.stakeDur)} fill={C.red} />)}
    </svg>
  );
};

/** Dossier : il flotte, puis se pose à `folderHit`. Son ombre se resserre pendant la chute. */
const Folder: React.FC = () => {
  const t = useT(), fall = (u: number) => prog(u, S.folderDown, S.folderHit, eIn), k = fall(t);
  if (t < S.exitCard) return <CardToFolder />;
  return (
    <Move id="folder" reach={260} style={{left: FOLDER.x - FOLDER.w / 2, top: FOLDER.y - FOLDER.h / 2, width: FOLDER.w, height: FOLDER.h}}
      f={(u) => ({
        y: -(FOLDER.hover + 9 * Math.sin((u - S.exitCard) * 4.4)) * (1 - fall(u)),
        s: mix(FOLDER.s, 1, fall(u)) * (1 - 0.018 * bump(u, S.folderHit, 0.16)), r: FOLDER.r,
      })}>
      <FolderShape style={{filter: `drop-shadow(0 ${mix(46, 8, k)}px ${mix(30, 7, k)}px rgba(18,36,107,${mix(0.2, 0.24, k) * prog(t, S.exitCard, S.exitCard + 0.25, eIO)}))`}} />
    </Move>
  );
};

/** Repère : tombe, s'écrase un peu, puis gonfle jusqu'à devenir le fond bordeaux. */
const Pin: React.FC = () => {
  const t = useT();
  if (t < S.pin) return null;
  const w = prog(t, S.pinHit, S.pinHit + S.wave), squash = bump(t, S.pinHit - 0.01, 0.17), hole = 42 * (1 - prog(t, S.exit, S.exit + S.hole, eIO));
  // échelle multiplicative : 10 puissance p
  const grow = (u: number) => prog(u, S.swell, S.cover, eIO);
  return (
    <>
      {w < 1 && t >= S.pinHit && (
        <svg viewBox="0 0 1080 1920" style={svg}>
          <ellipse cx={790} cy={1438} rx={210 * w} ry={72 * w} fill="none" stroke={C.sky} strokeWidth={26 * (1 - w)} />
        </svg>
      )}
      <Move id="pin" reach={112} origin="790px 1252px" style={{width: 1080, height: 1920}}
        f={(u) => ({x: -250 * grow(u), y: mix(-1500, 0, prog(u, S.pin, S.pinHit, eIn)) - 292 * grow(u), s: Math.exp(Math.log(10) * grow(u))})}>
        <svg viewBox="0 0 1080 1920" style={svg}>
          <g transform={`translate(790 1438) scale(${1 + 0.1 * squash} ${1 - 0.13 * squash}) translate(-790 -1438)`}>
            <path transform="translate(0 1010)" d="M790 130c-64 0-112 48-112 112 0 82 112 186 112 186s112-104 112-186c0-64-48-112-112-112Z" fill={C.red} />
            {hole > 0.2 && <circle cx={790} cy={1252} r={hole} fill={C.white} />}
          </g>
        </svg>
      </Move>
    </>
  );
};

/** 9,95 → 12,30 s : dessinée au-dessus de la fin de la scène 2 (le fond ciel n'est posé qu'à 10,244). */
export const Scene03: React.FC = () => {
  const t = useT();
  if (t >= S.cover - 0.001) return <AbsoluteFill style={{background: C.red}} />;
  return (
    <AbsoluteFill style={{background: t >= S.folder ? C.sky : undefined}}>
      {t >= S.arc && <Disc x={-600} y={mix(1920, 860, prog(t, S.arc, S.arc + S.arcDur, eIO)) - 10 * prog(t, S.arc + S.arcDur, S.exit, eIO)} d={2280} color={C.white} />}
      <MaskText text="Suivi de" y={370} size={170} at={S.line1} dur={S.lineDur} color={C.navy} />
      <MaskText text="dossiers" y={540} size={190} at={S.line2} dur={S.lineDur} color={C.navy} />
      <MaskText text="et de biens fonciers" y={760} size={82} at={S.line3} dur={S.line3Dur} />
      <Land />
      <Folder />
      <Pin />
    </AbsoluteFill>
  );
};
