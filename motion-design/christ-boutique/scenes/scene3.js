// Scene 3 : la fiche (f330-f449).
const scene3 = (() => {
  const { col, eOut, eInOut, eOutDoux, anim, cles } = C;
  const CADRE = { x0: 60, y0: 160, x1: 1020, y1: 990 };
  const ZONE = { x: 540, y: 546, boite: [800, 716] };
  const NUMERO = '+225 07 69 34 67 41', ICONE = 104, ECART = 22;
  let tailleNumero, demiNom;

  const police = (x, graisse, taille) => { x.font = `${graisse} ${taille}px InterCB`; x.textBaseline = 'alphabetic'; };
  const milieu = (y, taille) => y + taille * .3635;       // ligne de base pour centrer les capitales sur y

  function preparer() {
    const x = C.calque('s3mesure');
    police(x, 700, 100); tailleNumero = Math.min(94, 100 * (960 - ICONE - ECART) / x.measureText(NUMERO).width);
    x.font = '110px Lobster'; demiNom = x.measureText('Christ Boutique').width / 2;
  }

  // Un element de texte : montee de 40 px + fondu en 12 images.
  function pose(ctx, f, debut, dessin) {
    const a = anim(f, debut, debut + 12, eOut); if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a; ctx.translate(0, 40 * (1 - a)); dessin(); ctx.restore();
  }
  function ligne(ctx, texte, y, graisse, taille, couleur) {
    police(ctx, graisse, taille); ctx.fillStyle = couleur; ctx.textAlign = 'center'; ctx.fillText(texte, 540, milieu(y, taille));
  }
  // « A · B · C » : mots blanc chaud, points medians or.
  function rayons(ctx, mots, y, taille) {
    police(ctx, 500, taille); ctx.textAlign = 'left';
    const morceaux = mots.flatMap((m, i) => i ? [[' · ', col.or], [m, col.blanc]] : [[m, col.blanc]]), l = morceaux.map(m => ctx.measureText(m[0]).width);
    let x = 540 - l.reduce((p, q) => p + q) / 2;
    morceaux.forEach(([t, c], i) => { ctx.fillStyle = c; ctx.fillText(t, x, milieu(y, taille)); x += l[i]; });
  }

  // --- Cadre : trait or + reflet blanc chaud qui court, ouvert en bas pour laisser passer le nom ---
  function cadre(ctx, f, pts) {
    const x = C.calque('s3cadre'), n = pts.length;
    x.lineJoin = 'round'; x.strokeStyle = 'rgba(242,183,5,.72)'; x.lineWidth = 4; C.chemin(x, pts); x.stroke();
    // Reflet : un tour en 60 images ; il part de derriere le nom et y revient.
    // Epaisseur constante ; l'opacite suit un degrade conique continu, cale sur le contour : aucun segment visible.
    const tete = eInOut(((f - 330) / 60) % 1) * n, L = n * .2, cx = 540, cy = 575;
    const angle = j => {
      const q = ((tete - L / 2 + j) % n + n) % n, i = Math.floor(q), t = q - i, [xa, ya] = pts[i], [xb, yb] = pts[(i + 1) % n];
      return Math.atan2(ya + (yb - ya) * t - cy, xa + (xb - xa) * t - cx);
    };
    const r = C.calque('s3reflet'), a0 = angle(0), gr = r.createConicGradient(a0, cx, cy), PAS = 48;
    for (let i = 0; i <= PAS; i++) {
      const e = ((angle(L * i / PAS) - a0) / (2 * Math.PI) + 1) % 1;
      gr.addColorStop(i ? e : 0, `rgba(245,241,230,${Math.sin(Math.PI * i / PAS) ** 1.5})`);
    }
    gr.addColorStop(1, 'rgba(245,241,230,0)');
    r.strokeStyle = gr; r.lineWidth = 6; r.lineJoin = 'round'; C.chemin(r, pts); r.stroke();
    const o = anim(f, 334, 346, eOut) * (demiNom + 26);
    if (o > 0) for (const c of [x, r]) {
      const g = c.createLinearGradient(540 - o - 30, 0, 540 + o + 30, 0), b = 30 / (2 * o + 60);
      g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(b, '#000'); g.addColorStop(1 - b, '#000'); g.addColorStop(1, 'rgba(0,0,0,0)');
      c.globalCompositeOperation = 'destination-out'; c.fillStyle = g; c.fillRect(0, 930, 1080, 130); c.globalCompositeOperation = 'source-over';
    }
    C.lueur(ctx, x, .8, 9, 26); C.poser(ctx, x);
    C.lueur(ctx, r, 1, 8, 28, col.blanc); C.poser(ctx, r);
  }

  function photo(ctx, f, pts) {
    // Halo or, comme dans le carrousel, pour detacher le vetement du noir.
    C.rogner(ctx, pts, () => {
      ctx.translate(ZONE.x, ZONE.y); ctx.scale(1.25, 1); const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 400);
      for (let i = 0; i <= 12; i++) g.addColorStop(i / 12, `rgba(242,183,5,${.86 * (1 + Math.cos(Math.PI * i / 12)) / 2})`);
      ctx.fillStyle = g; ctx.fillRect(-540, -500, 1080, 1000);
    });
    const p = eInOut((f - 392) / 9), v = Math.sin(Math.PI * p), PAS = 900;
    if (p < 1) {
      const arrivee = 1 - anim(f, 330, 337, eOutDoux);     // le flou du glitch se resorbe
      C.article(ctx, 'femme-robe-bordeaux', pts, { ...ZONE, ech: anim(f, 330, 392, eInOut, 1, 1.06) / 1.06, dx: -PAS * p - 40 * arrivee, fx: 220 * v + 120 * arrivee });
    }
    if (p > 0) C.article(ctx, 'homme-polo-jean', pts, { ...ZONE, dx: PAS * (1 - p), fx: 200 * v });
  }

  // Icone WhatsApp redessinee : pastille verte, bulle et combine blanc chaud. d = diametre.
  function icone(ctx, x, y, d) {
    ctx.save(); ctx.translate(x, y); ctx.scale(d / 100, d / 100);
    ctx.fillStyle = col.vert; ctx.beginPath(); ctx.arc(0, 0, 50, 0, 7); ctx.fill();
    ctx.strokeStyle = ctx.fillStyle = col.blanc; ctx.lineJoin = ctx.lineCap = 'round'; ctx.lineWidth = 6;
    const a0 = 2.62, a1 = 2.05 + 2 * Math.PI;          // bulle ouverte en bas a gauche, fermee par la pointe
    ctx.beginPath(); ctx.arc(1, -1, 30, a0, a1); ctx.lineTo(-31, 31); ctx.closePath(); ctx.stroke();
    ctx.translate(4.5, -4.5); ctx.rotate(Math.PI / 4);     // combine : anse bombee vers le bas a gauche + deux ecouteurs
    ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-13, 0); ctx.quadraticCurveTo(0, 13, 13, 0); ctx.stroke();
    ctx.lineWidth = 9; for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * 14, -4); ctx.lineTo(s * 12, 1); ctx.stroke(); }
    ctx.restore();
  }

  function numero(ctx, f) {
    const c = C.calque('s3num');
    police(c, 700, tailleNumero); c.textAlign = 'left'; c.fillStyle = col.blanc;
    const l = ICONE + ECART + c.measureText(NUMERO).width, x = 540 - l / 2;
    c.fillText(NUMERO, x + ICONE + ECART, milieu(1532, tailleNumero));
    C.lueur(ctx, c, cles(f, [[410, 0], [416, 1], [425, .45]]), 9, 30);
    icone(c, x + ICONE / 2, 1532, ICONE); C.poser(ctx, c);
  }

  function bouton(ctx, f, x0, texte, fond, encre, frappe, ech) {
    const a = anim(f, 370, 380, eOut); if (a <= 0) return;
    const c = C.calque('s3bouton'), pli = 1 - anim(f, 370, 380, eOutDoux); // l'inclinaison se redresse plus lentement que le fondu
    c.translate(x0 + 230, 1700 + 40 * (1 - a)); c.transform(1, 0, -Math.tan(12 * Math.PI / 180) * pli, 1, 0, 0); c.scale(ech, ech);
    c.fillStyle = fond; c.beginPath(); c.roundRect(-230, -60, 460, 120, 30); c.fill();
    ctx.save(); ctx.globalAlpha = a; C.lueur(ctx, c, .4, 8, 26, fond);
    // Le mot se tape a sa place definitive, une lettre par image.
    const lettres = Math.max(0, Math.min(texte.length, Math.floor(f - frappe + 1.001)));
    police(c, 700, 56); c.fillStyle = encre; c.textAlign = 'left'; c.fillText(texte.slice(0, lettres), -c.measureText(texte).width / 2, milieu(0, 56));
    C.poser(ctx, c); ctx.restore();
  }

  function dessiner(ctx, f) {
    ctx.fillStyle = col.fiche; ctx.fillRect(0, 0, C.W, C.H);
    ctx.fillStyle = col.vert; ctx.fillRect(0, 1914, C.W, 6);
    const A = 1 - anim(f, 330, 345, eOutDoux);
    const pts = C.contour(CADRE, 48, { a: 24 * A, ph: 1 + (1 - A) * 3, coins: [[-22, 46], [18, -40], [-34, 30], [40, -26]].map(p => p.map(v => v * A)) });
    photo(ctx, f, pts); cadre(ctx, f, pts);

    pose(ctx, f, 330, () => C.monogramme(ctx, 172, 272, 140, ctx.globalAlpha));
    pose(ctx, f, 334, () => {
      const c = C.calque('s3nom'); c.font = '110px Lobster'; c.textAlign = 'center'; c.fillStyle = col.or; c.fillText('Christ Boutique', 540, 1022);
      C.lueur(ctx, c, .9, 10, 28); C.poser(ctx, c);
    });
    pose(ctx, f, 342, () => {
      ligne(ctx, 'Mode & Coiffure', 1112, 500, 64, col.gris);
      const d = ctx.measureText('Mode & Coiffure').width / 2 + 32, l = 120 * anim(f, 342, 354, eOut);
      ctx.fillStyle = col.or; ctx.fillRect(540 - d - l, 1111, l, 2); ctx.fillRect(540 + d, 1111, l, 2);
    });
    pose(ctx, f, 348, () => ligne(ctx, 'San Pedro', 1187, 500, 56, col.gris));
    pose(ctx, f, 356, () => rayons(ctx, ['Enfants', 'Femmes', 'Hommes'], 1290, 60));
    pose(ctx, f, 362, () => ligne(ctx, 'Prix sur WhatsApp', 1408, 700, 64, col.blanc));
    pose(ctx, f, 368, () => numero(ctx, f));
    const appui = f < 413 ? anim(f, 410, 413, eInOut) : 1 - anim(f, 413, 416, eInOut);
    bouton(ctx, f, 60, 'COMMANDER', col.or, col.fond, 374, 1);
    bouton(ctx, f, 560, 'WHATSAPP', col.vert, col.blanc, 375, 1 - .05 * appui);
  }
  return { preparer, dessiner };
})();
