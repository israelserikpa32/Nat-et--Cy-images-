import React from 'react';
import {AbsoluteFill, Audio} from 'remotion';
import TL from './timeline.json';
import {C, f, LogoLabel, useT} from './lib';
import {Scene01} from './scenes/Scene01';
import {Scene02} from './scenes/Scene02';
import {Scene03} from './scenes/Scene03';
import {Scene04} from './scenes/Scene04';
import {Scene05} from './scenes/Scene05';
import {Scene06} from './scenes/Scene06';
import {Scene07} from './scenes/Scene07';

/** Scènes terminées, dans l'ordre. Chacune vit dans sa fenêtre `windows` et se dessine au-dessus de la précédente. */
const SCENES: React.FC[] = [Scene01, Scene02, Scene03, Scene04, Scene05, Scene06, Scene07];

export const Agibat: React.FC<{audio: boolean}> = ({audio}) => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: C.navy, overflow: 'hidden'}}>
      {SCENES.map((S, i) => {
        const [a, b] = TL.windows[i];
        return t < a - 0.01 || t >= b ? null : <AbsoluteFill key={i} style={{overflow: 'hidden'}}><S /></AbsoluteFill>;
      })}
      {t < TL.logo.end - 0.001 && <LogoLabel />}
      {audio && <Audio src={f('mix.wav')} />}
    </AbsoluteFill>
  );
};
