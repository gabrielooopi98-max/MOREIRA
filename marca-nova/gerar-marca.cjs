// NOVA MARCA: três caminhos de nome a partir de Gabriel Moreira Martins Ferreira.
//   A · mora   (de MOReirA; o site é onde o negócio mora na internet)
//   B · FERRO  (de Ferreira, de ferraria: site sólido, feito sob medida)
//   C · Gabriel Moreira (o nome como marca, com monograma GM)
// Todas as letras são desenhadas à mão em formas geométricas, com cantos vivos,
// no preto e branco do site.
// Uso: node gerar-marca.cjs  -> gera os SVGs e a apresentacao.html nesta pasta.
const fs = require('fs');
const OUT = __dirname + '/';
const r2 = (n) => Math.round(n * 100) / 100;
const sub = (pp) => 'M' + pp.map((p) => p.map(r2).join(' ')).join('L') + 'Z';
const mover = (pp, dx, dy = 0) => pp.map(([x, y]) => [x + dx, y + dy]);
const ret = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
// peça = { d, furo } ; furo: usa evenodd (anel com miolo vazado)
const peca = (polys, furo = false) => ({ polys, furo });
const deslocar = (pecas, dx) => pecas.map((p) => ({ ...p, polys: p.polys.map((pp) => mover(pp, dx)) }));

// ---------- A · mora ----------
function letrasMora(H = 60, T = 12) {
  const m = (W = 76) => { const c = W / 2; return [peca([[[0, H], [0, 0], [W, 0], [W, H], [W - T, H], [W - T, T], [c + T / 2, T], [c + T / 2, H], [c - T / 2, H], [c - T / 2, T], [T, T], [T, H]]])]; };
  const o = (W = 60) => [peca([ret(0, 0, W, H), ret(T, T, W - 2 * T, H - 2 * T)], true)];
  const r = (W = 38) => [peca([[[0, H], [0, 0], [W, 0], [W, T], [T, T], [T, H]]])];
  const a = (W = 56) => { const b = 24; return [peca([[[0, 0], [W, 0], [W, H], [0, H], [0, b], [W - T, b], [W - T, T], [0, T]], ret(T, b + T, W - 2 * T, H - b - 2 * T)], true)]; };
  return { m, o, r, a, H, T };
}
function palavraMora() {
  const L = letrasMora(), e = 9; let x = 0; const out = [];
  for (const [f, w] of [[L.m, 76], [L.o, 60], [L.r, 38], [L.a, 56]]) { out.push(...deslocar(f(w), x)); x += w + e; }
  out.push(peca([ret(x + 2, L.H - L.T, L.T, L.T)])); // o pixel do site, como ponto final
  return out;
}
// Ícone: um bloco com duas portas. É o m de mora e é uma fachada: o endereço do negócio.
// A maçaneta da porta da direita é o pixel do site (o quadradinho dos rótulos e listas).
function iconeMora(T = 17, V = 24, mac = 7) {
  const S = 100, c = S / 2, x0 = c + T / 2 + 5, y0 = 57;
  return [peca([[[0, S], [0, 0], [S, 0], [S, S], [S - T, S], [S - T, V], [c + T / 2, V], [c + T / 2, S], [c - T / 2, S], [c - T / 2, V], [T, V], [T, S]]]), peca([ret(x0, y0, mac, mac)])];
}

// ---------- B · FERRO ----------
function palavraFerro(H = 48, T = 12) {
  const f1 = H / 2 - T / 2, f2 = H / 2 + T / 2;
  const F = (W) => [peca([[[0, 0], [W, 0], [W, T], [T, T], [T, f1], [W - 6, f1], [W - 6, f2], [T, f2], [T, H], [0, H]]])];
  const E = (W) => [peca([[[0, 0], [W, 0], [W, T], [T, T], [T, f1], [W - 5, f1], [W - 5, f2], [T, f2], [T, H - T], [W, H - T], [W, H], [0, H]]])];
  const R = (W) => { const pe = T * 1.18, x0 = W / 2 - 3; return [peca([ret(0, 0, W, f2), ret(T, T, W - 2 * T, f1 - T)], true), peca([ret(0, f2 - 1, T, H - f2 + 1)]), peca([[[x0, f2 - 1], [x0 + pe, f2 - 1], [W, H], [W - pe, H]]])]; };
  const O = (W) => [peca([ret(0, 0, W, H), ret(T, T, W - 2 * T, H - 2 * T)], true)];
  const e = 8; let x = 0; const out = [];
  for (const [f, w] of [[F, 36], [E, 36], [R, 40], [R, 40], [O, 46]]) { out.push(...deslocar(f(w), x)); x += w + e; }
  return out;
}
// Ícone: um F em bloco, como uma peça de ferro, na perspectiva isométrica que a marca já usava.
function iconeFerro() {
  const Rr = 50, k = Rr * Math.sqrt(3) / 2, u = 48;
  const P3 = (x, y, z) => [-k * x + k * y, -Rr / 2 * x - Rr / 2 * y + Rr * z];
  const W = 40, H = 52, T = 15, Wm = 32, f1 = H / 2 - T / 2 - 2, D = 0.5;
  const fr = [[0, 0], [W, 0], [W, T], [T, T], [T, f1], [Wm, f1], [Wm, f1 + T], [T, f1 + T], [T, H], [0, H]];
  const q = (l) => l.map(([x, y, z]) => P3(x, y / u, z / u));
  // faces, da mais funda para a mais próxima
  return [
    q([[0, T, f1], [0, Wm, f1], [D, Wm, f1], [D, T, f1]]),       // topo da barra do meio
    q([[0, 0, 0], [0, W, 0], [D, W, 0], [D, 0, 0]]),             // topo da barra de cima
    q([[0, 0, 0], [D, 0, 0], [D, 0, H], [0, 0, H]]),             // lateral da haste
    fr.map(([px, py]) => P3(0, px / u, py / u)),                 // frente
  ];
}

// ---------- C · Gabriel Moreira (monograma GM) ----------
function iconeGM(H = 60, T = 12) {
  const W = 50, Xs = W + 7, Xe = Xs + 62, m1 = H / 2 - T / 2, m2 = H / 2 + T / 2, c = W / 2;
  const G = [[0, 0], [W, 0], [W, T], [T, T], [T, H - T], [W - T, H - T], [W - T, m2], [c, m2], [c, m1], [W, m1], [W, H], [0, H]];
  const fundo = 0.5 * H, cm = (Xs + T + Xe - T) / 2, d = T * Math.hypot(1, fundo / (cm - Xs - T));
  const M = [[Xs, H], [Xs, 0], [Xs + T, 0], [cm, fundo], [Xe - T, 0], [Xe, 0], [Xe, H], [Xe - T, H], [Xe - T, d], [cm, fundo + d], [Xs + T, d], [Xs + T, H]];
  return [peca([G]), peca([M])];
}

// ---------- saída ----------
function caixa(pts, pad = 0) {
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const x0 = Math.min(...xs) - pad, y0 = Math.min(...ys) - pad, x1 = Math.max(...xs) + pad, y1 = Math.max(...ys) + pad;
  return { x0, y0, w: x1 - x0, h: y1 - y0, vb: [x0, y0, x1 - x0, y1 - y0].map(r2).join(' ') };
}
const pontos = (pecas) => pecas.flatMap((p) => p.polys.flat());
// SVG de peças planas
function svgPecas(pecas, cor, { quadrado = false, pad = 0, attrs = '' } = {}) {
  let b = caixa(pontos(pecas), pad);
  if (quadrado) { const l = Math.max(b.w, b.h); b = { ...b, vb: [b.x0 - (l - b.w) / 2, b.y0 - (l - b.h) / 2, l, l].map(r2).join(' ') }; }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${b.vb}"${attrs}>${pecas.map((p) => `<path fill="${cor}"${p.furo ? ' fill-rule="evenodd"' : ''} d="${p.polys.map(sub).join('')}"/>`).join('')}</svg>`;
}
// SVG do F em bloco: cada face é preenchida e separada das outras por uma linha da cor do fundo
function svgFerro(cor, fundo, { pad = 0, attrs = '', linha = 2.6 } = {}) {
  const faces = iconeFerro(); let b = caixa(faces.flat(), pad + linha);
  const l = Math.max(b.w, b.h); const vb = [b.x0 - (l - b.w) / 2, b.y0 - (l - b.h) / 2, l, l].map(r2).join(' ');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}"${attrs}>${faces.map((f) => `<path fill="${cor}" stroke="${fundo}" stroke-width="${linha}" stroke-linejoin="miter" d="${sub(f)}"/>`).join('')}</svg>`;
}
const app = (interno) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" fill="#0b0b0b"/><svg x="112" y="112" width="288" height="288">${interno}</svg></svg>\n`;

const marcas = {
  mora: {
    icone: (cor, fundo, o = {}) => svgPecas(iconeMora(), cor, { quadrado: true, ...o }),
    palavra: (cor, o = {}) => svgPecas(palavraMora(), cor, o),
  },
  ferro: {
    icone: (cor, fundo, o = {}) => svgFerro(cor, fundo, o),
    palavra: (cor, o = {}) => svgPecas(palavraFerro(), cor, o),
  },
  gm: {
    icone: (cor, fundo, o = {}) => svgPecas(iconeGM(), cor, { quadrado: true, ...o }),
    palavra: null,
  },
};
module.exports = { marcas };

if (require.main === module) {
  for (const [n, m] of Object.entries(marcas)) {
    fs.writeFileSync(`${OUT}${n}-icone-preto.svg`, m.icone('#0b0b0b', '#ffffff') + '\n');
    fs.writeFileSync(`${OUT}${n}-icone-branco.svg`, m.icone('#ffffff', '#0b0b0b') + '\n');
    fs.writeFileSync(`${OUT}${n}-icone-app.svg`, app(m.icone('#ffffff', '#0b0b0b')));
    if (m.palavra) fs.writeFileSync(`${OUT}${n}-nome-preto.svg`, m.palavra('#0b0b0b') + '\n');
  }
  console.log('ok');
}
