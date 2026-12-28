import React from 'react';
import {AbsoluteFill, Img} from 'remotion';
import TL from '../timeline.json';
import {Bg, Burst, C, HandStroke, MANUS, Move, SHADOW, Svg, Title, eIO, eIn, eSwift, f, mix, prog, pulse, spr, useT, wiggle} from '../lib';

const S = TL.s2, PK = S.bagPeak;
/** Photo découpée en deux plans (sac et main / homme) : 1421×1404, affichée à 1080 de large, collée en bas à droite. */
const K = 1080 / 1421, TOP = 1920 - 1404 * K;
const full: React.CSSProperties = {position: 'absolute', left: 0, top: TOP, width: 1080, maxWidth: 'none'};

/** Poussée du sac vers la caméra : léger recul, jaillissement jusqu'au pic, puis retour à une pose avancée. */
const push = (t: number) => {
  const back = prog(t, PK - 0.3, PK - 0.13, eIO), go = prog(t, PK - 0.13, PK, eIn), rest = spr(t, PK + 0.05, 13, 0.62);
  return -0.065 * back * (1 - go) + go - 0.74 * rest;
};
const Man: React.FC = () => {
  const t = useT(), z = push(t), near = Math.max(0, z), press = pulse(t, 1, 0, 8);
  const swing = 2.2 * Math.sin((t / (2 * TL.beat)) * Math.PI) + 1.6 * wiggle(t, 2, 0);
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transformOrigin: '1080px 1920px', filter: near > 0.45 ? `blur(${(near - 0.45) * 5}px)` : undefined,
        transform: `translate(25px, ${14 * near}px) scale(${1.012 - 0.035 * near + 0.006 * Math.sin(t * 3)}, ${1.012 - 0.035 * near + 0.018 * press}) rotate(${0.7 * Math.sin((t / (4 * TL.beat)) * Math.PI * 2)}deg)`}}>
        <Img src={f('4173175-homme.png')} style={{...full, filter: SHADOW}} />
      </div>
      <AbsoluteFill style={{perspective: 1300, perspectiveOrigin: '560px 1200px'}}>
        <Move id="sac-pousse" blur={0.6} origin="150px 1420px" style={{width: 1080, height: 1920}} f={(u) => ({s: 1 + 0.55 * push(u), x: 40 * push(u) + 15 * prog(u, PK + 0.05, PK + 0.35), y: 105 * push(u)})}>
          <div style={{width: 1080, height: 1920, transformOrigin: `${430 * K}px ${TOP + 300 * K}px`, transform: `rotateX(${-9 * near}deg) rotateY(${13 * z}deg) rotate(${swing * (1 - 0.5 * near)}deg)`,
            filter: `drop-shadow(${10 + 30 * near}px ${22 + 60 * near}px ${22 + 34 * near}px rgba(6,50,61,${0.26 + 0.1 * near}))`}}>
            <Img src={f('4173175-sac.png')} style={full} />
          </div>
        </Move>
      </AbsoluteFill>
    </>
  );
};

/** Slogan : une plume invisible parcourt les lettres de haut en bas et de gauche à droite ; l'encre reste derrière elle. */
const PEN = (() => {
  let d = 'M150 740';
  for (let x = 162, i = 0; x < 960; x += 20, i++) d += `L${x + (i % 2 ? 0 : 16)} ${i % 2 ? 745 : 655}`;
  return d;
})();
const Slogan: React.FC = () => {
  const t = useT(), p = prog(t, S.slogan, S.slogan + S.sloganDur, (v) => mix(v, eIO(v), 0.5));
  if (p <= 0) return null;
  return (
    <Svg>
      <mask id="plume" maskUnits="userSpaceOnUse" x="0" y="560" width="1080" height="300">
        <path d={PEN} pathLength={1} fill="none" stroke="#fff" strokeWidth={74} strokeLinejoin="round" strokeLinecap="round" strokeDasharray="1 2" strokeDashoffset={1 - p} />
      </mask>
      <g mask={p < 1 ? 'url(#plume)' : undefined}>
        <text x={540} y={736} textAnchor="middle" fontFamily={MANUS} fontSize={112} fill={C.ink} stroke={C.ink} strokeWidth={3}>Un style de vie</text>
      </g>
    </Svg>
  );
};

export const Scene02: React.FC = () => (
  <AbsoluteFill>
    <Bg seed={2} />
    <Title text="ESTHER" top={170} size={200} at={S.name} step={S.nameStep} from={-190} w={21} z={0.58} waves={[S.say - 0.06, S.wave]} />
    <Title text="SHOP" top={390} size={200} at={S.name + 6 * S.nameStep} step={S.nameStep} from={170} w={21} z={0.58} waves={[S.say + 0.2, S.wave + 0.12]} />
    <Slogan />
    <Svg>
      <HandStroke d="M250 812C480 787 700 792 850 777" from={S.line} dur={S.lineDur} w={14} ease={eSwift} />
      <Burst x={855} y={774} at={S.line + S.lineDur - 0.05} r={34} n={5} a0={-70} a1={50} len={40} />
    </Svg>
    <Svg><Burst x={420} y={1450} at={PK - 0.03} r={500} n={8} a0={-152} a1={-66} len={70} w={15} /></Svg>
    <Man />
  </AbsoluteFill>
);
