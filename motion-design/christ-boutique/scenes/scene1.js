// Scene 1 : le nom (f0-f89), puis sortie vers le cadre vide.
const scene1 = (() => {
  const { col, eOut, eIn, eInOut, anim, borne, bruit } = C;
  const S = 2, CY = 925;               // sur-echantillonnage du nom, centre vertical du bloc
  let source, largeur, zone;

  // Le nom est ecrit une seule fois hors ecran ; ensuite on ne fait que le tordre.
  function preparer() {
    source = C.calque('s1source', S);
    source.fillStyle = col.or; source.textBaseline = 'alphabetic';
    source.font = '100px Lobster';
    const boite = m => m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
    const taille = 100 * 890 / boite(source.measureText('Boutique'));
    source.font = `${taille}px Lobster`;
    for (const [mot, y] of [['Christ', CY - taille * .13], ['Boutique', CY + taille * .74]]) {
      const m = source.measureText(mot);
      source.fillText(mot, 540 + (m.actualBoundingBoxLeft - m.actualBoundingBoxRight) / 2, y);
    }
    largeur = 445; zone = [60, CY - 400, 1020, CY + 400];
  }

  const echelle = f => C.cles(f, [[3, .08], [6, .32], [9, .7], [12, .85], [15, .95], [18, 1.04], [22, 1]]);
  const opacite = f => C.cles(f, [[70, 1], [74, .65], [78, .25], [82, 0]]);

  function nomTordu(f) {
    const T = C.cles(f, [[3, .6], [6, 1], [9, 1], [18, 0]]);  // torsion bombee de l'arrivee
    const V = anim(f, 60, 72, eInOut), L = anim(f, 60, 80, eInOut); // vague, puis fonte du centre
    const o = opacite(f), D = 1 - o;                       // dissolution
    if (T < .001 && V < .001) return source;
    const colonne = x => {
      const u = (x - 540) / largeur;
      const sy = 1 + T * (.62 * u * u + .3 * u - .12) + D * .6;
      const dy = T * (70 - 150 * u * u + 40 * u) + V * 25 * Math.cos(u * 3.1 + L * 1.6) + D * 40 * bruit(u * 4 + 20);
      return { dy, sy, a: borne(1 + D * .9 * (Math.abs(u) - .55)) }; // le centre s'efface un peu avant les bords
    };
    const ligne = (x, y) => {
      const u = (x - 540) / largeur, v = (y - CY) / 280;
      let q = x + T * (x - 540) * .04 * Math.cos(v * 1.5) + T * 46 * v * (1 - Math.abs(u) * .5);
      // Fonte limitee a une bande centrale de 220 px (x 430-650), raccord progressif ; aucun cisaillement ailleurs.
      const d = Math.abs(x - 540) / 150;
      if (L > 0 && d < 1) q += L * 78 * Math.cos(d * Math.PI / 2) ** 2 * Math.sin(v * 3.2 + L * 1.8);
      return q;
    };
    return C.tordre(source, 's1', S, zone, CY, colonne, ligne);
  }

  // Arcs pointilles fleches : [x depart, y depart, x sommet, y sommet, x fin, y fin, image de depart]
  const arcs = [
    [640, 646, 410, 545, 165, 750, 10],
    [430, 646, 680, 530, 912, 800, 12],
    [215, 1215, 440, 1320, 690, 1236, 11],
    [915, 1195, 700, 1316, 470, 1222, 12],
  ];
  function dessinerArcs(ctx, f, couleur, alpha) {
    ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = ctx.fillStyle = couleur; ctx.lineWidth = 3.5;
    for (const [xa, ya, xm, ym, xb, yb, f0] of arcs) {
      const p = anim(f, f0, f0 + 10, eOut); if (p <= 0) continue;
      const cx = 2 * xm - (xa + xb) / 2, cy = 2 * ym - (ya + yb) / 2, pts = [];
      for (let i = 0; i <= 80; i++) { const t = p * i / 80, s = 1 - t; pts.push([s * s * xa + 2 * s * t * cx + t * t * xb, s * s * ya + 2 * s * t * cy + t * t * yb]); }
      ctx.setLineDash([11, 11]); C.chemin(ctx, pts, false); ctx.stroke(); ctx.setLineDash([]);
      const [q, r] = [pts[76], pts[80]];
      ctx.save(); ctx.translate(...r); ctx.rotate(Math.atan2(r[1] - q[1], r[0] - q[0]));
      ctx.beginPath(); ctx.moveTo(16, 0); ctx.lineTo(-12, -11); ctx.lineTo(-6, 0); ctx.lineTo(-12, 11); ctx.fill(); ctx.restore();
    }
    ctx.restore();
  }

  function sousTitre(ctx, f, alpha) {
    const a = anim(f, 27, 39, eOut) * alpha; if (a <= 0) return;
    const y = 1398; ctx.save(); ctx.globalAlpha = a;
    ctx.font = '500 68px InterCB'; ctx.fillStyle = col.gris; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    ctx.fillText('Mode & Coiffure', 540, y);
    const d = ctx.measureText('Mode & Coiffure').width / 2 + 34, l = 120 * anim(f, 27, 39, eOut);
    ctx.fillStyle = col.or;               // les filets s'ouvrent depuis le texte vers les bords
    ctx.fillRect(540 - d - l, y - 25, l, 2); ctx.fillRect(540 + d, y - 25, l, 2);
    ctx.restore();
  }

  // Fond : negatif vignette (f12-f14), sinon noir + halo qui s'allume comme un neon (f16-f24) et s'eteint avec le nom.
  function fond(ctx, f, negatif, o) {
    ctx.fillStyle = col.fond; ctx.fillRect(0, 0, C.W, C.H);
    if (negatif) {
      const g = ctx.createRadialGradient(540, 960, 0, 540, 960, Math.hypot(540, 960));
      g.addColorStop(.45, col.or); g.addColorStop(1, '#8A6500');
      ctx.fillStyle = g; ctx.fillRect(0, 0, C.W, C.H); return;
    }
    const n = C.cles(f, [[16, 0], [18, .7], [20, .3], [24, 1]]) * o; if (n <= 0) return;
    const g = ctx.createRadialGradient(540, 920, 0, 540, 920, 700);
    g.addColorStop(0, col.fantome); g.addColorStop(1, col.fond);
    ctx.save(); ctx.globalAlpha = n; ctx.fillStyle = g; ctx.fillRect(0, 0, C.W, C.H); ctx.restore();
  }

  function dessiner(ctx, f) {
    const negatif = f >= 12 && f < 15, o = opacite(f);
    fond(ctx, f, negatif, o);
    if (f < 3) return;

    const reste = C.cles(f, [[66, 1], [70, .6], [72, .25], [74, 0]]), sortie = 1 - o; // le decor part avant le nom
    // Flottement de 8 px : montee puis retour.
    const fl = -8 * (f < 39 ? anim(f, 18, 39, eInOut) : 1 - anim(f, 39, 60, eInOut));

    if (o > 0) {
      ctx.save(); ctx.translate(0, fl * .5);
      if (f < 34) dessinerArcs(ctx, f, negatif ? col.fond : col.or, (1 - anim(f, 26, 34, eIn)) * (negatif ? 1 : .85));
      C.monogramme(ctx, 540, 405, 180, anim(f, 20, 32, eOut) * reste);
      sousTitre(ctx, f, reste);
      ctx.restore();

      const forme = nomTordu(f);
      // Flou de zoom a l'arrivee, flou vertical a la dissolution.
      const e1 = echelle(f), e0 = f < 22 ? echelle(Math.max(3, f - .45)) : 1, traine = 70 * sortie;
      const bouge = Math.abs(e1 - e0) > .002 || traine > 1;
      const nom = C.accumuler(forme, 's1nom', bouge ? 28 : 1, (x, k) => {
        const e = e0 + (e1 - e0) * k;
        x.translate(540, CY + fl + traine * (k - .5)); x.scale(e, e); x.translate(-540, -CY);
      });
      // Frange or / blanc chaud (remplace le rouge/cyan) : forte quand ca bouge, discrete a la tenue.
      if (bouge) C.teinter(nom, col.or);     // l'accumulation 8 bits derive un peu : on recale l'or exact
      const mouv = Math.max(1 - anim(f, 5, 20, eInOut), anim(f, 60, 76, eInOut)), d = (2 + 2 * mouv) * Math.min(1, e1);
      ctx.save(); ctx.globalAlpha = o;
      if (!negatif) C.lueur(ctx, nom, 1, 11 * Math.min(1, e1 + .1), 32 * Math.min(1, e1 + .1));
      const frange = C.calque('s1frange'); C.poser(frange, nom); C.teinter(frange, col.blanc);
      ctx.save(); ctx.globalAlpha *= 1 - sortie; ctx.translate(-d, 0); C.poser(ctx, frange); ctx.restore();
      if (negatif) C.teinter(nom, col.fond);
      C.poser(ctx, nom); ctx.restore();
    }
    C.arriveeCarrousel(ctx, f);
  }
  return { preparer, dessiner };
})();
