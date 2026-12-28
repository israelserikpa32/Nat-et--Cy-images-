// Scene 2 : souche, a coder.
const scene2 = {
  preparer() {},
  dessiner(ctx, f) {
    ctx.fillStyle = C.col.fond; ctx.fillRect(0, 0, C.W, C.H);
    C.arriveeCarrousel(ctx, f); // cadre vide herite de la scene 1 (les fleches finissent a f92)
  },
};
