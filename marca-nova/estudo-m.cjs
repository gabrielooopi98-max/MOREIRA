// Estudo de evolução do m do ícone mora (bloco com duas portas)
const fs = require('fs');
const f = (n) => Math.round(n * 100) / 100;
const poli = (pp) => 'M' + pp.map((p) => p.map(f).join(' ')).join('L') + 'Z';
const ret = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
const S = 100;

// portas retas (atual), com parâmetros
function reto({ T = 17, V = 24, meio = T, mac = 7, macY = 57, folha = false, janelas = false } = {}) {
  const a1 = T, b1 = S / 2 - meio / 2, a2 = S / 2 + meio / 2, b2 = S - T;
  let d = poli([[0, S], [0, 0], [S, 0], [S, S], [b2, S], [b2, V], [a2, V], [a2, S], [b1, S], [b1, V], [a1, V], [a1, S]]);
  if (mac) d += poli(ret(a2 + 5, macY, mac, mac));
  if (folha) { const w = (b2 - a2) * 0.55; d += poli([[b2, V], [b2, S], [b2 - w, S - 7], [b2 - w, V + 7]]); }
  if (janelas) { const j = 9; d += poli(ret((a1 + b1) / 2 - j / 2, (V - j) / 2, j, j)) + poli(ret((a2 + b2) / 2 - j / 2, (V - j) / 2, j, j)); }
  return { d, regra: janelas ? 'evenodd' : 'nonzero' };
}
// portas em arco (o m minúsculo tem dois arcos: são duas portas)
function arco({ T = 17, V = 22, meio = T, mac = 7, macY = 60, folha = false, cantos = 0 } = {}) {
  const a1 = T, b1 = S / 2 - meio / 2, a2 = S / 2 + meio / 2, b2 = S - T, r = (b1 - a1) / 2;
  const topo = cantos ? `M0 ${S}L0 ${cantos}A${cantos} ${cantos} 0 0 1 ${cantos} 0L${S - cantos} 0A${cantos} ${cantos} 0 0 1 ${S} ${cantos}` : `M0 ${S}L0 0L${S} 0`;
  let d = `${topo}L${S} ${S}L${f(b2)} ${S}L${f(b2)} ${f(V + r)}A${f(r)} ${f(r)} 0 0 0 ${f(a2)} ${f(V + r)}L${f(a2)} ${S}L${f(b1)} ${S}L${f(b1)} ${f(V + r)}A${f(r)} ${f(r)} 0 0 0 ${f(a1)} ${f(V + r)}L${f(a1)} ${S}Z`;
  if (mac) d += poli(ret(a2 + 5, macY, mac, mac));
  if (folha) { const w = (b2 - a2) * 0.55; d += poli([[b2, V + r], [b2, S], [b2 - w, S - 7], [b2 - w, V + r + 5]]); }
  return { d, regra: 'nonzero' };
}
// bloco com volume: frente + topo + lateral, separados por um vão
function volume({ arcos = false, op = {} } = {}) {
  const p = 15, g = 3, L = S - p; // frente: 0..L, p..S
  const e = L / S;
  const frente = arcos ? arco({ mac: 7, ...op }) : reto({});
  const topo = poli([[g, p - g], [p + g / 2, 0], [S, 0], [L + g / 2 + 0.6, p - g]]);
  const lado = poli([[L + g, p + g / 2 - 0.4], [S, g + 0.6], [S, L + g], [L + g, S - g / 2 + 0.4]]);
  return { d: topo + lado, regra: 'nonzero', frente: { d: frente.d, t: `translate(0 ${p}) scale(${f(e)})` } };
}
// cantos de cima arredondados
const V = {
  'Atual': reto(),
  '1 · Portas em arco': arco(),
  '2 · Arco + porta aberta': arco({ mac: 0, folha: true }),
  '3 · Porta aberta (reta)': reto({ mac: 0, folha: true }),
  '4 · Arco, telhado arredondado': arco({ cantos: 16 }),
  '5 · Bloco com volume': volume(),
  '6 · Volume + arcos': volume({ arcos: true }),
  '7 · Janelas-pixel': reto({ V: 32, mac: 0, janelas: true }),
  '8 · Proporção mais leve': reto({ T: 14, V: 22, meio: 12 }),
};
const ic = (v, cor, w) => `<svg viewBox="-6 -6 112 112" width="${w}" height="${w}">${v.frente ? `<path fill="${cor}" d="${v.frente.d}" transform="${v.frente.t}"/>` : ''}<path fill="${cor}" fill-rule="${v.regra}" d="${v.d}"/></svg>`;
module.exports = { V, ic, reto, arco, volume };
if (require.main === module) {
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{margin:0;padding:24px;background:#f5f5f5;font-family:system-ui}.g{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}.c{display:grid;place-items:center;background:#0b0b0b;padding:18px}.b{background:#fff;border:1px solid #ddd}h3{margin:0 0 8px;font-size:15px}.p{display:flex;gap:10px;align-items:center;margin-top:8px}</style></head><body><div class="g">
${Object.entries(V).map(([n, v]) => `<div><h3>${n}</h3><div class="c">${ic(v, '#fff', 260)}</div><div class="p"><div class="c" style="padding:8px">${ic(v, '#fff', 48)}</div><div class="c" style="padding:8px">${ic(v, '#fff', 24)}</div><div class="c b" style="padding:8px">${ic(v, '#0b0b0b', 48)}</div><div class="c b" style="padding:8px">${ic(v, '#0b0b0b', 18)}</div></div></div>`).join('')}</div></body></html>`;
  fs.writeFileSync(__dirname + '/estudo-m.html', html); console.log('ok');
}
