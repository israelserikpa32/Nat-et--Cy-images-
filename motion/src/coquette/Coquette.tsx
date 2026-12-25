import React from 'react';
import {AbsoluteFill, Audio, Img, interpolateColors, staticFile} from 'remotion';
import {loadFont} from '@remotion/fonts';
import TL from './timeline.json';
import WORDS from './words.json';
import LOGO from './logo.json';
import {PaintedMark} from './Brush';
import {C, K, Move, SANS, SERIF, Words, eIO, eIn, eOut, mix, prog, spr, useT} from './lib';

const f = (n: string) => staticFile(`coquette/${n}`);
loadFont({family: SANS, url: f('geist-latin-wght-normal.woff2'), weight: '100 900'});
loadFont({family: SERIF, url: f('young-serif-latin-400-normal.woff2')});

const k = TL.k;
const T = {looks: K(k.looks), shoes: K(k.shoes), bags: K(k.bags), tag: K(k.tag), end: K(k.end)};
const vo = Object.fromEntries(TL.vo as [string, number][]);
const said = (id: keyof typeof WORDS): [string, number][] => {
  const out: [string, number][] = [];
  for (const [w, a] of WORDS[id] as [string, number][]) {
    if (w === '!') out[out.length - 1][0] += '\u00a0!';
    else out.push([w, a + vo[id]]);
  }
  return out;
};

/* ---------- briques ---------- */
const Bg: React.FC<{color: string; glow: string; seed?: number}> = ({color, glow, seed = 0}) => {
  const t = useT();
  const x = 50 + 22 * Math.sin(t * 0.7 + seed), y = 42 + 16 * Math.cos(t * 0.55 + seed);
  return (
    <AbsoluteFill style={{background: `radial-gradient(900px 900px at ${x}% ${y}%, ${glow}, transparent 75%), radial-gradient(700px 800px at ${100 - x}% ${115 - y}%, ${glow}, transparent 70%), ${color}`}} />
  );
};

/** Logo redessiné d'après l'enseigne. Repère d'origine : 1410 × 1740, centre (665, 920). */
const Mark: React.FC<{c?: string; b?: string; bo?: number; cr?: number}> = ({c = C.cyan, b = C.royal, bo = 1, cr = 0}) => (
  <svg width={1410} height={1740} viewBox="0 0 1410 1740" style={{overflow: 'visible', display: 'block'}}>
    <path d={LOGO.b} fill={b} opacity={bo} />
    <path d={LOGO.c} fill={c} transform={`rotate(${cr} 665 870)`} />
  </svg>
);
const MarkAt: React.FC<{x: number; y: number; s: number; r?: number} & React.ComponentProps<typeof Mark>> = ({x, y, s, r = 0, ...m}) => (
  <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: '665px 920px', transform: `translate(${x - 665}px, ${y - 920}px) scale(${s}) rotate(${r}deg)`}}>
    <Mark {...m} />
  </div>
);

const Iris: React.FC<{from: number; dur?: number; x: number; y: number; r0?: number; children: React.ReactNode}> = ({from, dur = 0.55, x, y, r0 = 0, children}) => {
  const t = useT();
  if (t < from) return null;
  const p = prog(t, from, from + dur, eIO);
  return <AbsoluteFill style={{clipPath: p < 1 ? `circle(${mix(r0, 2300, p)}px at ${x}px ${y}px)` : undefined}}>{children}</AbsoluteFill>;
};

/* ---------- 0. façade réelle → logo ---------- */
const LOGO_VID = {x: 191.8, y: 602.9, s: 0.28846};
const H = TL.hook;
const zoomIn = (t: number) => prog(t, H.zoom, TL.drop + 0.02, eIO);
const OFFER: {word: string; bg: string; img: string; css: React.CSSProperties}[] = [
  {word: 'Vêtements,', bg: C.cyan, img: '818992', css: {height: 640, top: 8, transform: 'translateX(-50%)'}},
  {word: 'chaussures,', bg: C.haze, img: 'mule', css: {width: 235, top: '50%', transform: 'translate(-50%, -50%)'}},
  {word: 'sacs', bg: C.royal, img: '10919291', css: {height: 235, top: '50%', transform: 'translate(-50%, -50%)'}},
];
/** Une ligne de l'offre : mot monté dans un masque, carte à ressort discret. Immobile une fois posée. */
const OfferRow: React.FC<{i: number}> = ({i}) => {
  const t = useT();
  const {word, bg, img, css} = OFFER[i], a = H.rows[i], y = 850 + i * 300;
  if (t < a) return null;
  return (
    <>
      <div style={{position: 'absolute', left: 74 - 10, top: y + 60, width: 640, height: 150, overflow: 'hidden'}}>
        <Move id={`ow${i}`} blur={0.7} f={(u) => ({y: 150 * (1 - prog(u, a, a + H.in))})} style={{left: 10, width: 620, height: 150}}>
          <div style={{fontFamily: SANS, fontWeight: 750, fontSize: 104, lineHeight: '150px', letterSpacing: '-0.035em', color: C.white, whiteSpace: 'nowrap'}}>{word}</div>
        </Move>
      </div>
      <Move id={`oc${i}`} style={{left: 720, top: y, width: 270, height: 270}}
        f={(u) => {
          const p = spr(u, a, 26, 0.74);
          return {y: 200 * (1 - p), s: mix(0.72, 1, p), r: 7 * (1 - p), o: prog(u, a - 0.02, a + 0.08, (v) => v)};
        }}>
        <div style={{width: 270, height: 270, borderRadius: 52, boxShadow: '0 22px 44px rgba(4,14,34,.38), 0 4px 10px rgba(4,14,34,.2)'}}>
          <div style={{position: 'relative', width: 270, height: 270, borderRadius: 52, overflow: 'hidden', background: bg}}>
            <Img src={f(`${img}.png`)} style={{position: 'absolute', left: '50%', maxWidth: 'none', ...css}} />
          </div>
        </div>
      </Move>
    </>
  );
};
const Hook: React.FC = () => {
  const t = useT();
  const i = Math.min(53, Math.floor(t * 30));
  // Flou de vitesse du zoom : plusieurs instants de la même image, moyennés sur une demi-image d'obturation.
  const speed = Math.abs(zoomIn(t + 1 / 60) - zoomIn(t - 1 / 60));
  const N = speed > 0.004 ? 12 : 1;
  const veil = 1 - prog(t, H.out, H.out + H.veil, eIO);
  return (
    <AbsoluteFill style={{background: C.haze}}>
      {Array.from({length: N}, (_, n) => {
        const z = zoomIn(t + (N > 1 ? (n / (N - 1) - 0.5) / 60 : 0)), s = mix(1, 2.15, z);
        return (
          <Img key={n} src={f(`hook/${String(i).padStart(2, '0')}.jpg`)} style={{position: 'absolute', width: 1080, height: 1925, transformOrigin: '0 0', opacity: 1 / (n + 1),
            transform: `translate(0px, ${mix(LOGO_VID.y, 800, z) - LOGO_VID.y * s}px) scale(${s})`}} />
        );
      })}
      <div style={{position: 'absolute', left: 0, right: 0, top: 740, height: 1180, opacity: veil,
        background: `linear-gradient(transparent, ${C.navy}d0 14%, ${C.navy}d0 78%, transparent)`}} />
      {t < H.out + H.exit && (
        <Move id="offer" f={(u) => { const q = prog(u, H.out, H.out + H.exit, eIn); return {y: -60 * q, o: 1 - q}; }} style={{width: 1080, height: 1920}}>
          {OFFER.map((o, n) => <OfferRow key={o.word} i={n} />)}
        </Move>
      )}
    </AbsoluteFill>
  );
};

/** Un pinceau peint le logo, puis son croissant s'ouvre sur la scène suivante. */
const LogoPaint: React.FC = () => {
  const t = useT();
  if (t < TL.drop || t > T.looks + 0.5) return null;
  const out = prog(t, T.looks - 0.42, T.looks + 0.3, eIO), set = prog(t, K(k.paint[3]) - 0.25, K(k.paint[3]) + 0.45, eIO);
  const s = mix(0.58, 0.47, set) * mix(1, 11, out ** 2), y = mix(860, 720, set);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: '665px 920px', transform: `translate(${540 - 665}px, ${y - 920}px) scale(${s}) rotate(${out * 40}deg)`}}>
      <PaintedMark beats={k.paint} bo={1 - prog(t, T.looks - 0.4, T.looks - 0.1)} />
    </div>
  );
};
const NameScene: React.FC = () => (
  <Iris from={TL.drop - 0.1} x={412} y={800} r0={0}>
    <Bg color={C.haze} glow="#bfe0f3" />
    <Words id="n" y={1180} size={186} font={SERIF} weight={400} ls="-0.03em" lh={1.0} color={C.ink} words={said('L1').map(([w, a]) => [w.replace(/\u00a0!/, ''), a - 0.1])} out={T.looks - 0.38} width={1000} />
  </Iris>
);

/* ---------- 1. tenues ---------- */
const LOOKS = [
  {img: '2005355', word: 'Unique', bg: C.navy, glow: '#1c4f96', fg: C.white, big: C.cyan, fs: 270, base: 352, ls: '-0.06em', dx: 0},
  {img: '16169342', word: 'Royale', bg: C.haze, glow: '#bfe0f3', fg: C.ink, big: '#7dbfe4', fs: 270, base: 352, ls: '-0.06em', dx: 30},
  {img: '818992', word: 'Libre', bg: C.cyan, glow: '#9bdcf3', fg: C.ink, big: C.white, fs: 326, base: 394, ls: '-0.045em', dx: 0},
  {img: '14452579', word: 'Élégante', bg: C.royal, glow: '#63aef0', fg: C.white, big: '#a9d6f8', fs: 225, base: 364, ls: '-0.06em', dx: 0},
];
const LOOK_H = 1080;
const camX = (t: number) => k.look.slice(1).reduce((s, b) => s + prog(t, K(b) - 0.26, K(b) + 0.3, eIO), 0);
const Looks: React.FC = () => {
  const t = useT();
  const cam = camX(t);
  return (
    <Iris from={T.looks - 0.32} x={540} y={735} dur={0.6}>
      {LOOKS.map((l, i) => {
        if (Math.abs(i - cam) > 1.05) return null;
        return (
          <div key={l.img} style={{position: 'absolute', inset: 0, transform: `translateX(${(i - cam) * 1080}px)`, overflow: 'hidden'}}>
            <Bg color={l.bg} glow={l.glow} seed={i} />
            {/* Vitesse réelle à l'écran (960 px par passage), pour un flou égal à celui des modèles. */}
            <div style={{position: 'absolute', inset: 0, transform: `translateX(${(cam - i) * 1080}px)`}}>
            <Move id={`w${i}`} f={(u) => ({x: (i - camX(u)) * 960})} style={{width: 1080, top: l.base - 0.86 * l.fs, height: l.fs}}>
              <div style={{textAlign: 'center', lineHeight: `${l.fs}px`, marginLeft: l.ls, fontFamily: SANS, fontWeight: 850, letterSpacing: l.ls, fontSize: l.fs, color: l.big, whiteSpace: 'nowrap'}}>{l.word}</div>
            </Move>
            </div>
            <div style={{position: 'absolute', left: 300, top: 1478, width: 480, height: 46, borderRadius: '50%', background: 'rgba(4,14,34,.42)', filter: 'blur(20px)'}} />
          </div>
        );
      })}
      {LOOKS.map((l, i) => (
        Math.abs(i - cam) > 1.05 ? null : (
          <Move key={l.img} id={`m${i}`} blur={0.8} origin="50% 100%"
            f={(u) => ({x: (i - camX(u)) * 1350 + l.dx, y: i === 0 ? 900 * (1 - prog(u, T.looks - 0.12, T.looks + 0.55)) : 0, s: 1 + 0.015 * (u - K(k.look[i])), r: (i - camX(u)) * 5})}
            style={{width: 1080, top: 1505 - LOOK_H, height: LOOK_H}}>
            <Img src={f(`${l.img}.png`)} style={{height: '100%', display: 'block', margin: '0 auto', filter: 'drop-shadow(0 24px 34px rgba(4,14,34,.28))'}} />
          </Move>
        )
      ))}
      {/* Phrase fixe : sa couleur change exactement au bord du panneau qui passe. */}
      {LOOKS.map((l, i) => {
        const x = (i - cam) * 1080;
        return Math.abs(x) >= 1080 ? null : (
          <AbsoluteFill key={l.word} style={{clipPath: `inset(0 ${Math.max(0, -x)}px 0 ${Math.max(0, x)}px)`}}>
            <Words id={`l2${i}`} y={1545} size={76} color={l.fg} words={said('L2')} out={T.shoes - 0.4} />
          </AbsoluteFill>
        );
      })}
    </Iris>
  );
};

/* ---------- 2. chaussures ---------- */
const SHOES = [{img: 'mule', w: 760}, {img: '38417952', w: 640}, {img: 'botte', w: 700}];
/** Composition finale : décalage du centre de chaque chaussure par rapport à (540, 900). */
const TRIO = [{x: -160, y: -306}, {x: 190, y: 27}, {x: -70, y: 346}];
const TRIO_S = 0.504;
const Shoes: React.FC = () => {
  const t = useT();
  const turn = k.shoe.reduce((s, b) => s + prog(t, K(b) - 0.25, K(b) + 0.5, eIO), 0) + 0.02 * t;
  const trio = K(k.trio);
  const gather = prog(t, trio - 0.25, trio + 0.4, eIO);
  // La scène descend quand la caméra monte vers le portant des sacs.
  const lift = (u: number) => 1920 * prog(u, T.bags - 0.3, T.bags + 0.25, eIO);
  return (
    <Iris from={T.shoes - 0.2} x={540} y={1640} dur={0.55}>
      <Bg color={C.haze} glow="#cfe6f6" seed={2} />
      <Move id="shoes" f={(u) => ({y: lift(u)})} style={{width: 1080, height: 1920}}>
        <MarkAt x={mix(540, 513, gather)} y={900} s={mix(0.74, 0.72, gather)} r={turn * 120} bo={0} c="#8fcfe9" />
        {SHOES.map((s, i) => {
          const a = K(k.shoe[i]), b = i < 2 ? K(k.shoe[i + 1]) : trio;
          const slot = TRIO[i];
          return (
            <Move key={s.img} id={`s${i}`} style={{left: 540 - s.w / 2, top: 900 - 380, width: s.w, height: 760}}
              f={(u) => {
                const inn = spr(u, a - 0.18, 12, 0.6), out = i < 2 ? prog(u, b - 0.28, b, eIn) : 0, g = prog(u, trio - 0.2 + i * 0.05, trio + 0.45 + i * 0.05);
                const back = i < 2 && u > trio - 0.3;
                const idle = Math.sin(u * 1.8 + i) * 10;
                if (back) return {x: mix(i ? 1300 : -1300, slot.x, g), y: slot.y + idle, s: TRIO_S, r: mix(i ? 40 : -40, -6, g)};
                return {x: (i === 2 ? slot.x * g : 0) - 1250 * out, y: mix(-1500, 0, inn) + idle + slot.y * (i === 2 ? g : 0), s: i === 2 ? mix(1 + 0.03 * Math.max(0, u - a), TRIO_S, g) : 1 + 0.03 * Math.max(0, u - a), r: mix(-50, -8, inn) - 45 * out};
              }}>
              <div style={{width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <Img src={f(`${s.img}.png`)} style={{maxWidth: '100%', maxHeight: '100%', filter: 'drop-shadow(0 40px 36px rgba(11,31,66,.32))'}} />
              </div>
            </Move>
          );
        })}
        <Words id="l3" y={1545} size={76} color={C.ink} words={said('L3')} out={T.bags - 0.28} />
      </Move>
    </Iris>
  );
};

/* ---------- 3. sacs sur un portant ---------- */
const BAGS = [{img: '36356649', w: 560, hook: 0.45}, {img: '10919291', w: 640, hook: 0.53}, {img: '23223838', w: 660, hook: 0.5}];
const GAP = 1200;
const railPos = (t: number) => 1200 * (1 - prog(t, T.bags - 0.1, T.bags + 0.6, eOut))
  - GAP * (prog(t, K(k.bag[1]) - 0.35, K(k.bag[1]) + 0.35, eIO) + prog(t, K(k.bag[2]) - 0.35, K(k.bag[2]) + 0.35, eIO));
const railOut = (t: number) => -1500 * prog(t, T.tag - 0.4, T.tag, eIn);
const railX = (t: number) => railPos(t) + railOut(t);
/**
 * Balancement : réponse d'un pendule amorti à l'accélération du portant, sans angle coupé.
 * La force est réglée pour un maximum de 10° ; le départ final, plus brusque, pèse moins.
 */
const push = (t: number) => railPos(t) + 0.55 * railOut(t);
const swing = (t: number) => {
  let a = 0, v = 0; const h = 1 / 120, n = Math.round((t - (T.bags - 0.4)) / h);
  for (let i = 0; i < n; i++) {
    const u = T.bags - 0.4 + i * h;
    const acc = (push(u + h) - 2 * push(u) + push(u - h)) / (h * h);
    v += (-46 * a - 5 * v - acc * 0.00031) * h; a += v * h;
  }
  return a * 57.3;
};
const Bags: React.FC = () => {
  const t = useT();
  if (t < T.bags - 0.32) return null;
  const y = -1920 * (1 - prog(t, T.bags - 0.3, T.bags + 0.25, eIO));
  const ang = swing(t);
  return (
    <AbsoluteFill style={{transform: `translateY(${y}px)`}}>
      <Bg color={C.royal} glow="#58a6ee" seed={4} />
      {BAGS.map((b, i) => (
        <Move key={b.img} id={`b${i}`} f={(u) => ({x: 540 - b.w / 2 + i * GAP + railX(u)})} blur={0.7} style={{top: 430, width: b.w, height: 1000}}>
          <div style={{transformOrigin: `${b.hook * 100}% 0`, transform: `rotate(${ang}deg)`, width: '100%'}}>
            <svg width={60} height={150} viewBox="0 0 60 150" style={{position: 'absolute', left: b.w * b.hook - 30, top: -26, overflow: 'visible'}}>
              <path d="M12 26 A18 18 0 1 1 30 46 L30 150 a16 16 0 0 0 32 0" fill="none" stroke="#eaf6ff" strokeWidth={9} strokeLinecap="round" />
            </svg>
            <Img src={f(`${b.img}.png`)} style={{position: 'absolute', top: 112, width: b.w, filter: 'drop-shadow(0 50px 40px rgba(5,24,66,.42))'}} />
          </div>
        </Move>
      ))}
      <Words id="l4" y={1545} size={76} color={C.white} words={said('L4')} out={T.tag - 0.35} />
    </AbsoluteFill>
  );
};

/* ---------- 4. slogan ---------- */
const S = TL.slogan;
/** Descente de la barre du portant vers le soulignement (0 → 1). */
const railDown = (t: number) => prog(t, T.tag - 0.15, T.tag + 0.5, eIO);
const Tag: React.FC = () => {
  const t = useT();
  if (t < S.models || t > S.out + 0.4) return null;
  const words = ['Une', 'femme,', 'un', 'style.'].map((w, i): [string, number] => [w, S.words[i]]);
  const d = railDown(t);
  const text = {size: 172, font: SERIF, weight: 400, ls: '-0.03em', color: C.white, width: 1040, lead: 0, dur: S.in, out: S.out, exit: S.exit};
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: prog(t, S.bg[0], S.bg[1], (v) => v)}}>
        <Bg color={C.navy} glow="#17488f" seed={6} />
      </AbsoluteFill>
      {/* La barre découvre le slogan en descendant : aucune lettre n'est visible sous elle. */}
      <AbsoluteFill style={{clipPath: d < 1 ? `inset(0 0 ${1920 - mix(418, 738, d) + 10}px 0)` : undefined}}>
        <Words id="t1" y={300} words={words.slice(0, 2)} {...text} />
        <Words id="t2" y={500} words={words.slice(2)} accent="style" accentColor={C.cyan} {...text} />
      </AbsoluteFill>
      {/* zIndex hors de tout groupe : à la sortie, les modèles descendent devant le fond clair, sans être coupés par le cercle. */}
      {['16169342', '818992', '2005355', '14452579'].map((n, i) => (
        <Move key={n} id={`t${i}`} origin="50% 100%" style={{left: [-70, 190, 470, 690][i], top: 960, width: 460, height: 1000, zIndex: [1, 3, 4, 2][i]}}
          f={(u) => ({y: 1100 * (1 - spr(u, S.models + i * 0.1, 9, 0.75)) + 1200 * prog(u, S.out + i * 0.02, S.out + 0.25 + i * 0.02, eIn), s: 1 + 0.015 * (u - T.tag)})}>
          <Img src={f(`${n}.png`)} style={{height: '100%', display: 'block', margin: '0 auto', filter: 'drop-shadow(0 10px 30px rgba(0,0,0,.45))'}} />
        </Move>
      ))}
    </AbsoluteFill>
  );
};

/* ---------- 5. fin ---------- */
/** Articles : au dernier instant, les cinq images du centre sont entières et aucune autre ne dépasse. */
const PARADE = ['botte', '23223838', 'mule', '10919291', '38417952', '36356649', 'botte'];
const SLOT = 216;
const End: React.FC = () => {
  const t = useT();
  if (t < S.out) return null;
  const ph = K(k.phone);
  const tap = (a: number) => (t < a ? prog(t, a - 0.08, a, eIn) : Math.exp(-6 * (t - a)));
  const press = tap(K(k.tap)) + tap(K(k.tap + 3));
  const ring = (a: number) => prog(t, a, a + 0.8);
  return (
    <Iris from={S.out} x={540} y={744} dur={0.5}>
      <Bg color={C.haze} glow="#bfe0f3" seed={1} />
      <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: '665px 920px', transform: `translate(${540 - 665}px, ${260 - 920}px) scale(0.148)`}}>
        <PaintedMark brush={false} beats={[k.end + 0.1, k.end + 1.5, k.end + 0.9, k.end + 2.2]} />
      </div>
      <Words id="e1" y={395} size={112} font={SERIF} weight={400} ls="-0.03em" color={C.ink} words={[['Coquette', T.end + 0.2], ['Boutique', T.end + 0.32]]} out={99} width={1060} />
      <Words id="e2" y={1045} size={68} lh={75 / 68} weight={650} color={C.ink} words={said('L6').slice(0, 1)} out={99} width={972} />
      <Words id="e3" y={1120} size={68} lh={75 / 68} weight={650} color={C.ink} words={said('L6').slice(1)} out={99} width={972} />
      <Move id="parade" f={(u) => ({x: 70 * (TL.duration - 1 / TL.fps - u), y: 420 * (1 - spr(u, ph + 0.35, 9, 0.7))})} style={{top: 1490, width: 1080, height: 220}} blur={0.6}>
        {PARADE.map((n, i) => (
          <div key={i} style={{position: 'absolute', left: (i - 2) * SLOT, width: SLOT, height: 220, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <Img src={f(`${n}.png`)} style={{maxHeight: 178, maxWidth: 178, transform: `rotate(${4 * Math.sin(t * 2.2 + i)}deg)`, filter: 'drop-shadow(0 14px 14px rgba(11,31,66,.25))'}} />
          </div>
        ))}
      </Move>
      {t > ph - 0.1 && (
        <div style={{position: 'absolute', left: 90, top: 1235, width: 900, height: 178, transform: `scale(${spr(t, ph - 0.08, 13, 0.55) * (1 - 0.06 * press)})`}}>
          {[k.tap, k.tap + 3].map((a) => t > K(a) && (
            <div key={a} style={{position: 'absolute', inset: -46 * ring(K(a)), borderRadius: 160, border: `6px solid ${C.cyan}`, opacity: 1 - ring(K(a))}} />
          ))}
          <div style={{position: 'absolute', inset: 0, borderRadius: 100, background: `linear-gradient(100deg, ${C.royal}, #1559a8)`, boxShadow: '0 26px 50px rgba(21,89,168,.38)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 30}}>
            <svg width={82} height={82} viewBox="0 0 24 24" style={{transform: `rotate(${press * 22 * Math.sin(t * 48)}deg)`}}>
              <path fill="#fff" d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.400 3 4c0-.6.4-1 1-1h3.500c.6 0 1 .4 1 1 0 1.200.2 2.500.6 3.600.1.3 0 .7-.2 1z" />
            </svg>
            <div style={{fontFamily: SANS, fontWeight: 750, fontSize: 92, letterSpacing: '-0.03em', color: '#fff', display: 'flex', gap: 22, fontVariantNumeric: 'tabular-nums'}}>
              {'07 09 60 90 36'.split(' ').map((d, i) => {
                const p = prog(t, ph + 0.08 + i * 0.09, ph + 0.6 + i * 0.09);
                return <span key={d} style={{display: 'inline-block', overflow: 'hidden', height: 120, lineHeight: '120px'}}><span style={{display: 'inline-block', transform: `translateY(${(1 - p) * 110}%)`}}>{d}</span></span>;
              })}
            </div>
          </div>
        </div>
      )}
    </Iris>
  );
};

/** Un seul objet : portant des sacs → soulignement du slogan → carte de la façade. */
const Rail: React.FC = () => {
  const t = useT();
  if (t < T.bags - 0.32) return null;
  const y0 = -1920 * (1 - prog(t, T.bags - 0.3, T.bags + 0.25, eIO));
  const a = railDown(t), b = prog(t, S.out, T.end + 0.5, eIO);
  const m = (r: number, u: number, c: number) => mix(mix(r, u, a), c, b);
  const w = m(1240, 640, 940), h = m(12, 12, 460), x = m(-80, 220, 70), y = m(418, 738, 545) + y0;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: mix(6, 52, b), overflow: 'hidden',
      background: interpolateColors(a, [0.3, 0.9], ['#eaf6ff', C.cyan]), boxShadow: `0 ${mix(6, 34, b)}px ${mix(12, 70, b)}px rgba(8,23,48,${mix(0.25, 0.3, b)})`}}>
      <Img src={f('facade.jpg')} style={{position: 'absolute', width: 940, left: 0, top: -40, opacity: prog(t, T.end - 0.05, T.end + 0.3),
        transform: `scale(${mix(1.25, 1, prog(t, T.end - 0.1, T.end + 1.6))})`, transformOrigin: '30% 25%'}} />
    </div>
  );
};

export const Coquette: React.FC<{audio: boolean}> = ({audio}) => (
  <AbsoluteFill style={{background: C.haze}}>
    <Hook />
    <NameScene />
    <Looks />
    <LogoPaint />
    <Shoes />
    <Bags />
    <Tag />
    <End />
    <Rail />
    {audio && <Audio src={f('mix.wav')} />}
  </AbsoluteFill>
);
