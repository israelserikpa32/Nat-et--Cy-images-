import React from 'react';
import {AbsoluteFill} from 'remotion';
import TL from '../timeline.json';
import {Burst, C, ChipBurst, HandStroke, Title, Bg, useT} from '../lib';
import {Defile, FlipChip, Look} from '../Defile';

const S = TL.s3, B = TL.beat;
const bump = (y: number, a: number, m: number, b: number) => (y <= a || y >= b ? 0 : y < m ? Math.sin((Math.PI / 2) * ((y - a) / (m - a))) ** 1.6 : Math.cos((Math.PI / 2) * ((y - m) / (b - m))) ** 1.6);

// La traîne balance sur deux temps, de plus en plus vers le bas.
const train = (t: number, y: number) => 24 * Math.max(0, (y - 640) / 734) ** 1.6 * Math.sin((t / (2 * B)) * Math.PI * 2 - y / 330);
/** Contour droit de la robe, relevé sur la photo et décalé de 25 px ; il suit la traîne. */
const CONTOUR = [[468,290],[468,320],[466,354],[459,387],[451,417],[446,442],[448,465],[455,490],[468,521],[477,557],[478,592],[474,624],[470,655],[463,686],[457,715],[454,741],[454,767],[459,795],[466,824],[472,855],[477,885],[483,915],[488,946],[493,975],[498,1005],[505,1033],[513,1062],[523,1091],[533,1121],[543,1152],[551,1187]];
const RobeLine: React.FC = () => {
  const t = useT();
  return <HandStroke d={CONTOUR.map(([x, y], i) => `${i ? 'L' : 'M'}${(x + train(t, y)).toFixed(1)} ${y}`).join('')} from={S.robe} dur={0.4} w={14} color={C.hot} />;
};

const LOOKS: Look[] = [
  {
    img: '20423009-net.png', w: 580, h: 1374, height: 1360, top: 550, x: 545, word: 'Robes longues', chip: 616, disc: C.white,
    warp: (t, y) => ({dx: train(t, y)}),
    back: (
      <>
        <RobeLine />
        <HandStroke d="M150 560C110 700 190 760 130 900C95 990 40 1050 -30 1120" from={S.robe + 0.14} dur={0.36} w={12} color={C.hot} />
      </>
    ),
    front: <Burst x={375} y={300} at={S.robe - 0.02} r={62} n={7} a0={-75} a1={60} len={34} w={9} colors={[C.hot, C.ink]} />,
  },
  {
    img: '28649427-net.png', snap: true, w: 631, h: 1337, height: 1350, top: 542, x: 560, word: 'Robes chic', chip: 500, disc: C.hot,
    // La jupe s'ouvre et se referme ; elle s'envole un peu plus à l'appui du talon.
    warp: (t, y) => {
      const k = bump(y, 420, 800, 985), kick = t > S.heel - 0.1 ? Math.exp(-3.2 * Math.max(0, t - S.heel)) : 0;
      return {sx: 1 + k * (0.035 + 0.045 * Math.sin((t / (2 * B)) * Math.PI * 2) + 0.075 * kick), dx: 9 * k * Math.sin((t / (2 * B)) * Math.PI * 2 - y / 150), cx: 320};
    },
    step: {at: S.heel, x: 265, y: 1296},
    front: (
      <>
        <Burst x={272} y={1290} at={S.heel} r={70} n={5} a0={-20} a1={40} len={52} w={13} colors={[C.white, C.ink]} />
        <Burst x={262} y={1290} at={S.heel} r={70} n={5} a0={140} a1={200} len={52} w={13} colors={[C.white, C.ink]} />
      </>
    ),
    back: (
      <>
        <HandStroke d="M-20 830C-55 800 -62 760 -44 715" from={S.heel + 0.02} dur={0.2} w={13} />
        <HandStroke d="M648 800C684 765 690 715 664 668" from={S.heel + 0.06} dur={0.2} w={13} />
      </>
    ),
  },
  {
    img: '15957898-net.png', snap: true, w: 642, h: 1455, height: 1580, top: 545, x: 540, word: 'En pagne', chip: 470, disc: C.ink, push: {at: S.push, dur: 0.3, to: 1.1, tilt: S.tilt, deg: 2},
    // Les manches larges respirent.
    warp: (t, y) => ({sx: 1 + 0.03 * bump(y, 470, 780, 1150) * (1 + Math.sin((t / (2 * B)) * Math.PI * 2))}),
    back: (
      <>
        <HandStroke d="M95 395C20 460 -30 560 -40 690C-46 760 -20 800 10 770" from={S.pagne} dur={0.28} w={14} color={C.hot} />
        <HandStroke d="M545 395C625 470 672 570 684 690C690 770 660 850 610 880" from={S.pagne + 0.08} dur={0.28} w={14} color={C.hot} />
      </>
    ),
  },
];

export const Scene03: React.FC = () => {
  return (
    <AbsoluteFill>
      <Bg seed={4} />
      <Defile id="elle" looks={LOOKS} at={S.looks} end={TL.scenes[3]} dir={1} />
      <Title text="Pour elle" top={175} size={170} at={S.name} step={S.nameStep} from={-170} w={21} z={0.58} waves={[S.looks[1] - 0.05, S.looks[2] - 0.05, S.wave]} />
      <FlipChip id="mots" top={410} words={LOOKS.map((l, i) => ({text: l.word, width: l.chip, at: i ? S.looks[i] : S.chip}))} />
      {[S.chip, S.looks[1], S.looks[2]].map((a, i) => <ChipBurst key={a} y={467} width={LOOKS[i].chip} at={a + 0.02} />)}
    </AbsoluteFill>
  );
};
