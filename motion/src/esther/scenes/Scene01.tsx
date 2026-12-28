import React from 'react';
import {AbsoluteFill, Img} from 'remotion';
import TL from '../timeline.json';
import {Bg, Burst, Chip, ChipBurst, HandStroke, Icon, SHADOW, Svg, Title, eSwift, f, mix, prog, pulse, useT} from '../lib';

const S = TL.s1;
const LOOP = 'M128 191C400 102 890 126 1014 243C1090 342 800 380 520 365C240 375 40 332 66 262C82 186 236 153 420 149';

/** Femme ravie : elle avance vers nous (94 à 100 % en 0,35 s), appuie sur chaque temps, se balance d'un degré sur 4 temps. */
const Woman: React.FC = () => {
  const t = useT(), press = pulse(t, 1, 0, 8) * prog(t, 0.3, 0.5);
  const s = 1.007 * mix(0.94, 1, prog(t, 0, 0.35));
  const sway = 1.1 * Math.sin((t / (4 * TL.beat)) * Math.PI * 2);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${s})`, transformOrigin: '540px 960px'}}>
      <Img src={f('16385784-net.png')} style={{position: 'absolute', height: 1340, left: 540 - 298, top: 540, maxWidth: 'none', filter: SHADOW,
        transformOrigin: '192px 1310px', transform: `rotate(${sway}deg) scale(${1 + 0.014 * press}, ${1 - 0.024 * press})`}} />
    </div>
  );
};

export const Scene01: React.FC = () => (
  <AbsoluteFill>
    <Bg />
    <Woman />
    <Svg>
      <HandStroke d={LOOP} from={S.loop} dur={S.loopDur} w={13} ease={eSwift} />
      <Burst x={540} y={262} at={S.loop + S.loopDur - 0.06} r={478} n={5} a0={-13} a1={13} len={34} />
      <Burst x={540} y={262} at={S.loop + S.loopDur - 0.06} r={478} n={5} a0={167} a1={193} len={34} />
    </Svg>
    <Title text="VÊTEMENTS" top={189} size={129} at={0} mode="wave" waves={[S.wave, S.wave2]} step={S.waveStep} dur={S.waveDur} />
    <Chip id="elle" text="pour elle et lui" at={S.chip} left={215} top={400} width={568} />
    <ChipBurst x={499} y={457} width={568} at={S.chip} />
    <Icon id="cintre" kind="hanger" x={170} y={720} at={S.icons[0]} s={1.3} r={-12} phase={1} />
    <Icon id="sac" kind="bag" x={920} y={760} at={S.icons[1]} s={1.2} r={10} phase={1.5} />
    <Icon id="etiquette" kind="tag" x={165} y={1250} at={S.icons[2]} r={8} phase={0} />
  </AbsoluteFill>
);
