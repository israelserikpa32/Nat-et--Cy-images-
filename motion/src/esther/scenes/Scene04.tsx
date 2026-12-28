import React from 'react';
import {AbsoluteFill} from 'remotion';
import TL from '../timeline.json';
import {Bg, Burst, C, ChipBurst, HandStroke, Title, prog, useT} from '../lib';
import {Defile, FlipChip, Look} from '../Defile';

const S = TL.s4, B = TL.beat;
const bump = (y: number, a: number, b: number) => (y <= a || y >= b ? 0 : Math.sin((Math.PI * (y - a)) / (b - a)) ** 1.6);
const swing = (t: number, k = 0) => Math.sin((t / (2 * B)) * Math.PI * 2 + k);

/** La flèche avance vers la gauche pendant le zoom : sa pointe reste posée sur la bande dorée. */
const Arrow: React.FC = () => {
  const t = useT();
  return (
    <g transform={`translate(${-22 * prog(t, S.push3, S.push3 + 0.3)} 0)`}>
      <HandStroke d="M735 80C860 230 850 480 612 596" from={S.arrow} dur={0.24} w={22} color={C.ink} />
      <HandStroke d="M610 597L712 608" from={S.arrowHead} dur={0.1} w={22} color={C.ink} />
      <HandStroke d="M610 597L664 508" from={S.arrowHead + 0.03} dur={0.1} w={22} color={C.ink} />
    </g>
  );
};

// Tenues en pied : chaussures et canne restent toujours dans le cadre, même au plus grand.
const LOOKS: Look[] = [
  {
    // En pied, puis avancée franche.
    img: '9512950-net.png', w: 495, h: 1431, height: 1306, top: 562, x: 548, word: 'Costumes', chip: 480, disc: C.white, push: {at: S.push1, dur: 0.3, from: 0.92, to: 1.01}, drift: 0.985,
    back: (
      <>
        <HandStroke d="M52 212C8 280 -4 400 -18 480C-28 545 -34 590 -36 640" from={S.pocket} dur={0.32} w={14} color={C.hot} />
        <HandStroke d="M450 205C498 270 508 360 520 440C528 500 526 550 510 610" from={S.pocket + 0.12} dur={0.32} w={14} color={C.hot} />
      </>
    ),
    front: <Burst x={325} y={300} at={S.pocket - 0.02} r={48} n={8} a0={-170} a1={10} len={36} w={9} colors={[C.white, C.hot]} />,
  },
  {
    // Le tissu respire autour de la canne, qui reste droite ; la canne frappe le sol, puis avancée.
    img: '37283126-net.png', snap: true, w: 635, h: 1441, height: 1268, top: 572, x: 540, word: 'Boubous', chip: 450, disc: C.hot, push: {at: S.push2, dur: 0.3, from: 0.92, to: 1.04}, drift: 0.985,
    warp: (t, y) => {
      const kick = t > S.cane - 0.1 ? Math.exp(-3.2 * Math.max(0, t - S.cane)) : 0;
      return {sx: 1 + bump(y, 560, 1330) * (0.02 + 0.03 * swing(t) + 0.07 * kick) + bump(y, 230, 620) * (0.015 * swing(t, 0.8) + 0.03 * kick), cx: 402};
    },
    step: {at: S.cane, x: 405, y: 1438},
    front: (
      <>
        <Burst x={408} y={1432} at={S.cane} r={40} n={4} a0={-28} a1={14} len={62} w={14} colors={[C.white, C.ink]} />
        <Burst x={402} y={1432} at={S.cane} r={40} n={4} a0={166} a1={208} len={62} w={14} colors={[C.white, C.ink]} />
      </>
    ),
    back: (
      <>
        <HandStroke d="M20 295C-20 325 -42 345 -38 378C-32 430 5 490 30 550" from={S.cane + 0.02} dur={0.2} w={14} />
        <HandStroke d="M575 290C606 320 626 345 624 374C620 425 580 470 562 535" from={S.cane + 0.06} dur={0.2} w={14} />
      </>
    ),
  },
  {
    // Collé au bas de l'écran ; la flèche désigne la broderie, qui s'approche ensuite.
    img: '34974189-net.png', snap: true, w: 789, h: 1480, height: 1490, top: 560, x: 535, word: 'Broderies', chip: 490, disc: C.white, push: {at: S.push3, dur: 0.3, to: 1.13},
    warp: (t, y) => ({sx: 1 + 0.022 * bump(y, 420, 900) * (1 + swing(t)), dx: 12 * Math.max(0, (y - 800) / 680) ** 1.5 * swing(t, -0.8), cx: 440}),
    front: (
      <>
        <Arrow />
        <Burst x={455} y={830} at={S.stitch} r={190} n={4} len={75} w={18} a0={-25} a1={31} colors={[C.ink]} />
        <Burst x={455} y={830} at={S.stitch} r={190} n={4} len={75} w={18} a0={154} a1={225} colors={[C.ink]} />
      </>
    ),
  },
];

export const Scene04: React.FC = () => (
  <AbsoluteFill>
    <Bg seed={6} />
    <Defile id="lui" looks={LOOKS} at={S.looks} end={TL.scenes[4]} dir={-1} />
    <Title text="Pour lui" top={175} size={170} at={S.name} step={S.nameStep} from={-170} w={21} z={0.58} waves={[S.looks[1] - 0.05, S.looks[2] - 0.05, S.wave]} />
    <FlipChip id="mots4" top={410} words={LOOKS.map((l, i) => ({text: l.word, width: l.chip, at: i ? S.looks[i] : S.chip}))} />
    {[S.chip, S.looks[1], S.looks[2]].map((a, i) => <ChipBurst key={a} y={467} width={LOOKS[i].chip} at={a + 0.02} />)}
  </AbsoluteFill>
);
