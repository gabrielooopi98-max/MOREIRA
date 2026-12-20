// O M de circuito: hastes e V a 45° (como as trilhas do banner), nasce de um ponto vazio e termina no pixel aceso.
const fs = require('fs');
const f = (n) => Math.round(n * 100) / 100;
const poli = (pp) => 'M' + pp.map((p) => p.map(f).join(' ')).join('L') + 'Z';
const R2 = Math.SQRT2;
function mPoli(W, s, Hb, prof = 1) {
  const c = W / 2, v = s * R2, d = (c - s) * prof; // prof < 1: V mais raso (diagonais mais deitadas)
  return [[0, Hb], [0, 0], [s, 0], [c, d], [W - s, 0], [W, 0], [W, Hb], [W - s, Hb], [W - s, v * (d / (c - s)) ** 0 * 1], [c, d + v], [s, v], [s, Hb]];
}
// retorna { pecas: [{tipo,..}], caixa }
function circuitoM({ W = 100, s = 15, Hb = 64, no = 1.6, anelE = 0.44, gap = 0 } = {}) {
  const q = s * no, R = q / 2, e = s * anelE, base = Hb + q + gap;
  const m = poli(mPoli(W, s, Hb + gap + 0.6));
  return {
    d: m + poli([[W - s / 2 - q / 2, Hb + gap], [W - s / 2 + q / 2, Hb + gap], [W - s / 2 + q / 2, base], [W - s / 2 - q / 2, base]]),
    anel: { cx: s / 2, cy: Hb + gap + R, r: R - e / 2, e },
    caixa: [Math.min(0, s / 2 - R), 0, Math.max(W, W - s / 2 + q / 2), base],
  };
}
function svgCircuito(o, cor, { pad = 0, tam } = {}) {
  const x = circuitoM(o); const [x0, y0, x1, y1] = x.caixa; const w = x1 - x0, h = y1 - y0, l = Math.max(w, h) + pad * 2;
  const vb = [x0 - (l - w) / 2, y0 - (l - h) / 2, l, l].map(f).join(' ');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}"${tam ? ` width="${tam}" height="${tam}"` : ''}><path fill="${cor}" d="${x.d}"/><circle cx="${f(x.anel.cx)}" cy="${f(x.anel.cy)}" r="${f(x.anel.r)}" fill="none" stroke="${cor}" stroke-width="${f(x.anel.e)}"/></svg>`;
}
module.exports = { circuitoM, svgCircuito, mPoli };
if (require.main === module) {
  const V = {
    'C1 · traço 15': {}, 'C2 · traço 13': { s: 13 }, 'C3 · traço 17': { s: 17, Hb: 62 },
    'C4 · nós menores': { no: 1.4 }, 'C5 · nós maiores': { no: 1.85, anelE: 0.4 }, 'C6 · hastes mais curtas': { Hb: 54 },
  };
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{margin:0;padding:24px;background:#f5f5f5;font-family:system-ui}.g{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}.c{display:grid;place-items:center;background:#0b0b0b;padding:22px}.b{background:#fff;border:1px solid #ddd}h3{margin:0 0 8px;font-size:15px}.p{display:flex;gap:10px;align-items:center;margin-top:8px}</style></head><body><div class="g">
${Object.entries(V).map(([n, o]) => `<div><h3>${n}</h3><div class="c">${svgCircuito(o, '#fff', { pad: 6, tam: 260 })}</div><div class="p"><div class="c" style="padding:8px">${svgCircuito(o, '#fff', { pad: 4, tam: 48 })}</div><div class="c" style="padding:8px">${svgCircuito(o, '#fff', { pad: 4, tam: 24 })}</div><div class="c b" style="padding:8px">${svgCircuito(o, '#0b0b0b', { pad: 4, tam: 48 })}</div><div class="c b" style="padding:8px">${svgCircuito(o, '#0b0b0b', { pad: 4, tam: 18 })}</div></div></div>`).join('')}</div></body></html>`;
  fs.writeFileSync(__dirname + '/circuito-m.html', html); console.log('ok');
}
