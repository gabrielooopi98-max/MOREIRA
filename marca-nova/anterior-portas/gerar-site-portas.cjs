// Arquivos da marca mora usados no site (em branco, para os fundos pretos):
//   imagens/mora-icone.svg          ícone (cabeçalho, cartão e marca-d'água)
//   imagens/mora-logo.svg           ícone + mora.        (banner: o "desenvolvimento web" já está acima)
//   imagens/mora-logo-completo.svg  ícone + mora. + DESENVOLVIMENTO WEB (verso do cartão e rodapé)
// O ícone tem 85 de altura para 60 da altura das letras do nome.
// Uso: node gerar-site.cjs
const fs = require('fs');
const IMG = __dirname + '/../imagens/';
const r2 = (n) => Math.round(n * 100) / 100;
const sub = (pp) => 'M' + pp.map((p) => p.map(r2).join(' ')).join('L') + 'Z';
const ret = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
const ajustar = (polys, e, dx, dy) => polys.map((pp) => pp.map(([x, y]) => [x * e + dx, y * e + dy]));

// ---- nome "mora." (mesmas letras da apresentação) ----
function nome() {
  const H = 60, T = 12, e = 9, out = []; let x = 0;
  const add = (polys, furo, w) => { out.push({ polys: polys.map((pp) => pp.map(([a, b]) => [a + x, b])), furo }); };
  const W1 = 76, c = W1 / 2;
  add([[[0, H], [0, 0], [W1, 0], [W1, H], [W1 - T, H], [W1 - T, T], [c + T / 2, T], [c + T / 2, H], [c - T / 2, H], [c - T / 2, T], [T, T], [T, H]]], false); x += W1 + e;
  add([ret(0, 0, 60, H), ret(T, T, 60 - 2 * T, H - 2 * T)], true); x += 60 + e;
  add([[[0, H], [0, 0], [38, 0], [38, T], [T, T], [T, H]]], false); x += 38 + e;
  const W4 = 56, b = 24;
  add([[[0, 0], [W4, 0], [W4, H], [0, H], [0, b], [W4 - T, b], [W4 - T, T], [0, T]], ret(T, b + T, W4 - 2 * T, H - b - 2 * T)], true); x += W4 + e;
  add([ret(2, H - T, T, T)], false);
  return { pecas: out, largura: x + 2 + T, H };
}

// ---- DESENVOLVIMENTO WEB: maiúsculas retas, traço fino, bem espaçadas ----
function letra(ch, h, s) {
  const w = 8.6, m1 = (h - s) / 2, m2 = (h + s) / 2, c = 2.4;
  switch (ch) {
    case 'D': return { w, polys: [[[0, 0], [w - c, 0], [w, c], [w, h - c], [w - c, h], [0, h]], ret(s, s, w - 2 * s, h - 2 * s)], furo: true };
    case 'E': return { w: w - 0.6, polys: [[[0, 0], [w - 0.6, 0], [w - 0.6, s], [s, s], [s, m1], [w - 1.6, m1], [w - 1.6, m2], [s, m2], [s, h - s], [w - 0.6, h - s], [w - 0.6, h], [0, h]]] };
    case 'S': return { w, polys: [[[0, 0], [w, 0], [w, s], [s, s], [s, m1], [w, m1], [w, h], [0, h], [0, h - s], [w - s, h - s], [w - s, m2], [0, m2]]] };
    case 'N': { const d = 3.4; return { w, polys: [[[0, 0], [s + 0.5, 0], [w - s, h - d], [w - s, 0], [w, 0], [w, h], [w - s - 0.5, h], [s, d], [s, h], [0, h]]] }; }
    case 'V': return { w: w + 0.6, polys: [[[0, 0], [s + 0.2, 0], [(w + 0.6) / 2, h - 3], [w + 0.4 - s, 0], [w + 0.6, 0], [(w + 0.6) / 2 + 1.5, h], [(w + 0.6) / 2 - 1.5, h]]] };
    case 'O': return { w, polys: [ret(0, 0, w, h), ret(s, s, w - 2 * s, h - 2 * s)], furo: true };
    case 'L': return { w: w - 0.8, polys: [[[0, 0], [s, 0], [s, h - s], [w - 0.8, h - s], [w - 0.8, h], [0, h]]] };
    case 'I': return { w: s, polys: [ret(0, 0, s, h)] };
    case 'M': { const W = 11; return { w: W, polys: [[[0, h], [0, 0], [W, 0], [W, h], [W - s, h], [W - s, s], [(W + s) / 2, s], [(W + s) / 2, h - 3], [(W - s) / 2, h - 3], [(W - s) / 2, s], [s, s], [s, h]]] }; }
    case 'W': { const W = 11; return { w: W, polys: [[[0, 0], [s, 0], [s, h - s], [(W - s) / 2, h - s], [(W - s) / 2, 3], [(W + s) / 2, 3], [(W + s) / 2, h - s], [W - s, h - s], [W - s, 0], [W, 0], [W, h], [0, h]]] }; }
    case 'T': return { w, polys: [[[0, 0], [w, 0], [w, s], [(w + s) / 2, s], [(w + s) / 2, h], [(w - s) / 2, h], [(w - s) / 2, s], [0, s]]] };
    case 'B': return { w, polys: [[[0, 0], [w - c, 0], [w, c], [w, h - c], [w - c, h], [0, h]], ret(s, s, w - 2 * s, m1 - s), ret(s, m2, w - 2 * s, h - s - m2)], furo: true };
    default: throw new Error('letra ' + ch);
  }
}
function frase(texto, largura, h = 11, s = 2.3) {
  const ls = [...texto].map((ch) => (ch === ' ' ? null : letra(ch, h, s)));
  const soma = ls.reduce((a, l) => a + (l ? l.w : 0), 0);
  const nEsp = ls.filter((l) => !l).length, nLetras = ls.length - nEsp; // entre palavras ficam 3 vãos
  const gap = (largura - soma) / (nLetras - 1 + nEsp * 2);
  const out = []; let x = 0;
  ls.forEach((l, i) => { if (!l) { x += gap * 2; return; } out.push({ polys: l.polys.map((pp) => pp.map(([a, b]) => [a + x, b])), furo: !!l.furo }); x += l.w + gap; });
  return { pecas: out, largura: x - gap, gap };
}

// ---- ícone ----
function icone(maçaneta = true) {
  const S = 100, T = 17, V = 24, c = S / 2, mac = 7;
  const p = [{ polys: [[[0, S], [0, 0], [S, 0], [S, S], [S - T, S], [S - T, V], [c + T / 2, V], [c + T / 2, S], [c - T / 2, S], [c - T / 2, V], [T, V], [T, S]]] }];
  if (maçaneta) p.push({ polys: [ret(c + T / 2 + 5, 57, mac, mac)] });
  return p;
}

const svg = (pecas, w, h, cor = '#ffffff') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${r2(w)} ${r2(h)}" width="${r2(w)}" height="${r2(h)}">${pecas.map((p) => `<path fill="${cor}"${p.furo ? ' fill-rule="evenodd"' : ''} d="${p.polys.map(sub).join('')}"/>`).join('')}</svg>\n`;

function montar(completo) {
  const I = 85, gap = 22, n = nome();
  const pecas = icone().map((p) => ({ ...p, polys: ajustar(p.polys, I / 100, 0, 0) }));
  // sem a frase: o nome fica no chão, na mesma linha da base das portas
  const yNome = completo ? 0 : I - n.H;
  pecas.push(...n.pecas.map((p) => ({ ...p, polys: ajustar(p.polys, 1, I + gap, yNome) })));
  if (completo) { const f = frase('DESENVOLVIMENTO WEB', n.largura); pecas.push(...f.pecas.map((p) => ({ ...p, polys: ajustar(p.polys, 1, I + gap, I - 11) }))); }
  return { pecas, w: I + gap + n.largura, h: I };
}

module.exports = { icone, montar, svg };
if (require.main === module) {
  fs.writeFileSync(IMG + 'mora-icone.svg', svg(icone(), 100, 100));
  const a = montar(false), b = montar(true);
  fs.writeFileSync(IMG + 'mora-logo.svg', svg(a.pecas, a.w, a.h));
  fs.writeFileSync(IMG + 'mora-logo-completo.svg', svg(b.pecas, b.w, b.h));
  console.log('logo', r2(a.w), r2(a.h), 'completo', r2(b.w), r2(b.h));
}
