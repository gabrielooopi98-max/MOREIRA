// O nome "mora." desenhado com o DNA do M com asas.
//   A · Asa      cantos de cima redondos com raio = traço (como os ombros do M), base reta
//   B · Chanfro  os mesmos cantos cortados a 45° (como os braços e os pés do M)
//   C · Redonda  geométrica clássica: arcos, o redondo, a de um andar
// Em todas, o ponto final é o losango: o mesmo pixel que fica no coração do M.
const f = (n) => Math.round(n * 100) / 100;
const S2 = Math.SQRT2;
const nrm = ([x, y]) => { const l = Math.hypot(x, y); return [x / l, y / l]; };

// contorno com cantos opcionais: {r} = quarto de círculo (cantos retos), {c} = chanfro a 45°
function contorno(pts) {
  const n = pts.length; let d = '', atual = null;
  const vai = (p) => { if (atual && Math.abs(atual[0] - p[0]) < 1e-6 && Math.abs(atual[1] - p[1]) < 1e-6) return; d += (d ? 'L' : 'M') + f(p[0]) + ' ' + f(p[1]); atual = p; };
  for (let i = 0; i < n; i++) {
    const [x, y, o] = pts[i], A = pts[(i - 1 + n) % n], B = pts[(i + 1) % n];
    const di = nrm([x - A[0], y - A[1]]), dout = nrm([B[0] - x, B[1] - y]);
    if (o && o.r) { const s = [x - di[0] * o.r, y - di[1] * o.r], e = [x + dout[0] * o.r, y + dout[1] * o.r]; const cr = di[0] * dout[1] - di[1] * dout[0]; vai(s); d += `A${f(o.r)} ${f(o.r)} 0 0 ${cr > 0 ? 1 : 0} ${f(e[0])} ${f(e[1])}`; atual = e; }
    else if (o && o.c) { vai([x - di[0] * o.c, y - di[1] * o.c]); vai([x + dout[0] * o.c, y + dout[1] * o.c]); }
    else vai([x, y]);
  }
  return d + 'Z';
}
// move um caminho feito só de M, L, A e Z absolutos
function mover(d, dx, dy) {
  return d.replace(/([MLA])([^MLAZ]+)/g, (_, cmd, args) => {
    const n = args.trim().split(/[\s,]+/).map(Number);
    if (cmd === 'A') { n[5] += dx; n[6] += dy; } else for (let i = 0; i < n.length; i += 2) { n[i] += dx; n[i + 1] += dy; }
    return cmd + n.map(f).join(' ');
  });
}
// escala um caminho feito só de M, L, A e Z absolutos (a partir do ponto 0 0)
function escalar(d, k) {
  if (k === 1) return d;
  return d.replace(/([MLA])([^MLAZ]+)/g, (_, cmd, args) => {
    const n = args.trim().split(/[\s,]+/).map(Number);
    if (cmd === 'A') { n[0] *= k; n[1] *= k; n[5] *= k; n[6] *= k; } else for (let i = 0; i < n.length; i++) n[i] *= k;
    return cmd + n.map(f).join(' ');
  });
}
const circ =(cx, cy, r) => `M${f(cx - r)} ${f(cy)}A${f(r)} ${f(r)} 0 1 0 ${f(cx + r)} ${f(cy)}A${f(r)} ${f(r)} 0 1 0 ${f(cx - r)} ${f(cy)}Z`;

// ---- A e B: letras retas com o canto de cima tratado ----
function letrasRetas({ H = 60, T = 11.5, wm = 74, wo = 59, wr = 37, wa = 55, canto = 'r', chanfro = 0.75 } = {}) {
  const k = canto === 'r' ? { r: T } : canto === 'c' ? { c: chanfro * T } : undefined;
  const c = wm / 2, b = 2 * T;
  const m = { w: wm, d: contorno([[0, H], [0, 0, k], [wm, 0, k], [wm, H], [wm - T, H], [wm - T, T], [c + T / 2, T], [c + T / 2, H], [c - T / 2, H], [c - T / 2, T], [T, T], [T, H]]) };
  const o = { w: wo, ev: true, d: contorno([[0, 0, k], [wo, 0, k], [wo, H, k], [0, H, k]]) + contorno([[T, T], [wo - T, T], [wo - T, H - T], [T, H - T]]) };
  const r = { w: wr, d: contorno([[0, H], [0, 0], [wr, 0, k], [wr, T], [T, T], [T, H]]) };
  const a = { w: wa, ev: true, d: contorno([[0, 0], [wa, 0, k], [wa, H], [0, H, k], [0, b, k], [wa - T, b], [wa - T, T], [0, T]]) + contorno([[T, b + T], [wa - T, b + T], [wa - T, H - T], [T, H - T]]) };
  return { m, o, r, a, H, T, pares: [8.5, 8.5, 5.5, 6.5] };
}
// ---- C: geométrica redonda ----
function letrasRedondas({ H = 60, T = 11.5, R = 21.5, wr = 37 } = {}) {
  const wm = 4 * R - T, yI = R - Math.sqrt(R * R - (R - T / 2) ** 2), xI = 2 * R - T / 2;
  const m = { w: wm, d: `M0 ${H}L0 ${f(R)}A${f(R)} ${f(R)} 0 0 1 ${f(xI)} ${f(yI)}A${f(R)} ${f(R)} 0 0 1 ${f(wm)} ${f(R)}L${f(wm)} ${H}L${f(wm - T)} ${H}L${f(wm - T)} ${f(R)}A${f(R - T)} ${f(R - T)} 0 0 0 ${f(2 * R)} ${f(R)}L${f(2 * R)} ${H}L${f(2 * R - T)} ${H}L${f(2 * R - T)} ${f(R)}A${f(R - T)} ${f(R - T)} 0 0 0 ${f(T)} ${f(R)}L${f(T)} ${H}Z` };
  const ro = H / 2 + 1, ri = ro - T, cx = ro - 1;
  const o = { w: 2 * cx, ev: true, d: circ(cx, H / 2, ro) + circ(cx, H / 2, ri) };
  const r = { w: wr, d: `M0 ${H}L0 ${f(R)}A${f(R)} ${f(R)} 0 0 1 ${f(R)} 0L${wr} 0L${wr} ${f(T)}L${f(R)} ${f(T)}A${f(R - T)} ${f(R - T)} 0 0 0 ${f(T)} ${f(R)}L${f(T)} ${H}Z` };
  const ca = ro - 1, xs = ca + ri, wa = xs + T, dy = Math.sqrt(ro * ro - ri * ri);
  const a = { w: wa, ev: true, d: `M${f(wa)} 0L${f(wa)} ${H}L${f(xs)} ${H}L${f(xs)} ${f(H / 2 + dy)}A${f(ro)} ${f(ro)} 0 1 1 ${f(xs)} ${f(H / 2 - dy)}L${f(xs)} 0Z` + circ(ca, H / 2, ri) };
  return { m, o, r, a, H, T, pares: [8, 8, 5, 6] };
}
// ponto: losango com a mesma área de um quadrado de lado = traço, com leve passagem da base
function losango(H, T) { const hd = T / S2, by = H + 1.2; return { w: 2 * hd, d: `M${f(hd)} ${f(by - 2 * hd)}L${f(2 * hd)} ${f(by - hd)}L${f(hd)} ${f(by)}L0 ${f(by - hd)}Z` }; }

// a palavra inteira, com os caminhos já no lugar
function palavra(L) {
  const gs = [L.m, L.o, L.r, L.a, losango(L.H, L.T)]; let x = 0; const pecas = [];
  gs.forEach((g, i) => { pecas.push({ d: mover(g.d, x, 0), ev: !!g.ev }); x += g.w + (L.pares[i] ?? 0); });
  return { pecas, largura: x, H: L.H };
}
const OPCOES = {
  asa: { t: 'Asa', letras: () => letrasRetas({ canto: 'r' }), frase: 'r' },
  chanfro: { t: 'Chanfro', letras: () => letrasRetas({ canto: 'c' }), frase: 'c' },
  redonda: { t: 'Redonda', letras: () => letrasRedondas(), frase: 'r' },
};

// ---- DESENVOLVIMENTO WEB: maiúsculas finas, bem espaçadas; os cantos seguem a opção ----
function letra(ch, h, s, estilo) {
  const w = 8.6, m1 = (h - s) / 2, m2 = (h + s) / 2;
  const k = estilo === 'r' ? { r: s } : { c: 2.4 };
  const ret = (x, y, ww, hh) => [[x, y], [x + ww, y], [x + ww, y + hh], [x, y + hh]];
  const P = (pts) => contorno(pts);
  switch (ch) {
    case 'D': return { w, ev: true, d: P([[0, 0], [w, 0, k], [w, h, k], [0, h]]) + P(ret(s, s, w - 2 * s, h - 2 * s)) };
    case 'E': return { w: w - 0.6, d: P([[0, 0], [w - 0.6, 0], [w - 0.6, s], [s, s], [s, m1], [w - 1.6, m1], [w - 1.6, m2], [s, m2], [s, h - s], [w - 0.6, h - s], [w - 0.6, h], [0, h]]) };
    case 'S': return { w, d: P([[0, 0], [w, 0], [w, s], [s, s], [s, m1], [w, m1], [w, h], [0, h], [0, h - s], [w - s, h - s], [w - s, m2], [0, m2]]) };
    case 'N': { const dd = 3.4; return { w, d: P([[0, 0], [s + 0.5, 0], [w - s, h - dd], [w - s, 0], [w, 0], [w, h], [w - s - 0.5, h], [s, dd], [s, h], [0, h]]) }; }
    case 'V': return { w: w + 0.6, d: P([[0, 0], [s + 0.2, 0], [(w + 0.6) / 2, h - 3], [w + 0.4 - s, 0], [w + 0.6, 0], [(w + 0.6) / 2 + 1.5, h], [(w + 0.6) / 2 - 1.5, h]]) };
    case 'O': return { w, ev: true, d: (estilo === 'r' ? P([[0, 0, k], [w, 0, k], [w, h, k], [0, h, k]]) : P(ret(0, 0, w, h))) + P(ret(s, s, w - 2 * s, h - 2 * s)) };
    case 'L': return { w: w - 0.8, d: P([[0, 0], [s, 0], [s, h - s], [w - 0.8, h - s], [w - 0.8, h], [0, h]]) };
    case 'I': return { w: s, d: P(ret(0, 0, s, h)) };
    case 'M': { const W = 11; return { w: W, d: P([[0, h], [0, 0, estilo === 'r' ? k : undefined], [W, 0, estilo === 'r' ? k : undefined], [W, h], [W - s, h], [W - s, s], [(W + s) / 2, s], [(W + s) / 2, h - 3], [(W - s) / 2, h - 3], [(W - s) / 2, s], [s, s], [s, h]]) }; }
    case 'W': { const W = 11; return { w: W, d: P([[0, 0], [s, 0], [s, h - s], [(W - s) / 2, h - s], [(W - s) / 2, 3], [(W + s) / 2, 3], [(W + s) / 2, h - s], [W - s, h - s], [W - s, 0], [W, 0], [W, h], [0, h]]) }; }
    case 'T': return { w, d: P([[0, 0], [w, 0], [w, s], [(w + s) / 2, s], [(w + s) / 2, h], [(w - s) / 2, h], [(w - s) / 2, s], [0, s]]) };
    case 'B': return { w, ev: true, d: P([[0, 0], [w, 0, k], [w, h, k], [0, h]]) + P(ret(s, s, w - 2 * s, m1 - s)) + P(ret(s, m2, w - 2 * s, h - s - m2)) };
    default: throw new Error('letra ' + ch);
  }
}
// as letras são desenhadas com 11 de altura (traço 2.3) e a frase escala por inteiro até a altura pedida
function frase(texto, largura, estilo = 'r', altura = 11) {
  const k = altura / 11;
  const ls = [...texto].map((ch) => {
    if (ch === ' ') return null;
    const l = letra(ch, 11, 2.3, estilo);
    return { d: escalar(l.d, k), w: l.w * k, ev: l.ev };
  });
  const soma = ls.reduce((a, l) => a + (l ? l.w : 0), 0);
  const nEsp = ls.filter((l) => !l).length, nLetras = ls.length - nEsp; // entre palavras ficam 3 vãos
  const gap = (largura - soma) / (nLetras - 1 + nEsp * 2);
  const pecas = []; let x = 0;
  ls.forEach((l) => { if (!l) { x += gap * 2; return; } pecas.push({ d: mover(l.d, x, 0), ev: !!l.ev }); x += l.w + gap; });
  return { pecas, largura: x - gap, h: altura };
}
const svgPecas = (pecas, w, h, cor, extra = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f(w)} ${f(h)}" width="${f(w)}" height="${f(h)}"${extra}>${pecas.map((p) => `<path fill="${cor}"${p.ev ? ' fill-rule="evenodd"' : ''} d="${p.d}"/>`).join('')}</svg>`;

module.exports = { OPCOES, palavra, frase, losango, contorno, mover, escalar, svgPecas, letrasRetas, letrasRedondas, f };
