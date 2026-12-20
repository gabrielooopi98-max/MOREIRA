// Direções de M para a mora (estudo amplo)
const fs = require('fs');
const f = (n) => Math.round(n * 100) / 100;
const pts = (pp) => pp.map((p) => p.map(f).join(' ')).join('L');
const poli = (pp) => 'M' + pts(pp) + 'Z';
const R = 50, k = R * Math.sqrt(3) / 2;
const P3 = (x, y, z) => [-k * x + k * y, -R / 2 * x - R / 2 * y + R * z];
const caixa = (lista) => { const xs = lista.map((p) => p[0]), ys = lista.map((p) => p[1]); return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; };
const vbQuadrado = ([x0, y0, x1, y1], pad = 6) => { const w = x1 - x0, h = y1 - y0, l = Math.max(w, h) + 2 * pad; return [x0 - (l - w) / 2, y0 - (l - h) / 2, l, l].map(f).join(' '); };
const dentro = (pt, pp) => { let c = false; for (let i = 0, j = pp.length - 1; i < pp.length; j = i++) { const [xi, yi] = pp[i], [xj, yj] = pp[j]; if ((yi > pt[1]) !== (yj > pt[1]) && pt[0] < (xj - xi) * (pt[1] - yi) / (yj - yi) + xi) c = !c; } return c; };

// 1 · CUBO: as paredes do cubo desenham o M; a tampa é o pixel
function cubo({ A = 1, B = 1, H = 1.2, t = 0.3, g = 0.075 } = {}) {
  const m = [[A, 0, H], [A, 0, 0], [0, 0, 0], [0, B, 0], [0, B, H], [0, B - t, H], [0, B - t, t], [0, 0, t], [A - t, 0, t], [A - t, 0, H]].map((p) => P3(...p));
  const tampa = [[g, g, 0], [A, g, 0], [A, B, 0], [g, B, 0]].map((p) => P3(...p));
  return { svg: (c) => `<path fill="${c}" d="${poli(m)}${poli(tampa)}"/>`, cx: caixa([...m, ...tampa]) };
}

// 2 · BLOCO: M sólido em perspectiva (extrudado), faces separadas por linhas finas
function mPlano(W, H, T) { const c = W / 2, v = T * Math.SQRT2; return [[0, H], [0, 0], [T, 0], [c, c - T], [W - T, 0], [W, 0], [W, H], [W - T, H], [W - T, v], [c, c - T + v], [T, v], [T, H]]; }
function bloco({ W = 64, H = 58, T = 16, D = 0.42, u = 48, linha = 2.4 } = {}) {
  const L = mPlano(W, H, T);
  const X = (p) => (W - p[0]) / u, Z = (p) => p[1] / u;
  const faces = [];
  for (let i = 0; i < L.length; i++) {
    const p = L[i], q = L[(i + 1) % L.length];
    const dx = q[0] - p[0], dy = q[1] - p[1], len = Math.hypot(dx, dy);
    let n = [dy / len, -dx / len]; const mid = [(p[0] + q[0]) / 2 + n[0] * 0.01, (p[1] + q[1]) / 2 + n[1] * 0.01];
    if (dentro(mid, L)) n = [-n[0], -n[1]];
    if (n[1] < n[0] - 1e-9) { // visível: o normal aponta para cima ou para a frente
      const q3 = [[X(p), 0, Z(p)], [X(q), 0, Z(q)], [X(q), D, Z(q)], [X(p), D, Z(p)]];
      const prof = q3.reduce((s, a) => s + a[0] + a[1] + a[2], 0) / 4;
      faces.push({ pp: q3.map((a) => P3(...a)), prof });
    }
  }
  faces.sort((a, b) => b.prof - a.prof);
  const frente = L.map((p) => P3(X(p), 0, Z(p)));
  const todas = [...faces.map((x) => x.pp), frente];
  return { svg: (c, fundo) => todas.map((pp) => `<path fill="${c}" stroke="${fundo}" stroke-width="${linha}" stroke-linejoin="miter" d="${poli(pp)}"/>`).join(''), cx: caixa(todas.flat()), pad: 8 };
}

// 3 · FIO DE SEDA: um fio só desenha o M, indo e voltando três vezes (como fio enrolado)
function deslocar(linha, d) { // paralela a uma polilinha, com cantos em quina viva
  const segs = []; for (let i = 0; i < linha.length - 1; i++) { const [a, b] = [linha[i], linha[i + 1]]; const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); const n = [dy / l, -dx / l]; segs.push([[a[0] + n[0] * d, a[1] + n[1] * d], [b[0] + n[0] * d, b[1] + n[1] * d]]); }
  const cruz = (s1, s2) => { const [p, p2] = s1, [q, q2] = s2; const r = [p2[0] - p[0], p2[1] - p[1]], s = [q2[0] - q[0], q2[1] - q[1]]; const den = r[0] * s[1] - r[1] * s[0]; const t = ((q[0] - p[0]) * s[1] - (q[1] - p[1]) * s[0]) / den; return [p[0] + r[0] * t, p[1] + r[1] * t]; };
  const out = [segs[0][0]]; for (let i = 0; i < segs.length - 1; i++) out.push(cruz(segs[i], segs[i + 1])); out.push(segs[segs.length - 1][1]); return out;
}
function fio({ W = 92, H = 76, l = 5.4, e = 4.2 } = {}) {
  const c = W / 2, fundo = c * 0.86;
  const base = [[0, H], [0, 0], [c, fundo], [W, 0], [W, H]];
  const d = l + e; // distância entre os fios
  // deslocar() usa o normal à esquerda de quem anda pela linha (em tela, y para baixo): positivo = lado de fora do M
  const fora = deslocar(base, -d), meio = base, dentroL = deslocar(base, d);
  const ult = (a) => a[a.length - 1];
  const arco = (a, b) => { const r = Math.hypot(b[0] - a[0], b[1] - a[1]) / 2; return `A${f(r)} ${f(r)} 0 0 ${a[0] < b[0] ? 0 : 1} ${f(b[0])} ${f(b[1])}`; };
  // começa no fio de dentro (pé esquerdo), vai até o pé direito, volta pelo do meio, e sai pelo de fora
  const caminho = `M${pts(dentroL)}${arco(ult(dentroL), ult(meio))}L${pts(meio.slice().reverse())}${arco(meio[0], fora[0])}L${pts(fora)}`;
  return { svg: (cor) => `<path fill="none" stroke="${cor}" stroke-width="${l}" stroke-linejoin="miter" stroke-miterlimit="12" d="${caminho}"/>`, cx: caixa([...fora, ...dentroL, [0, H + d], [W, H + d]]), pad: 10 };
}

// 4 · PIXEL NO CORAÇÃO: M firme com o pixel (girado) encaixado no V
function pixelV({ W = 100, H = 80, T = 22, g = 3.4 } = {}) {
  const c = W / 2, m = mPlano(W, H, T);
  const h = (c - T - g * Math.SQRT2) / 2;
  const dia = [[c, 0], [c + h, h], [c, 2 * h], [c - h, h]];
  return { svg: (cor) => `<path fill="${cor}" d="${poli(m)}${poli(dia)}"/>`, cx: caixa([...m, ...dia]) };
}

// 5 · BLOCOS: o M montado com pequenos cubos, peça por peça
function voxels({ linha = 2 } = {}) {
  const mapa = ['X...X', 'XX.XX', 'X.X.X', 'X...X', 'X...X'];
  const cubos = []; mapa.forEach((lin, r) => [...lin].forEach((ch, col) => { if (ch === 'X') cubos.push([4 - col, r]); }));
  cubos.sort((a, b) => (b[0] + b[1]) - (a[0] + a[1]));
  const faces = [];
  for (const [x, z] of cubos) {
    faces.push([[x, 0, z], [x + 1, 0, z], [x + 1, 1, z], [x, 1, z]].map((p) => P3(...p))); // topo
    faces.push([[x, 0, z], [x + 1, 0, z], [x + 1, 0, z + 1], [x, 0, z + 1]].map((p) => P3(...p))); // frente esquerda
    faces.push([[x, 0, z], [x, 1, z], [x, 1, z + 1], [x, 0, z + 1]].map((p) => P3(...p))); // frente direita
  }
  return { svg: (c, fundo) => faces.map((pp) => `<path fill="${c}" stroke="${fundo}" stroke-width="${linha}" stroke-linejoin="round" d="${poli(pp)}"/>`).join(''), cx: caixa(faces.flat()), pad: 8 };
}

const D = {
  cubo: { t: 'O cubo', f: cubo }, bloco: { t: 'O bloco', f: bloco }, fio: { t: 'O fio de seda', f: fio },
  pixel: { t: 'O pixel no coração', f: pixelV }, voxels: { t: 'Peça por peça', f: voxels },
};
const ic = (d, cor, fundo, tam, op = {}) => { const x = d.f(op); return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vbQuadrado(x.cx, x.pad ?? 6)}" width="${tam}" height="${tam}">${x.svg(cor, fundo)}</svg>`; };
module.exports = { D, ic, cubo, bloco, fio, pixelV, voxels, P3, vbQuadrado };
if (require.main === module) {
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{margin:0;padding:24px;background:#f5f5f5;font-family:system-ui}.g{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}.c{display:grid;place-items:center;background:#0b0b0b;padding:16px}.b{background:#fff;border:1px solid #ddd}h3{margin:0 0 8px;font-size:15px}.p{display:flex;gap:10px;align-items:center;margin-top:8px}</style></head><body><div class="g">
${Object.entries(D).map(([n, d]) => `<div><h3>${d.t}</h3><div class="c">${ic(d, '#fff', '#0b0b0b', 300)}</div><div class="p"><div class="c" style="padding:8px">${ic(d, '#fff', '#0b0b0b', 48)}</div><div class="c" style="padding:8px">${ic(d, '#fff', '#0b0b0b', 24)}</div><div class="c b" style="padding:8px">${ic(d, '#0b0b0b', '#fff', 48)}</div><div class="c b" style="padding:8px">${ic(d, '#0b0b0b', '#fff', 20)}</div></div></div>`).join('')}</div></body></html>`;
  fs.writeFileSync(__dirname + '/direcoes.html', html); console.log('ok');
}
