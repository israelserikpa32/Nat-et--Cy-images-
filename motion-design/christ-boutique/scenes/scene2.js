// Scene 2 : carrousel (f90-f317) puis bascule etirement + glitch (f318-f329).
const scene2 = (() => {
  const { col, eOut, eInOut, eOutDoux, eInDoux, anim, borne, bruit, CADRE } = C;
  const debuts = [90, 130, 170, 210, 250, 290], PAS = 980; // PAS : ecart entre deux articles pendant le glissement
  let fantome;

  // Mot fantome fixe, sur deux lignes derriere les vetements.
  function preparer() {
    fantome = C.calque('s2fantome');
    fantome.textAlign = 'left'; fantome.fillStyle = col.fantome; fantome.strokeStyle = 'rgba(242,183,5,.45)'; fantome.lineWidth = 2.5; fantome.lineJoin = 'round';
    for (const [mot, y, l] of [['Christ', 790, 800], ['Boutique', 1190, 900]]) {
      const larg = m => m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
      fantome.font = '100px Lobster'; fantome.font = `${100 * l / larg(fantome.measureText(mot))}px Lobster`;
      const m = fantome.measureText(mot), x = 540 + (m.actualBoundingBoxLeft - m.actualBoundingBoxRight) / 2;
      fantome.strokeText(mot, x, y); fantome.fillText(mot, x, y);
    }
  }

  // Grossissement : 114 % pour les deux robes (plus hautes), 118 % pour les autres.
  const echelle = (n, i) => { const m = i < 2 ? 1.14 : 1.18; return n < 17 ? anim(n, 9, 17, eOutDoux, 1, m) : anim(n, 17, 26, eInOut, m, 1); };
  const vitesse = p => Math.sin(Math.PI * p);

  // Interieur du cadre + cadre + pagination. Sans les fleches, qui partent a part pendant la bascule.
  function carrousel(ctx, f) {
    let i = 0; while (i < 5 && f >= debuts[i + 1]) i++;
    const n = f - debuts[i], glisse = i > 0 && n < 12, o = glisse ? Math.sin(Math.PI * eInOut(n / 12)) : 0, s = i % 2 ? 1 : -1;
    const pts = C.contour(CADRE, 48, { a: 6 * o, ph: n * .35, coins: [[-6, 6], [6, -6], [-6, -6], [6, 6]].map(p => p.map(v => v * o * s)) });
    C.haloCadre(ctx, pts, 1);
    const g = anim(f, 108, 120, eOut);
    if (g > 0) C.rogner(ctx, pts, () => { ctx.globalAlpha = g; C.poser(ctx, fantome); });
    if (i > 0 && n < 9) {
      // Les deux articles filent comme un seul ruban : le sortant accelere, l'entrant freine, jamais de chevauchement.
      const p = eInOut(n / 9), v = vitesse(p);
      C.article(ctx, C.noms[i - 1], pts, { dx: -PAS * p, fx: 220 * v });
      C.article(ctx, C.noms[i], pts, { dx: PAS * (1 - p), fx: 200 * v });
    } else {
      const monte = i === 0 ? 1 - anim(f, 84, 93, eOutDoux) : 0;
      C.article(ctx, C.noms[i], pts, { ech: echelle(n, i), dy: 500 * monte, fy: 70 * monte });
    }
    C.dessinerCadre(ctx, pts);

    const vue = anim(f, 96, 105, eOut), t = anim(f, debuts[i], debuts[i] + 6, eOut);
    ctx.save(); ctx.fillStyle = col.or;
    for (let k = 0; k < 6; k++) {
      const actif = k === i ? (i ? t : 1) : k === i - 1 ? 1 - t : 0;
      ctx.globalAlpha = vue * (.3 + .7 * actif);
      ctx.beginPath(); ctx.arc(540 + (k - 2.5) * 46, 1650, 9 + 3 * actif, 0, 7); ctx.fill();
    }
    ctx.restore();
    return { glisse, n };
  }

  function mot(ctx, f, texte, e0, s0, s1) {
    const a = anim(f, e0, e0 + 9, eOut) * C.cles(f, [[s0, 1], [s0 + 3, .6], [s0 + 4.5, .25], [s1, 0]]); if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = col.blanc; ctx.font = '700 90px InterCB'; ctx.textAlign = 'center';
    ctx.fillText(texte, 540, 1577 + 30 * (1 - anim(f, e0, e0 + 9, eOut))); ctx.restore();
  }

  // Fleches : grisees pendant le glissement, la droite s'enfonce comme un bouton.
  function fleches(ctx, f, { glisse, n }) {
    if (f < 93) { const e = anim(f, 84, 92, eOut); C.fleche(ctx, 110, 1545, -1, { ech: e }); C.fleche(ctx, 970, 1545, 1, { ech: e }); return; }
    const gris = glisse ? anim(n, 0, 2, eOut) * (1 - anim(n, 8, 12, eInOut)) : 0;
    const appui = glisse ? (n < 3 ? anim(n, 0, 3, eOut) : 1 - anim(n, 3, 8, eOut)) : 0;
    C.fleche(ctx, 110, 1545, -1, { alpha: 1 - .7 * gris });
    C.fleche(ctx, 970, 1545, 1, { alpha: 1 - .7 * gris, ech: 1 - .15 * appui });
  }

  // --- Bascule ---
  // Deforme un calque entier : etirement, courbure et houle, d'intensite p.
  const plier = (src, nom, p, f) => C.tordre(src, nom, 1, [0, 0, 1080, 1920], 890,
    x => { const u = (x - 540) / 540; return { sy: 1 + p * (.16 + .16 * u), dy: p * (150 * u * u - 70 * u - 50 + 26 * Math.sin(u * 5 + f)) }; },
    (x, y) => { const v = (y - 890) / 700; return 540 + (x - 540) * (1 + p * (.1 - .22 * v)) + p * (110 * Math.sin(v * 2.4 + .5) + 16 * Math.sin(v * 11 + f * .9)); });

  function etirement(ctx, f) {
    const p = anim(f, 318, 327, eInDoux), base = C.calque('s2base');
    base.fillStyle = col.fond; base.fillRect(0, 0, C.W, C.H);
    carrousel(base, f);
    const plie = plier(base, 's2pli', p, f);
    ctx.save(); C.poser(ctx, C.flouDir(plie, 's2flou', 70 * p, 0)); ctx.restore();
    // Lignes de balayage qui montent en puissance.
    if (p > .1) lignesOndulees(ctx, f, .5 * p);
    // Fleches etirees puis ejectees.
    for (const d of [-1, 1]) {
      const c = C.calque('s2fl'); c.translate(540 + d * (430 + 330 * p), 1545 - 190 * p); c.scale(1 + 1.1 * p, 1 - .3 * p);
      C.flecheNue(c, d);
      C.poser(ctx, C.flouDir(c, 's2flF', 150 * p, 0));
    }
  }
  function lignesOndulees(ctx, f, a) {
    ctx.save(); ctx.lineWidth = 2;
    for (let y = -40, k = 0; y < 1960; y += 22, k++) {
      ctx.globalAlpha = a * (.5 + .5 * bruit(k * .37 + f)); ctx.strokeStyle = k % 3 ? col.or : col.blanc; ctx.beginPath();
      for (let x = 0; x <= 1080; x += 30) ctx.lineTo(x, y + 26 * Math.sin(x * .006 + y * .004 + f * .8) + 7 * Math.sin(x * .02 + f));
      ctx.stroke();
    }
    ctx.restore();
  }

  function glitch(ctx, f) {
    const k = Math.floor(f + .001) - 327, al = i => (bruit(i * 3.7 + k * 51.3 + .5) + 1) / 2;
    // Silhouette teintee du vetement + cadre or, tordus au maximum.
    const pts = C.contour(CADRE, 48), sil = C.calque('s2sil');
    C.article(sil, C.noms[5], pts, { contre: 0 });
    // Teinte franche (or, blanc chaud, or), avec un reste de detail du vetement.
    const voile = C.calque('s2voile'); C.poser(voile, sil); C.teinter(voile, k === 1 ? col.blanc : col.or);
    voile.globalCompositeOperation = 'source-atop'; voile.globalAlpha = k === 1 ? .12 : .4; C.poser(voile, sil);
    C.raz(sil); C.poser(sil, voile);
    C.dessinerCadre(sil, pts, { ep: 9 });
    const forme = C.flouDir(plier(sil, 's2pli', [1.05, 1.2, .6][k], f), 's2flou', [60, 120, 40][k], 0);
    // Tranches decalees horizontalement.
    for (let y = 0, i = 0; y < 1920; i++) {
      const h = Math.min(1920 - y, 14 + Math.round(90 * al(i) ** 2)), dx = (al(i + 200) - .5) * [150, 340, 120][k] * (al(i + 400) > .45 ? 1 : .1);
      ctx.drawImage(forme.canvas, 0, y, 1080, h, dx, y, 1080, h); y += h;
    }
    // Balayage : fines lignes regulieres + barres pleines or et blanc chaud.
    ctx.save();
    for (let y = k * 3; y < 1920; y += 9) { ctx.globalAlpha = [.32, .5, .22][k] * al(y * .31 + 900); ctx.fillStyle = al(y * .13 + 70) > .55 ? col.blanc : col.or; ctx.fillRect(0, y, 1080, 3); }
    for (let i = 0; i < [16, 30, 9][k]; i++) {
      const y = al(i * 2 + 1000) * 1920, h = 3 + 30 * al(i * 2 + 1300) ** 3, plein = al(i + 1600) > .4, x = plein ? 0 : al(i + 1700) * 700;
      ctx.globalAlpha = .45 + .5 * al(i + 1500); ctx.fillStyle = i % 2 ? col.or : col.blanc; ctx.fillRect(x, y, plein ? 1080 : 380, h);
    }
    ctx.restore();
  }

  function dessiner(ctx, f) {
    ctx.fillStyle = col.fond; ctx.fillRect(0, 0, C.W, C.H);
    if (f >= 327) return glitch(ctx, f);
    if (f > 318) return etirement(ctx, f);
    const etat = carrousel(ctx, f);
    fleches(ctx, f, etat);
    mot(ctx, f, 'FEMMES', 96, 163, 169); mot(ctx, f, 'HOMMES', 172, 312, 318);
  }
  return { preparer, dessiner };
})();
