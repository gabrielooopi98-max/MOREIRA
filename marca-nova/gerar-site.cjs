// Arquivos da marca mora usados no site (em branco, para os fundos pretos):
//   imagens/mora-icone.svg          o M com asas (cabeçalho, cartão e marca-d'água)
//   imagens/moreira-logo.svg        "Moreira.": o M do ícone + oreira. + DESENVOLVIMENTO WEB (banner, verso do cartão e rodapé)
//   imagens/mora-logo-completo.svg  M + mora. + DESENVOLVIMENTO WEB (versão anterior; o site não usa mais)
//   marca-nova/compartilhar.svg     imagem do link compartilhado (o logo Moreira no meio); o site usa ela em PNG: imagens/moreira-compartilhar.png
//                                   (depois de gerar o SVG, é preciso exportar o PNG de novo, em 1200 x 630)
// montar(false) dá a versão sem a frase, se um dia precisar (hoje o site não usa).
// O M vem de m-anjo.cjs; o nome e a frase vêm de nome-mora.cjs (opção B, chanfro, escolhida pelo Gabriel).
// No logo completo, o M vai do topo do nome até a base da frase: nome 60 + vão 13 + frase 9 = 82.
// A frase tinha 11 de altura; o Gabriel pediu menor, para não competir com o nome. Ela continua na largura do nome.
// A versão anterior (bloco com portas e letras quadradas) está em anterior-portas/.
// Uso: node gerar-site.cjs
const fs = require('fs');
const { mAsas, PADRAO } = require('./m-anjo.cjs');
const { OPCOES, palavra, frase, mover, contorno, losango } = require('./nome-mora.cjs');
const IMG = __dirname + '/../imagens/';
const NOME = 'chanfro';
const r2 = (n) => Math.round(n * 100) / 100;

// ---- ícone: o M com asas, na altura pedida (a forma escala por inteiro) ----
function icone(altura = PADRAO.H) {
  const k = altura / PADRAO.H;
  const m = mAsas({ W: PADRAO.W * k, H: PADRAO.H * k, T: PADRAO.T * k, g: PADRAO.g * k });
  return { peca: { d: m.d }, w: m.W, h: m.H };
}

const svg = (pecas, w, h, cor = '#ffffff') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${r2(w)} ${r2(h)}" width="${r2(w)}" height="${r2(h)}">${pecas.map((p) => `<path fill="${cor}"${p.ev ? ' fill-rule="evenodd"' : ''} d="${p.d}"/>`).join('')}</svg>\n`;

const VAO = 13, FRASE = 9; // vão entre o nome e a frase; altura da frase
function montar(completo) {
  const n = palavra(OPCOES[NOME].letras());
  const I = completo ? n.H + VAO + FRASE : 85, gap = 22.5, ic = icone(I);
  const x = ic.w + gap;
  // sem a frase: o nome fica no chão, na linha das pontas das asas (o losango do ponto passa um pouco da linha)
  const yNome = completo ? 0 : I - n.H;
  const pecas = [ic.peca, ...n.pecas.map((p) => ({ d: mover(p.d, x, yNome), ev: p.ev }))];
  if (completo) { const fr = frase('DESENVOLVIMENTO WEB', n.largura, OPCOES[NOME].frase, FRASE); pecas.push(...fr.pecas.map((p) => ({ d: mover(p.d, x, I - fr.h), ev: p.ev }))); }
  const passa = completo ? 0 : 1.2;
  return { pecas, w: x + n.largura, h: I + passa };
}

// ---- empilhado: o M centralizado em cima, o nome e a frase embaixo (cabe num recorte quadrado) ----
function montarEmpilhado() {
  const n = palavra(OPCOES[NOME].letras());
  const ic = icone(150 * PADRAO.H / PADRAO.W); // M com 150 de largura
  const yNome = ic.h + 34;
  const fr = frase('DESENVOLVIMENTO WEB', n.largura, OPCOES[NOME].frase, FRASE);
  const pecas = [
    { d: mover(ic.peca.d, (n.largura - ic.w) / 2, 0) },
    ...n.pecas.map((p) => ({ d: mover(p.d, 0, yNome), ev: p.ev })),
    ...fr.pecas.map((p) => ({ d: mover(p.d, 0, yNome + n.H + VAO), ev: p.ev })),
  ];
  return { pecas, w: n.largura, h: yNome + n.H + VAO + FRASE };
}

// ---- imagem que aparece quando o link do site é enviado (WhatsApp, Instagram, Facebook, LinkedIn) ----
// 1200 x 630, fundo preto, cantos finos como os do site e o logo empilhado no meio.
// Este SVG fica em marca-nova/compartilhar.svg; o site usa a versão em PNG (imagens/mora-compartilhar.png),
// porque as redes não aceitam SVG nessa imagem.
function compartilhar() {
  const W = 1200, H = 630, e = nomeComIcone(), k = 760 / e.w; // o logo Moreira no meio
  const x = (W - e.w * k) / 2, y = (H - e.h * k) / 2 - 6;
  const m = 48, a = 30;
  const cantos = `M${m + a} ${m}H${m}V${m + a}M${W - m - a} ${m}H${W - m}V${m + a}M${m} ${H - m - a}V${H - m}H${m + a}M${W - m} ${H - m - a}V${H - m}H${W - m - a}`;
  const pecas = e.pecas.map((p) => `<path fill="#ffffff"${p.ev ? ' fill-rule="evenodd"' : ''} d="${p.d}"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#0b0b0b"/><path d="${cantos}" fill="none" stroke="#4a4a4a" stroke-width="2"/><g transform="translate(${r2(x)} ${r2(y)}) scale(${r2(k * 1000) / 1000})">${pecas}</g></svg>\n`;
}

// ---- logo: "Moreira." com o M do ícone no lugar do M (a marca passou de mora para Moreira) ----
// O M (104 x 80) entra como maiúscula: a base dele é a base das letras "oreira.", que têm 60 de altura.
// O o, os r e o a vêm do nome mora (opção B, chanfro). O e e o i foram desenhados aqui no mesmo estilo:
//   e  como o o, com a barra do meio e a ponta de baixo aberta à direita; canto de baixo à esquerda chanfrado
//   i  a haste com o traço do nome; o pingo é um losango da largura da haste, no alto do M
// DESENVOLVIMENTO WEB vai embaixo, na largura toda.
const VAO_M = 10; // entre o M e o o
function letrasMoreira() {
  const L = OPCOES[NOME].letras();
  const H = L.H, T = L.T, k = { c: 0.75 * T };
  const we = 57, yb = (H - T) / 2; // barra do meio do e, centralizada
  const e = { w: we, ev: true, d: contorno([[0, 0, k], [we, 0, k], [we, yb + T], [T, yb + T], [T, H - T], [we, H - T], [we, H], [0, H, k]])
    + contorno([[T, T], [we - T, T], [we - T, yb], [T, yb]]) };
  const yPingo = -(PADRAO.H - H); // topo do M, acima das letras
  const i = { w: T, d: contorno([[0, 0], [T, 0], [T, H], [0, H]])
    + `M${T / 2} ${yPingo}L${T} ${yPingo + T / 2}L${T / 2} ${yPingo + T}L0 ${yPingo + T / 2}Z` };
  const ponto = losango(H, T);
  // o, r, e, i, r, a, ponto final, com os espaços entre cada par
  return { H, gs: [[L.o, 8.5], [L.r, 5.5], [e, 7.5], [i, 8.5], [L.r, 5.5], [L.a, 6.5], [ponto, 0]] };
}
function nomeComIcone() {
  const ic = icone();
  const { H, gs } = letrasMoreira();
  const yL = ic.h - H;
  let x = ic.w + VAO_M; const letras = [];
  gs.forEach(([l, esp]) => { letras.push({ d: mover(l.d, x, yL), ev: !!l.ev }); x += l.w + esp; });
  const largura = x;
  const yFrase = ic.h + VAO;
  const fr = frase('DESENVOLVIMENTO WEB', largura, OPCOES[NOME].frase, FRASE);
  const tag = fr.pecas.map((p) => ({ d: mover(p.d, 0, yFrase), ev: p.ev }));
  return { pecas: [ic.peca, ...letras, ...tag], w: largura, h: yFrase + FRASE };
}

module.exports = { icone, montar, montarEmpilhado, nomeComIcone, compartilhar, svg };
if (require.main === module) {
  const ic = icone();
  fs.writeFileSync(IMG + 'mora-icone.svg', svg([ic.peca], ic.w, ic.h));
  const b = montar(true);
  fs.writeFileSync(IMG + 'mora-logo-completo.svg', svg(b.pecas, b.w, b.h));
  const nb = nomeComIcone();
  fs.writeFileSync(IMG + 'moreira-logo.svg', svg(nb.pecas, nb.w, nb.h));
  fs.writeFileSync(__dirname + '/compartilhar.svg', compartilhar());
  console.log('ícone', r2(ic.w), r2(ic.h), '| completo', r2(b.w), r2(b.h), '| Moreira.', r2(nb.w), r2(nb.h), '| compartilhar.svg 1200 x 630');
}
