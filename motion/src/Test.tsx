import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

const WORDS = ['DIGITAL', 'PASSION'];

export const Test = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const zoom = interpolate(frame, [0, 90], [1, 1.08]);

  return (
    <AbsoluteFill style={{backgroundColor: '#111', justifyContent: 'center', alignItems: 'center'}}>
      <div style={{transform: `scale(${zoom})`, fontFamily: 'sans-serif', fontWeight: 900, fontSize: 190}}>
        {WORDS.map((word, i) => {
          const enter = spring({frame: frame - i * 6, fps, config: {damping: 14}});
          return (
            // Masque : le mot monte depuis une zone coupée.
            <div key={word} style={{overflow: 'hidden', textAlign: 'center', color: i ? '#ffb000' : '#fff'}}>
              <div style={{transform: `translateY(${(1 - enter) * 100}%)`}}>{word}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
