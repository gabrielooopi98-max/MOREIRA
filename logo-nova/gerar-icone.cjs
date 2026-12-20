// ÍCONE GMMF: bloco isométrico com as quatro letras da marca.
//   Face esquerda: G
//   Face direita: MM (os dois M, logo depois do G: lê-se G MM de frente)
//   Topo: F do lado direito, virado para a esquerda (haste junto da quina
//   direita, barras apontando para a esquerda)
// O pé da haste do F desce pela quina da frente e entra na ponta da barra de
// cima do G, ligando as letras.
// No espaço aberto do F, no topo, fica o "pixel": o quadradinho preto que a
// marca usa no site (circuitos do banner, listas e rótulos).
// As letras são desenhadas planas (altura 44, traço T) e depois projetadas nas
// faces com perspectiva isométrica de 30°. O bloco tem 1,2 x 1,5 x 1 de proporção
// para os dois M caberem lado a lado na face direita sem apertar.
// Uso: node gerar-icone.cjs  -> gera os SVGs nesta pasta.
const fs = require('fs');
const SAIDA = __dirname + '/';
const A = 1.2, B = 1.5; // largura da face esquerda (G) e da face direita (MM), em módulos

function letras(T) {
  const m1 = 22 - T / 2, m2 = 22 + T / 2;
  const G = (W) => { const c = W / 2; return [[0, 0], [W, 0], [W, T], [T, T], [T, 44 - T], [W - T, 44 - T], [W - T, m2], [c, m2], [c, m1], [W, m1], [W, 44], [0, 44]]; };
  // F: altura H (no topo ele ocupa toda a profundidade da face)
  // F: as duas barras vão até a borda da face (para dobrar a quina e encontrar o MM)
  const F = (W, H) => { const f1 = H / 2 - T / 2, f2 = H / 2 + T / 2; return [[0, 0], [W, 0], [W, T], [T, T], [T, f1], [W, f1], [W, f2], [T, f2], [T, H], [0, H]]; };
  // MM: largura W e altura H; o V desce 17/44 da altura
  const MM = (W, H) => {
    const fundo = 17 * H / 44;
    const s2 = (W - T) / 2, s3 = W - T, c1 = (T + s2) / 2, c2 = (s2 + T + s3) / 2;
    const d = T * Math.hypot(1, fundo / (c1 - T)); // faixa do V com a mesma espessura T
    return [[0, H], [0, 0], [T, 0], [c1, fundo], [s2, 0], [s2 + T, 0], [c2, fundo], [s3, 0], [W, 0], [W, H], [s3, H], [s3, d], [c2, fundo + d], [s2 + T, d], [s2 + T, H], [s2, H], [s2, d], [c1, fundo + d], [T, d], [T, H]];
  };
  return { G, F, MM };
}

const R = 50, k = R * Math.sqrt(3) / 2;
// x: para o fundo à esquerda, y: para o fundo à direita, zd: para baixo (em módulos)
const P3 = (x, y, zd) => [-k * x + k * y, -R / 2 * x - R / 2 * y + R * zd];

function desenho(T = 11, folga = 2.8) {
  const u = 48, L = letras(T);
  const esq = (p) => P3(A - (p[0] + folga) / u, 0, (p[1] + folga) / u);
  const dir = (p) => P3(0, (p[0] + folga) / u, (p[1] + folga) / u);
  const Wa = A * u - 2 * folga, Wb = B * u - 2 * folga, Ht = B * u - 2 * folga;
  // F no topo, espelhado: haste junto da quina da direita, barras para a esquerda
  const topo = (p) => P3((p[0] + folga) / u, (Ht - p[1] + folga) / u, 0);
  // Peças: as três letras e a dobra (uma peça só, que passa pela quina e entra
  // um pouco nas duas letras, para não deixar fresta)
  const g = folga / u, t = T / u, sob = 0.5 / u;
  const dobra = (pontos3d) => pontos3d.map(([x, y, z]) => P3(x, y, z));
  const pecas = [
    L.G(Wa).map(esq), L.MM(Wb, 44).map(dir), L.F(Wa, Ht).map(topo),
    dobra([[g, g + sob, 0], [g + t, g + sob, 0], [g + t, 0, 0], [g + t, 0, g + sob], [g, 0, g + sob], [g, 0, 0]]), // pé da haste do F -> barra de cima do G
  ];
  // pixel no meio do espaço aberto do F (lado = 1,4 traço)
  const vx0 = 3 * g + t, vx1 = A - g, vy0 = g, vy1 = B / 2 - t / 2 - 2 * g;
  const pcx = (vx0 + vx1) / 2, pcy = (vy0 + vy1) / 2, h = t * 0.7;
  pecas.push(dobra([[pcx - h, pcy - h, 0], [pcx + h, pcy - h, 0], [pcx + h, pcy + h, 0], [pcx - h, pcy + h, 0]]));
  // todas as peças no mesmo sentido, para a soma das formas preencher sem buracos
  const area = (pp) => pp.reduce((s, p, i) => { const q = pp[(i + 1) % pp.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0);
  const sentido = Math.sign(area(pecas[0]));
  const pts = [];
  const d = pecas.map((pp) => { if (Math.sign(area(pp)) !== sentido) pp = pp.slice().reverse(); pts.push(...pp); return 'M' + pp.map((q) => q.map((n) => Math.round(n * 100) / 100).join(' ')).join('L') + 'Z'; }).join('');
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const minx = Math.min(...xs), maxx = Math.max(...xs), miny = Math.min(...ys), maxy = Math.max(...ys);
  const lado = Math.round(Math.max(maxx - minx, maxy - miny) + 8);
  const cx = (minx + maxx) / 2, cy = (miny + maxy) / 2;
  const vb = [cx - lado / 2, cy - lado / 2, lado, lado].map((n) => Math.round(n * 100) / 100).join(' ');
  return { d, vb, lado, cx, cy };
}

const principal = desenho(11, 2.8);
const pequeno = desenho(13, 3.4); // traço mais grosso para 16 a 24px

const svg = (x, cor) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x.vb}"><path fill="${cor}" d="${x.d}"/></svg>\n`;
const app = (x) => { const e = 512 * 0.66 / x.lado; return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" fill="#0b0b0b"/><g transform="translate(256 256) scale(${e.toFixed(4)}) translate(${(-x.cx).toFixed(2)} ${(-x.cy).toFixed(2)})"><path fill="#fff" d="${x.d}"/></g></svg>\n`; };

if (require.main === module) {
  fs.writeFileSync(SAIDA + 'gmmf-icone-preto.svg', svg(principal, '#0b0b0b'));
  fs.writeFileSync(SAIDA + 'gmmf-icone-branco.svg', svg(principal, '#ffffff'));
  fs.writeFileSync(SAIDA + 'gmmf-icone-app.svg', app(principal));
  fs.writeFileSync(SAIDA + 'gmmf-icone-pequeno.svg', svg(pequeno, '#0b0b0b'));
  console.log('ok');
}
module.exports = { principal, pequeno, R, k, A, B };
