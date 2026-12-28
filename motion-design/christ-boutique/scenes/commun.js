// Boite a outils partagee : charte, courbes, calques, torsion par bandes, flou directionnel, cadre, fleches.
const C = (() => {
  const W = 1080, H = 1920;
  const col = { fond: '#0B0B0B', fiche: '#07080C', or: '#F2B705', fantome: '#2B2305', vert: '#1E8E4A', gris: '#BDBDBD', blanc: '#F5F1E6' };
  const noms = ['femme-robe-rose', 'femme-robe-bordeaux', 'homme-polo-jean', 'homme-ensemble-vert', 'homme-capuche-short', 'homme-veste-marron'];
  const img = {};

  // --- Courbes ---
  const bezier = (x1, y1, x2, y2) => x => {
    if (x <= 0) return 0; if (x >= 1) return 1;
    const b = (a, c, t) => 3 * a * t * (1 - t) ** 2 + 3 * c * t * t * (1 - t) + t ** 3;
    let lo = 0, hi = 1;
    for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (b(x1, x2, m) < x) lo = m; else hi = m; }
    return b(y1, y2, (lo + hi) / 2);
  };
  const eOut = bezier(.16, 1, .3, 1), eIn = bezier(.7, 0, .84, 0), eInOut = bezier(.65, 0, .35, 1);
  const eOutDoux = bezier(.33, 1, .68, 1), eInDoux = bezier(.32, 0, .67, 0); // demandees par le critique (mouvements lisibles)
  // Valeur animee entre deux images, avec courbe.
  const anim = (f, f0, f1, courbe, a = 0, b = 1) => a + (b - a) * courbe((f - f0) / (f1 - f0));
  // Interpolation lissee et monotone (Hermite) entre des cles [[image, valeur], ...], sans palier ni depassement.
  const cles = (f, k) => {
    const n = k.length; if (f <= k[0][0]) return k[0][1]; if (f >= k[n - 1][0]) return k[n - 1][1];
    const p = i => (k[i + 1][1] - k[i][1]) / (k[i + 1][0] - k[i][0]);
    const m = i => i === 0 ? p(0) : i === n - 1 ? p(n - 2) : p(i - 1) * p(i) <= 0 ? 0 : 2 * p(i - 1) * p(i) / (p(i - 1) + p(i));
    let i = 0; while (f > k[i + 1][0]) i++;
    const h = k[i + 1][0] - k[i][0], t = (f - k[i][0]) / h, u = 1 - t;
    return (1 + 2 * t) * u * u * k[i][1] + t * u * u * h * m(i) + t * t * (3 - 2 * t) * k[i + 1][1] - t * t * u * h * m(i + 1);
  };
  const borne = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  // Bruit lisse, deterministe, dans [-1, 1].
  const hasard = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return (s - Math.floor(s)) * 2 - 1; };
  const bruit = x => { const i = Math.floor(x), t = x - i, k = t * t * (3 - 2 * t); return hasard(i) * (1 - k) + hasard(i + 1) * k; };

  // --- Calques hors ecran (reutilises d'une image a l'autre), en coordonnees logiques 1080 x 1920 ---
  const reserve = {};
  const raz = x => {
    x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.filter = 'none';
    x.clearRect(0, 0, x.canvas.width, x.canvas.height); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high';
    const s = x.canvas.width / W; x.setTransform(s, 0, 0, s, 0, 0); return x;
  };
  const calque = (nom, S = 1) => {
    if (!reserve[nom]) { const c = document.createElement('canvas'); c.width = W * S; c.height = H * S; reserve[nom] = c.getContext('2d'); }
    return raz(reserve[nom]);
  };
  const poser = (dst, src) => dst.drawImage(src.canvas, 0, 0, W, H);
  // Recolore tout ce qui est opaque dans un calque.
  const teinter = (x, couleur) => { x.save(); x.globalCompositeOperation = 'source-in'; x.fillStyle = couleur; x.fillRect(0, 0, W, H); x.restore(); };

  // --- Torsion en deux passes par bandes ---
  // colonne(x) -> { dy, sy, a } : decalage, etirement vertical autour de cy et opacite de la colonne.
  // ligne(x, y) -> x' : deplacement horizontal libre (facultatif). zone = [x0, y0, x1, y1] a deformer.
  function tordre(src, nom, S, zone, cy, colonne, ligne) {
    const [x0, y0, x1, y1] = zone.map(v => Math.round(v * S)), a = calque(nom + 'A', S);
    a.setTransform(1, 0, 0, 1, 0, 0);
    let haut = Infinity, bas = -Infinity;
    for (let X = x0; X < x1; X++) {
      const c = colonne((X + .5) / S), y = (cy + c.dy) * S + (y0 - cy * S) * c.sy, h = (y1 - y0) * c.sy;
      haut = Math.min(haut, y); bas = Math.max(bas, y + h);
      a.globalAlpha = c.a ?? 1;
      if (a.globalAlpha > 0) a.drawImage(src.canvas, X, y0, 1, y1 - y0, X, y, 1, h);
    }
    a.globalAlpha = 1;
    if (!ligne) return raz2(a, S);
    const b = calque(nom + 'B', S); b.setTransform(1, 0, 0, 1, 0, 0);
    const N = 64, pas = (x1 - x0) / N, e = 1;
    haut = Math.max(0, Math.floor(haut)); bas = Math.min(H * S, Math.ceil(bas));
    for (let Y = haut; Y < bas; Y += e) {
      let p = ligne(x0 / S, Y / S) * S;
      for (let i = 0; i < N; i++) {
        const q = ligne((x0 + (i + 1) * pas) / S, Y / S) * S, l = q - p;
        // Recouvrement d'un pixel pour ne laisser aucun joint entre les segments.
        if (l > .05) { const r = i < N - 1 ? 1 : 0; b.drawImage(a.canvas, x0 + i * pas, Y, pas + r * pas / l, e, p, Y, l + r, e); }
        p = q;
      }
    }
    return raz2(b, S);
  }
  const raz2 = (x, S) => { x.setTransform(S, 0, 0, S, 0, 0); return x; };

  // --- Flou de mouvement : moyenne de n copies ; place(x, k) positionne la copie k dans [0, 1] ---
  function accumuler(src, nom, n, place) {
    const x = calque(nom); x.globalCompositeOperation = 'lighter'; x.globalAlpha = 1 / n;
    for (let i = 0; i < n; i++) { x.save(); place(x, n > 1 ? i / (n - 1) : 1); poser(x, src); x.restore(); }
    x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; return x;
  }
  // Flou directionnel de longueur (dx, dy) : 32 copies regulierement espacees, obtenues par 5 dedoublements
  // successifs a 50 % (pas de derive de couleur, contrairement a 32 copies a 1/32 en 8 bits).
  function flouDir(src, nom, dx, dy) {
    if (Math.hypot(dx, dy) < .5) return src;
    let s = src;
    for (let i = 0; i < 5; i++) {
      const k = 16 / 31 / 2 ** i;
      s = accumuler(s, nom + i % 2, 2, (x, j) => x.translate(dx * k * (j - .5), dy * k * (j - .5)));
    }
    return s;
  }

  // --- Lueur or : deux halos (serre + large), calcules en quart de resolution ---
  function lueur(dst, src, force = 1, serre = 11, large = 30, couleur = col.or) {
    if (force <= .003) return;
    const m = calque('lueurM', .25); poser(m, src); teinter(m, couleur);
    for (const [r, a] of [[large, .42], [serre, .55]]) {
      const b = calque('lueurB', .25); b.filter = `blur(${r / 4}px)`; poser(b, m); b.filter = 'none';
      dst.save(); dst.globalAlpha *= a * force; poser(dst, b); dst.restore();
    }
  }

  // --- Cadre arrondi dont le contour ondule ---
  // onde = { a: vague en px, ph: phase, coins: [[dx,dy] HG, HD, BD, BG] }
  function contour(r, rayon, onde = {}) {
    const { a = 0, ph = 0, coins = [[0, 0], [0, 0], [0, 0], [0, 0]] } = onde, w = r.x1 - r.x0, h = r.y1 - r.y0, pts = [];
    const pt = (x, y) => {
      const u = (x - r.x0) / w, v = (y - r.y0) / h, m = i => coins[0][i] * (1 - u) * (1 - v) + coins[1][i] * u * (1 - v) + coins[2][i] * u * v + coins[3][i] * (1 - u) * v;
      pts.push([x + m(0) + a * Math.sin(v * 5.2 + ph + u * 1.7), y + m(1) + a * Math.sin(u * 4.6 - ph * .8 + v * 2.1)]);
    };
    const seg = (xa, ya, xb, yb) => { const n = Math.ceil(Math.hypot(xb - xa, yb - ya) / 8); for (let i = 0; i < n; i++) pt(xa + (xb - xa) * i / n, ya + (yb - ya) * i / n); };
    const arc = (cx, cy, t) => { for (let i = 0; i < 14; i++) { const k = t + i / 14 * Math.PI / 2; pt(cx + rayon * Math.cos(k), cy + rayon * Math.sin(k)); } };
    const xm = (r.x0 + r.x1) / 2, R = rayon, { x0, y0, x1, y1 } = r;
    // Depart au milieu du bas, sens anti-horaire a l'ecran : bas gauche, haut, droite.
    seg(xm, y1, x0 + R, y1); arc(x0 + R, y1 - R, Math.PI / 2); seg(x0, y1 - R, x0, y0 + R); arc(x0 + R, y0 + R, Math.PI);
    seg(x0 + R, y0, x1 - R, y0); arc(x1 - R, y0 + R, -Math.PI / 2); seg(x1, y0 + R, x1, y1 - R); arc(x1 - R, y1 - R, 0); seg(x1 - R, y1, xm, y1);
    return pts;
  }
  const chemin = (x, pts, ferme = true) => { x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); if (ferme) x.closePath(); };
  // trace dans [0, 1] : part du milieu bas et remonte des deux cotes a la fois.
  function dessinerCadre(ctx, pts, { trace = 1, alpha = 1, ep = 5, reflet = .6 } = {}) {
    if (trace <= 0 || alpha <= 0) return;
    const x = calque('cadre'), n = pts.length;
    const g = x.createConicGradient(reflet, 540, 890);
    for (const [p, a] of [[0, 1], [.2, .62], [.42, 1], [.55, 1], [.75, .55], [1, 1]]) g.addColorStop(p, `rgba(242,183,5,${a})`);
    x.strokeStyle = g; x.lineWidth = ep; x.lineJoin = 'round'; x.lineCap = 'round';
    if (trace >= 1) { chemin(x, pts); x.stroke(); }
    else {
      const k = Math.max(2, Math.round(n / 2 * trace));
      chemin(x, [...pts.slice(n - k), ...pts.slice(0, k)], false); x.stroke(); // un seul trait : aucun raccord
    }
    ctx.save(); ctx.globalAlpha = alpha; lueur(ctx, x, 1, 9, 26); poser(ctx, x); ctx.restore();
  }

  // --- Bouton fleche rond or ; dir = -1 ou 1 ---
  function flecheNue(c, dir) {
    c.fillStyle = col.or; c.beginPath(); c.arc(0, 0, 50, 0, 7); c.fill();
    c.strokeStyle = col.fond; c.lineWidth = 7; c.lineCap = c.lineJoin = 'round';
    c.beginPath(); c.moveTo(-dir * 21, 0); c.lineTo(dir * 21, 0); c.moveTo(dir * 5, -16); c.lineTo(dir * 21, 0); c.lineTo(dir * 5, 16); c.stroke();
  }
  function fleche(ctx, x, y, dir, { ech = 1, alpha = 1 } = {}) {
    if (ech <= .001) return;
    const c = calque('fleche'); c.translate(x, y); c.scale(ech, ech); flecheNue(c, dir);
    ctx.save(); ctx.globalAlpha = alpha; lueur(ctx, c, .55, 8, 22); poser(ctx, c); ctx.restore();
  }

  // --- Interieur du cadre : tout est rogne par le contour (meme deforme) ---
  function rogner(ctx, pts, dessin) { ctx.save(); chemin(ctx, pts); ctx.clip(); dessin(); ctx.restore(); }
  function haloCadre(ctx, pts, alpha) {
    if (alpha <= 0) return;
    const R = .7 * (CADRE.x1 - CADRE.x0), g = ctx.createRadialGradient(540, 890, 0, 540, 890, R);
    // Chute douce de l'or vers le noir.
    for (let i = 0; i <= 12; i++) { const t = i / 12, k = (1 + Math.cos(Math.PI * t)) / 2; g.addColorStop(t, `rgb(${[[242, 11], [183, 11], [5, 11]].map(([a, b]) => Math.round(b + (a - b) * k))})`); }
    rogner(ctx, pts, () => { ctx.globalAlpha = alpha; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); });
  }
  // Article du carrousel. (dx, dy) : decalage ; ech : echelle ; (fx, fy) : longueur du flou de mouvement ;
  // contre : contre-jour or qui detache les vetements fonces ; pts : contour qui rogne ; boite : taille maximale a 100 % (a 118 % l'article tient encore dans le cadre).
  function article(ctx, nom, pts, { dx = 0, dy = 0, ech = 1, fx = 0, fy = 0, alpha = 1, x = 540, y = 890, boite = [786, 924], contre = nom === noms[0] ? 0 : 1 } = {}) {
    const im = img[nom], k = Math.min(boite[0] / im.width, boite[1] / im.height) * ech, w = im.width * k, h = im.height * k;
    const a = calque('article'); a.drawImage(im, x + dx - w / 2, y + dy - h / 2, w, h);
    const s = flouDir(a, 'articleF', fx, fy);
    rogner(ctx, pts, () => { ctx.globalAlpha = alpha; lueur(ctx, s, contre, 7, 34); poser(ctx, s); });
  }

  // --- Arrivee du carrousel, commune aux scenes 1 et 2 : trace du cadre f76-f86, stabilise f81-f90,
  // halo f82-f90, robe rose par le bas f84-f93, fleches f84-f92 ---
  const CADRE = { x0: 60, y0: 330, x1: 1020, y1: 1450 };
  function arriveeCarrousel(ctx, f) {
    if (f < 76) return;
    const A = 1 - anim(f, 81, 90, eInOut), ph = anim(f, 76, 90, eInOut, 0, 3.4);
    const pts = contour(CADRE, 48, { a: 26 * A, ph, coins: [[104, -52], [-26, -104], [-84, 34], [30, 84]].map(p => p.map(v => v * A)) });
    haloCadre(ctx, pts, anim(f, 82, 90, eOut));
    if (f >= 84) { const r = 1 - anim(f, 84, 93, eOutDoux); article(ctx, noms[0], pts, { dy: 500 * r, fy: 70 * r }); }
    dessinerCadre(ctx, pts, { trace: anim(f, 76, 86, eInOut) });
    const e = anim(f, 84, 92, eOut);
    fleche(ctx, 110, 1545, -1, { ech: e }); fleche(ctx, 970, 1545, 1, { ech: e });
  }

  // --- Monogramme cb : cercle a trait fin or + script. d = diametre ---
  function monogramme(ctx, x, y, d, alpha = 1, force = 1) {
    if (alpha <= 0) return;
    const c = calque('mono'); c.translate(x, y); c.strokeStyle = c.fillStyle = col.or;
    c.lineWidth = Math.max(3, d * .018); c.beginPath(); c.arc(0, 0, d / 2 - 2, 0, 7); c.stroke();
    c.font = `${d * .7}px Lobster`; c.textAlign = 'left'; c.textBaseline = 'alphabetic';
    const m = c.measureText('cb');
    c.fillText('cb', (m.actualBoundingBoxLeft - m.actualBoundingBoxRight) / 2, (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2);
    ctx.save(); ctx.globalAlpha = alpha; lueur(ctx, c, .8 * force, 9, 24); poser(ctx, c); ctx.restore();
  }

  // Nettoie le detourage : l'interieur, un peu translucide par endroits, est rendu opaque (copies empilees),
  // puis le lisere clair du bord est retire par erosion d'environ 2 px (intersection de copies decalees).
  // fins : zones [x, y, l, h] de details plus fins que l'erosion (tiges du cintre), reprises telles quelles.
  const fins = { 'homme-ensemble-vert': [[386, 84, 20, 40], [608, 84, 20, 40], [400, 108, 216, 12]] };
  function affiner(i, zones = []) {
    const toile = () => { const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; return c.getContext('2d'); };
    const plein = toile(), x = toile(), r = Math.max(1, i.width / 270);
    for (let k = 0; k < 4; k++) plein.drawImage(i, 0, 0);
    x.drawImage(plein.canvas, 0, 0); x.globalCompositeOperation = 'destination-in';
    for (let k = 0; k < 8; k++) x.drawImage(plein.canvas, r * Math.cos(k * Math.PI / 4), r * Math.sin(k * Math.PI / 4));
    x.globalCompositeOperation = 'source-over'; for (const [a, b, l, h] of zones) x.drawImage(i, a, b, l, h, a, b, l, h);
    return x.canvas;
  }

  async function charger() {
    const polices = ['100px Lobster', '500 60px InterCB', '700 60px InterCB'];
    for (const p of polices) if (!(await document.fonts.load(p, 'Aé&')).length) throw new Error('Police absente : ' + p);
    await Promise.all(noms.map(async n => { const i = new Image(); i.src = `../articles/${n}.png`; await i.decode(); img[n] = affiner(i, fins[n]); }));
  }
  return { W, H, col, noms, img, bezier, eOut, eIn, eInOut, eOutDoux, eInDoux, anim, cles, borne, bruit, calque, raz, poser, teinter, tordre, accumuler, flouDir, lueur, contour, chemin, dessinerCadre, fleche, flecheNue, CADRE, rogner, haloCadre, article, arriveeCarrousel, monogramme, charger };
})();
