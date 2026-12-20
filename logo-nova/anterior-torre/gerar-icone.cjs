// ÍCONE GMMF: torre isométrica. Parede esquerda: G (em cima) e M (embaixo).
// Parede direita: M (em cima) e F (embaixo). Topo fechado. Lê-se G M / M F.
// As letras são desenhadas planas numa célula 44x44 (traço T) e depois
// projetadas nas faces com perspectiva isométrica de 30°.
// Uso: node gerar-icone.cjs  -> gera os SVGs nesta pasta.
const fs = require('fs');
const SAIDA = __dirname + '/';

function letrasPlanas(T) {
  const a = T, b = 44 - T, m1 = 22 - T / 2, m2 = 22 + T / 2;
  const G = [[0, 0], [44, 0], [44, a], [a, a], [a, b], [b, b], [b, m2], [22, m2], [22, m1], [44, m1], [44, 44], [0, 44]];
  const F = [[0, 0], [44, 0], [44, a], [a, a], [a, m1], [36, m1], [36, m2], [a, m2], [a, 44], [0, 44]];
  const fundo = 15, incl = fundo / (22 - a), desloc = T * Math.hypot(1, incl);
  const M = [[0, 44], [0, 0], [a, 0], [22, fundo], [b, 0], [44, 0], [44, 44], [b, 44], [b, desloc], [22, fundo + desloc], [a, desloc], [a, 44]];
  const Q = [[0, 0], [44, 0], [44, 44], [0, 44]];
  return { G, F, M, Q };
}

const R = 50, k = R * Math.sqrt(3) / 2;
const L = [-k, -R / 2], D = [k, -R / 2];

function projetar(face, dims, celula, p, folga) {
  const c = 44 + 2 * folga;
  const u = (p[0] + folga) / c, v = (p[1] + folga) / c;
  const [i, r] = celula;
  if (face === 'esq') { const t = dims.a - i - u; return [L[0] * t, L[1] * t + R * (r + v)]; }
  if (face === 'dir') { const t = i + u; return [D[0] * t, D[1] * t + R * (r + v)]; }
  const al = dims.a - i - u, be = r + v;
  return [L[0] * al + D[0] * be, L[1] * al + D[1] * be];
}

function desenho(itens, dims, T = 10, folga = 2) {
  const lt = letrasPlanas(T);
  const pts = [];
  const d = itens.map(([face, letra, celula]) => {
    const pp = lt[letra].map((p) => projetar(face, dims, celula, p, folga));
    pts.push(...pp);
    return 'M' + pp.map((q) => q.map((n) => Math.round(n * 100) / 100).join(' ')).join('L') + 'Z';
  }).join('');
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const minx = Math.min(...xs), maxx = Math.max(...xs), miny = Math.min(...ys), maxy = Math.max(...ys);
  const lado = Math.round(Math.max(maxx - minx, maxy - miny) + 8);
  const cx = (minx + maxx) / 2, cy = (miny + maxy) / 2;
  const vb = [cx - lado / 2, cy - lado / 2, lado, lado].map((n) => Math.round(n * 100) / 100).join(' ');
  return { d, vb, lado, cx, cy };
}

const TORRE = [['esq', 'G', [0, 0]], ['dir', 'M', [0, 0]], ['esq', 'M', [0, 1]], ['dir', 'F', [0, 1]], ['topo', 'Q', [0, 0]]];
const principal = desenho(TORRE, { a: 1, b: 1 }, 10, 2);
const pequeno = desenho(TORRE, { a: 1, b: 1 }, 12, 2.6); // traço mais grosso para 16 a 24px

const svg = (x, cor) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x.vb}"><path fill="${cor}" d="${x.d}"/></svg>\n`;
const app = (x) => { const e = 512 * 0.62 / x.lado; return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" fill="#0b0b0b"/><g transform="translate(256 256) scale(${e.toFixed(4)}) translate(${(-x.cx).toFixed(2)} ${(-x.cy).toFixed(2)})"><path fill="#fff" d="${x.d}"/></g></svg>\n`; };

if (require.main === module) {
  fs.writeFileSync(SAIDA + 'gmmf-icone-preto.svg', svg(principal, '#0b0b0b'));
  fs.writeFileSync(SAIDA + 'gmmf-icone-branco.svg', svg(principal, '#ffffff'));
  fs.writeFileSync(SAIDA + 'gmmf-icone-app.svg', app(principal));
  fs.writeFileSync(SAIDA + 'gmmf-icone-pequeno.svg', svg(pequeno, '#0b0b0b'));
  console.log('ok');
}
module.exports = { principal, pequeno, desenho, R, k };
