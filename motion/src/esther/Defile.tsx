import React from 'react';
import {continueRender, delayRender} from 'remotion';
import {Burst, C, MONT, Move, SHADOW, Svg, eIO, eIn, eOut, f, mix, pop, prog, pulse, spr, useT, wiggle} from './lib';

/** Déformation d'une rangée de l'image : décalage et étirement horizontaux, en pixels de la photo. */
export type Warp = (t: number, y: number) => {dx?: number; sx?: number; cx?: number};
export type Look = {
  img: string; w: number; h: number;
  /** Taille finale à l'écran, haut de la tête et centre horizontal. */
  height: number; top: number; x?: number;
  word: string; chip: number; disc: string; warp?: Warp;
  /** Appui du pied : instant et point de contact (pixels de la photo). */
  step?: {at: number; x: number; y: number};
  /** Poussée vers la caméra en milieu de pose, ancrée en haut des cheveux, puis balancement. */
  push?: {at: number; dur: number; from?: number; to: number; tilt?: number; deg?: number};
  /** Taille au début de la lente avancée continue (1 à la sortie). */
  drift?: number;
  /** Arrivée plus sèche, pour une tenue qui reste peu de temps : posée 0,1 s après le changement. */
  snap?: boolean;
  /** Dessins dans le repère de la photo, derrière et devant la personne. */
  back?: React.ReactNode; front?: React.ReactNode;
};

/* ---------- photo déformable ---------- */
const cache = new Map<string, HTMLImageElement>();
const PAD = 70;
/** Photo dessinée rangée par rangée : le tissu ondule sans découpe ni raccord visible. */
export const Cloth: React.FC<{src: string; w: number; h: number; warp?: Warp; filter?: string}> = ({src, w, h, warp, filter}) => {
  const t = useT(), ref = React.useRef<HTMLCanvasElement>(null), url = f(src);
  const [img, setImg] = React.useState(cache.get(url));
  const [handle] = React.useState(() => (cache.get(url) ? null : delayRender(src)));
  React.useEffect(() => {
    if (img) return;
    const im = new Image();
    im.src = url;
    im.decode().then(() => { cache.set(url, im); setImg(im); });
  }, [img, url]);
  React.useLayoutEffect(() => {
    const g = ref.current?.getContext('2d');
    if (!g || !img) return;
    g.clearRect(0, 0, w + 2 * PAD, h);
    const H = 2;
    for (let y = 0; y < h; y += H) {
      const {dx = 0, sx = 1, cx = w / 2} = warp?.(t, y) ?? {};
      g.drawImage(img, 0, y, w, H, PAD + cx - cx * sx + dx, y, w * sx, H);
    }
    if (handle !== null) continueRender(handle);
  });
  return <canvas ref={ref} width={w + 2 * PAD} height={h} style={{position: 'absolute', left: `${(-PAD / w) * 100}%`, top: 0, width: `${((w + 2 * PAD) / w) * 100}%`, height: '100%', filter}} />;
};

/* ---------- pastille qui bascule ---------- */
export const FlipChip: React.FC<{id: string; words: {text: string; width: number; at: number}[]; top: number; size?: number}> = ({id, words, top, size = 62}) => {
  const t = useT(), H = size + 52;
  if (t < words[0].at - 0.1) return null;
  let i = 0;
  while (i + 1 < words.length && t >= words[i + 1].at) i++;
  const cur = words[i], prev = words[i - 1], next = words[i + 1];
  const out = next ? prog(t, next.at - 0.1, next.at, eIn) : 0, inn = i ? spr(t, cur.at, 19, 0.42) : 1;
  const w = prev ? mix(prev.width, cur.width, spr(t, cur.at - 0.03, 20, 0.6)) : mix(H, cur.width, spr(t, cur.at - 0.09, 27, 0.62));
  const rx = out > 0 ? 90 * out : -90 * (1 - inn);
  return (
    <Move id={id} blur={0.3} style={{left: 540 - w / 2, top, width: w, height: H}}
      f={(u) => ({s: pop(u, words[0].at) * (1 + 0.05 * Math.max(0, 1 - Math.abs(u - cur.at - 0.08) / 0.1) * (i ? 1 : 0)), r: -2 + (i % 2 ? 3.5 : 0) * Math.min(1, inn) + 1.2 * wiggle(u, 2, 0)})}>
      <div style={{width: '100%', height: '100%', transform: `perspective(700px) rotateX(${rx}deg)`}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: H, background: C.white, overflow: 'hidden', boxShadow: '0 14px 0 rgba(6,50,61,.2), 0 30px 34px rgba(6,50,61,.18)'}}>
          <div style={{position: 'absolute', left: (w - 900) / 2, width: 900, top: 26, textAlign: 'center', font: `900 ${size}px/1 ${MONT}`, color: C.ink, whiteSpace: 'pre'}}>{cur.text}</div>
        </div>
      </div>
    </Move>
  );
};

/* ---------- défilé ---------- */
/**
 * Des tenues se succèdent à la même place. `at` : instants d'arrivée (le premier look est déjà là).
 * dir = 1 : sortie par la gauche, arrivée par la droite ; dir = -1 : l'inverse.
 */
export const Defile: React.FC<{id: string; looks: Look[]; at: number[]; end: number; dir?: 1 | -1; disc?: {x: number; y: number; r: number}}> = ({id, looks, at, end, dir = 1, disc = {x: 540, y: 1150, r: 450}}) => {
  const t = useT();
  const path = (i: number) => (u: number) => {
    const p = i ? (looks[i].snap ? spr(u, at[i] - 0.13, 21, 0.78) : spr(u, at[i] - 0.13, 15, 0.6)) : 1, T = at[i + 1] ?? Infinity;
    const wind = prog(u, T - 0.24, T - 0.1, eIO), q = prog(u, T - 0.12, T + 0.1, eIn);
    return {x: dir * (1050 * (1 - p) + 34 * wind * (1 - q) - 1180 * q), r: dir * (9 * (1 - p) + 1.5 * wind * (1 - q) - 9 * q), o: 1};
  };
  let k = 0;
  while (k + 1 < at.length && t >= at[k + 1] - 0.06) k++;
  const grow = k ? spr(t, at[k] - 0.06, 17, 0.42) : 1, beat = pulse(t, 1, 0, 7), pk = looks[k].push;
  const kick = pk ? 0.06 * prog(t, pk.at, pk.at + 0.12) * (1 - prog(t, pk.at + 0.12, pk.at + 0.45, eIO)) : 0;
  return (
    <>
      <svg width={0} height={0} style={{position: 'absolute'}}>
        {[C.hot, C.white, C.ink].map((c, i) => (
          <filter key={c} id={`${id}-sil${i}`} colorInterpolationFilters="sRGB"><feFlood floodColor={c} /><feComposite in2="SourceAlpha" operator="in" /></filter>
        ))}
      </svg>
      <Svg>
        {k > 0 && grow < 1 && <circle cx={disc.x} cy={disc.y} r={disc.r} fill={looks[k - 1].disc} />}
        <circle cx={disc.x} cy={disc.y} r={Math.max(0, disc.r * grow * (1 + 0.028 * beat * (kick ? 0 : 1) + kick))} fill={looks[k].disc} />
        {/* onde sur le temps : un anneau quitte le bord du rond */}
        <circle cx={disc.x} cy={disc.y} r={disc.r + 95 * (1 - beat)} fill="none" stroke={looks[k].disc} strokeWidth={9 * beat} opacity={0.65} />
        {at.slice(1).map((T) => <Burst key={T} x={disc.x} y={disc.y} at={T - 0.02} r={disc.r + 14} n={16} len={64} w={15} a0={6} a1={366} />)}
        {/* traits de vitesse */}
        {at.slice(1).map((T) => t > T - 0.14 && t < T + 0.2 && [720, 905, 1080, 1290, 1470, 1640].map((y, j) => {
          const a = prog(t, T - 0.14 + j * 0.012, T + 0.08 + j * 0.012, eIO), b = prog(t, T - 0.05 + j * 0.012, T + 0.19, eOut), X = (v: number) => (dir > 0 ? 1180 - 1280 * v : -100 + 1280 * v);
          return <path key={T + j} d={`M${X(a)} ${y}L${X(b)} ${y}`} stroke={j % 2 ? C.white : C.hot} strokeWidth={j % 3 ? 9 : 16} strokeLinecap="round" opacity={a - b > 0.01 ? 0.9 : 0} />;
        }))}
      </Svg>
      {looks.map((l, i) => {
        const T1 = at[i + 1] ?? end + 0.4;
        if (t < at[i] - 0.14 || (i && t < at[i] - 0.13) || t > T1 + 0.14) return null;
        const W = (l.height * l.w) / l.h, left = (l.x ?? 540) - W / 2, go = path(i);
        const zoom = mix(l.drift ?? 0.945, 1, prog(t, at[i] - 0.1, Math.min(T1, end) + 0.05, (v) => v)), press = pulse(t, 1, 0, 8);
        const st = l.step, hop = st ? Math.sin(Math.PI * prog(t, st.at - 0.2, st.at, (v) => v * v * (3 - 2 * v))) : 0, land = st && t > st.at ? Math.exp(-9 * (t - st.at)) * Math.cos((t - st.at) * 17) : 0;
        const sq = 0.012 * press + 0.03 * land, sway = 1.0 * Math.sin((t / 1.9512) * Math.PI * 2 + i * 2);
        const ps = l.push, near = ps ? mix(ps.from ?? 1, ps.to, prog(t, ps.at, ps.at + ps.dur)) : 1, lean = ps && ps.tilt !== undefined ? (ps.deg ?? 0) * Math.sin(Math.PI * prog(t, ps.tilt, ps.tilt + 0.3, (v) => v)) : 0;
        const fig = (lag: number, sil?: number) => (
          <Move key={sil ?? 'f'} id={`${id}-${i}-${sil ?? 'f'}`} blur={1.1} style={{left, top: l.top, width: W, height: l.height}} origin="50% 60%" f={(u) => go(u - lag)}>
            <div style={{position: 'absolute', inset: 0, transformOrigin: '50% 10px', transform: `scale(${near})`}}>
            <div style={{position: 'absolute', inset: 0, transformOrigin: '50% 12%', transform: `scale(${zoom})`}}>
              <div style={{position: 'absolute', inset: 0, transformOrigin: '50% 97%', transform: `translateY(${-26 * hop}px) rotate(${sway + lean}deg) scale(${1 + 0.6 * sq}, ${1 - sq})`}}>
                {sil === undefined && l.back && <svg viewBox={`0 0 ${l.w} ${l.h}`} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible'}}>{l.back}</svg>}
                <Cloth src={l.img} w={l.w} h={l.h} warp={l.warp} filter={sil === undefined ? SHADOW : `url(#${id}-sil${sil})`} />
                {sil === undefined && l.front && <svg viewBox={`0 0 ${l.w} ${l.h}`} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible'}}>{l.front}</svg>}
              </div>
            </div>
            </div>
          </Move>
        );
        const moving = (i && t < at[i] + 0.22) || (i + 1 < at.length && t > T1 - 0.12);
        return <React.Fragment key={l.img}>{moving && fig(0.055, 1)}{moving && fig(0.028, 0)}{fig(0)}</React.Fragment>;
      })}
    </>
  );
};

