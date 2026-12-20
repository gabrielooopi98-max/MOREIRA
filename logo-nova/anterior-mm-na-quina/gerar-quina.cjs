// ÍCONE GMMF, os dois M na quina: G e M na parede da esquerda, M e F na da direita.
// Os dois M se encontram na quina da frente e dividem a mesma haste.
// tampa: 'nada' | 'solida' | 'aro' | 'aro-frente'; pixel: quadradinho no centro do topo.
// Usado por opcoes-mm.html (opções A, B e C).
const fs = require('fs');
const R = 50, k = R * Math.sqrt(3) / 2, u = 48;
const P3 = (x, y, zd) => [-k * x + k * y, -R / 2 * x - R / 2 * y + R * zd];
const G = (W, H, T) => { const c = W / 2, m1 = H / 2 - T / 2, m2 = H / 2 + T / 2; return [[0, 0], [W, 0], [W, T], [T, T], [T, H - T], [W - T, H - T], [W - T, m2], [c, m2], [c, m1], [W, m1], [W, H], [0, H]]; };
const F = (W, H, T, meio = 0.82) => { const f1 = H / 2 - T / 2, f2 = H / 2 + T / 2; return [[0, 0], [W, 0], [W, T], [T, T], [T, f1], [W * meio, f1], [W * meio, f2], [T, f2], [T, H], [0, H]]; };
const M = (W, H, T, prof, Tl = T, Tr = T) => {
  const fundo = prof * H, c = (Tl + W - Tr) / 2, d = T * Math.hypot(1, fundo / (c - Tl));
  return [[0, H], [0, 0], [Tl, 0], [c, fundo], [W - Tr, 0], [W, 0], [W, H], [W - Tr, H], [W - Tr, d], [c, fundo + d], [Tl, d], [Tl, H]];
};
const mover = (pp, dx, dy = 0) => pp.map(([x, y]) => [x + dx, y + dy]);
function montar(pecas) {
  const area = (pp) => pp.reduce((s, p, i) => { const q = pp[(i + 1) % pp.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0);
  const sentido = Math.sign(area(pecas[0])); const pts = [];
  const d = pecas.map((pp) => { if (Math.sign(area(pp)) !== sentido) pp = pp.slice().reverse(); pts.push(...pp); return 'M' + pp.map((q) => q.map((n) => Math.round(n * 100) / 100).join(' ')).join('L') + 'Z'; }).join('');
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const minx = Math.min(...xs), maxx = Math.max(...xs), miny = Math.min(...ys), maxy = Math.max(...ys);
  const lado = Math.round(Math.max(maxx - minx, maxy - miny) + 8), cx = (minx + maxx) / 2, cy = (miny + maxy) / 2;
  return { d, lado, cx, cy, vb: [cx - lado / 2, cy - lado / 2, lado, lado].map((n) => Math.round(n * 100) / 100).join(' ') };
}
function quina({ T = 11, f = 2.8, Wg = 40, Wm = 44, Wf = 32, s = 6, prof = 0.5, meia = false, H = 44, tampa = 'nada', pixel = false, pxl = 1.4 } = {}) {
  const Tj = meia ? T / 2 : T;
  const WA = f + Wg + s + Wm, WB = Wm + s + Wf + f, A = WA / u, B = WB / u, g = f / u, t = T / u;
  const cola = tampa.startsWith('aro'); const ft = cola ? 0 : f; // letras encostam na aresta de cima quando há aro
  const esq = (p) => P3(A - p[0] / u, 0, (p[1] + ft) / u);
  const dir = (p) => P3(0, p[0] / u, (p[1] + ft) / u);
  const tp = (l) => l.map(([x, y]) => P3(x, y, 0));
  const pecas = [mover(G(Wg, H, T), f).map(esq), mover(M(Wm, H, T, prof, T, Tj), f + Wg + s).map(esq), M(Wm, H, T, prof, Tj, T).map(dir), mover(F(Wf, H, T), Wm + s).map(dir)];
  const xa = A - g, yb = B - g;
  if (tampa === 'solida') pecas.push(tp([[xa, g], [xa, yb], [g, yb], [g, g]]));
  if (tampa === 'aro-frente' || tampa === 'aro') pecas.push(tp([[xa, 0], [0, 0], [0, yb], [t, yb], [t, t], [xa, t]]));
  if (cola) { const sb = 0.6 / u; pecas.push([[xa, 0, 0], [0, 0, 0], [0, yb, 0], [0, yb, sb], [0, 0, sb], [xa, 0, sb]].map(([x, y, z]) => P3(x, y, z))); }
  if (tampa === 'aro') { pecas.push(tp([[xa, 0], [xa, yb], [xa - t, yb], [xa - t, 0]])); pecas.push(tp([[0, yb - t], [xa, yb - t], [xa, yb], [0, yb]])); }
  if (pixel) { const cx0 = tampa === 'aro' ? xa / 2 : (xa + t) / 2, cy0 = tampa === 'aro' ? yb / 2 : (yb + t) / 2, h = t * pxl / 2; pecas.push(tp([[cx0 - h, cy0 - h], [cx0 + h, cy0 - h], [cx0 + h, cy0 + h], [cx0 - h, cy0 + h]])); }
  return montar(pecas);
}
module.exports = { quina };
