// mora · o M com asas
// O pixel continua no coração do M, e as duas metades viram asas:
// Gabriel é o anjo mensageiro, e "anjo" vem do grego ángelos, mensageiro.
//   - braços a 45° (mesmo ângulo das trilhas do banner do site)
//   - ombro de fora = quarto de círculo com raio igual à largura da haste
//   - pés cortados a 45°, em ângulo reto com o próprio braço (como penas)
//   - fundo do V na mesma linha onde as hastes terminam (y = H - T)
//   - pixel = quadrado girado, a um vão constante dos braços, ponta de cima na altura dos ombros
// Uso: node m-anjo.cjs   (grava os SVG desta pasta)
const fs = require('fs');
const f = (n) => Math.round(n * 100) / 100;
const S2 = Math.SQRT2;
const PADRAO = { W: 104, H: 80, T: 21, g: 4 };

function mAsas(p = {}, { ombro = true, pes = true } = {}) {
  const { W, H, T, g } = { ...PADRAO, ...p };
  const c = W / 2, va = H - c, Ta = va / S2, r = T;
  let d = `M0 ${f(H)}`;
  d += ombro ? `L0 ${f(r)}A${f(r)} ${f(r)} 0 0 1 ${f(T)} 0` : `L0 0L${f(T)} 0`;
  d += `L${f(c)} ${f(c - T)}L${f(W - T)} 0`;
  d += ombro ? `A${f(r)} ${f(r)} 0 0 1 ${f(W)} ${f(r)}` : `L${f(W)} 0`;
  d += `L${f(W)} ${f(H)}`;
  d += pes ? `L${f(W - T)} ${f(H - T)}` : `L${f(W - T)} ${f(H)}`;
  d += `L${f(W - T)} ${f(va)}L${f(c)} ${f(c - T + va)}L${f(T)} ${f(va)}`;
  d += pes ? `L${f(T)} ${f(H - T)}Z` : `L${f(T)} ${f(H)}Z`;
  const yb = c - T - g * S2, h = yb / 2; // vértice de baixo do pixel; a ponta de cima fica em y = 0
  const pixel = `M${f(c)} 0L${f(c + h)} ${f(h)}L${f(c)} ${f(yb)}L${f(c - h)} ${f(h)}Z`;
  return { d: d + pixel, W, H, T, Ta, va, c, r, g, yb, h, caixa: [0, 0, W, H], aureola: null };
}

// variação: auréola sobre o pixel (anel elíptico)
function comAureola(m, { rx = 18, ry = 5.6, e = 4.4, folga = 4.6 } = {}) {
  const cy = -(folga + ry), ix = rx - e, iy = ry - e * (ry / rx) * 1.7;
  const el = (a, b) => `M${f(m.c - a)} ${f(cy)}A${f(a)} ${f(b)} 0 1 0 ${f(m.c + a)} ${f(cy)}A${f(a)} ${f(b)} 0 1 0 ${f(m.c - a)} ${f(cy)}Z`;
  return { ...m, aureola: el(rx, ry) + el(ix, iy), caixa: [0, cy - ry, m.W, m.H] };
}

const caminhos = (m, cor) => `<path fill="${cor}" d="${m.d}"/>${m.aureola ? `<path fill="${cor}" fill-rule="evenodd" d="${m.aureola}"/>` : ''}`;
// SVG com caixa justa (pad em volta) ou quadrada (para ícone de app, favicon, avatar)
function svg(m, cor, { tam = null, pad = 0, quadrado = false, fundo = null, raio = 0 } = {}) {
  let [x0, y0, x1, y1] = m.caixa; let w = x1 - x0, h = y1 - y0;
  if (quadrado) { const l = Math.max(w, h); x0 -= (l - w) / 2; y0 -= (l - h) / 2; w = h = l; }
  const vb = [x0 - pad, y0 - pad, w + 2 * pad, h + 2 * pad].map(f);
  const dim = tam ? (quadrado ? ` width="${tam}" height="${tam}"` : ` height="${tam}" width="${f(tam * vb[2] / vb[3])}"`) : ` width="${vb[2]}" height="${vb[3]}"`;
  const bg = fundo ? `<rect x="${vb[0]}" y="${vb[1]}" width="${vb[2]}" height="${vb[3]}" rx="${f(vb[2] * raio)}" fill="${fundo}"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.join(' ')}"${dim}>${bg}${caminhos(m, cor)}</svg>`;
}

module.exports = { PADRAO, mAsas, comAureola, svg, caminhos, f, S2 };
if (require.main === module) {
  const m = mAsas(), a = comAureola(mAsas());
  const out = {
    'm-asas-preto.svg': svg(m, '#0b0b0b'), 'm-asas-branco.svg': svg(m, '#ffffff'),
    'm-asas-app.svg': svg(m, '#ffffff', { quadrado: true, pad: 46, fundo: '#0b0b0b', raio: 0.22 }),
    'm-asas-aureola-preto.svg': svg(a, '#0b0b0b'), 'm-asas-aureola-branco.svg': svg(a, '#ffffff'),
  };
  for (const [n, s] of Object.entries(out)) fs.writeFileSync(__dirname + '/' + n, s + '\n');
  console.log('ok', Object.keys(out).join(', '), '| Ta', f(m.Ta), 'pixel', f(2 * m.h));
}
