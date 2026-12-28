import React from 'react';
import {AbsoluteFill, Audio} from 'remotion';
import TL from './timeline.json';
import {C, f, useT} from './lib';
import {Behind, Ribbons} from './Ribbon';
import {Scene01} from './scenes/Scene01';
import {Scene02} from './scenes/Scene02';
import {Scene03} from './scenes/Scene03';
import {Scene04} from './scenes/Scene04';
import {Scene05} from './scenes/Scene05';
import {Scene06} from './scenes/Scene06';

/** Scènes terminées, dans l'ordre ; la dernière reste à l'écran tant que la suivante n'est pas codée. */
const SCENES: React.FC[] = [Scene01, Scene02, Scene03, Scene04, Scene05, Scene06];

export const Esther: React.FC<{audio: boolean}> = ({audio}) => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
      {SCENES.map((S, i) => {
        const a = TL.scenes[i], b = i + 1 < SCENES.length ? TL.scenes[i + 1] + TL.ribbon.after : Infinity;
        if (t < a - 0.01 || t >= b) return null;
        return <Behind key={i} at={i ? a : undefined}><S /></Behind>;
      })}
      {SCENES.slice(1).map((_, i) => <Ribbons key={i} at={TL.scenes[i + 1]} />)}
      {audio && <Audio src={f('mix.wav')} />}
    </AbsoluteFill>
  );
};
