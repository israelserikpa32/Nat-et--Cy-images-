import React from 'react';
import {AbsoluteFill} from 'remotion';
import TL from '../timeline.json';
import {Bg, C, Title} from '../lib';
import {Defile, FlipChip, Look} from '../Defile';

const S = TL.s4;
/** Version simple : même défilé, dans l'autre sens. Détails et détourages au tour de scene-04. */
const LOOKS: Look[] = [
  {img: '9512950.png', w: 495, h: 1431, height: 1360, top: 540, word: 'Costumes', chip: 480, disc: C.hot},
  {img: '37283126.png', w: 635, h: 1441, height: 1360, top: 540, word: 'Boubous', chip: 450, disc: C.ink},
  {img: '34974189.png', w: 789, h: 1480, height: 1480, top: 545, word: 'Broderies', chip: 490, disc: C.white},
];
export const Scene04: React.FC = () => (
  <AbsoluteFill>
    <Bg seed={6} />
    <Defile id="lui" looks={LOOKS} at={S.looks} end={TL.scenes[4]} dir={-1} />
    <Title text="Pour lui" top={175} size={170} at={S.name} step={S.nameStep} from={-170} w={21} z={0.58} />
    <FlipChip id="mots4" top={410} words={LOOKS.map((l, i) => ({text: l.word, width: l.chip, at: i ? S.looks[i] : S.chip}))} />
  </AbsoluteFill>
);
