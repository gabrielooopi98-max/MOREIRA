// Arquivos da marca mora usados no site (em branco, para os fundos pretos):
//   imagens/mora-icone.svg          o M com asas (cabeçalho, cartão e marca-d'água)
//   imagens/mora-logo.svg           "Mora.": o M do ícone no lugar do m + DESENVOLVIMENTO WEB (banner, verso do cartão e rodapé)
//   imagens/mora-logo-completo.svg  M + mora. + DESENVOLVIMENTO WEB (versão anterior; o site não usa mais)
//   marca-nova/compartilhar.svg     imagem do link compartilhado; o site usa ela em PNG: imagens/mora-compartilhar.png
//                                   (depois de gerar o SVG, é preciso exportar o PNG de novo, em 1200 x 630)
// montar(false) dá a versão sem a frase, se um dia precisar (hoje o site não usa).
// O M vem de m-anjo.cjs; o nome e a frase vêm de nome-mora.cjs (opção B, chanfro, escolhida pelo Gabriel).
// No logo completo, o M vai do topo do nome até a base da frase: nome 60 + vão 13 + frase 9 = 82.
// A frase tinha 11 de altura; o Gabriel pediu menor, para não competir com o nome. Ela continua na largura do nome.
// A versão anterior (bloco com portas e letras quadradas) está em anterior-portas/.
// Uso: node gerar-site.cjs
const fs = require('fs');
const { mAsas, PADRAO } = require('./m-anjo.cjs');
const { OPCOES, palavra, frase, mover } = require('./nome-mora.cjs');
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
  const W = 1200, H = 630, e = montarEmpilhado(), k = 300 / e.h;
  const x = (W - e.w * k) / 2, y = (H - e.h * k) / 2 - 6;
  const m = 48, a = 30;
  const cantos = `M${m + a} ${m}H${m}V${m + a}M${W - m - a} ${m}H${W - m}V${m + a}M${m} ${H - m - a}V${H - m}H${m + a}M${W - m} ${H - m - a}V${H - m}H${W - m - a}`;
  const pecas = e.pecas.map((p) => `<path fill="#ffffff"${p.ev ? ' fill-rule="evenodd"' : ''} d="${p.d}"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#0b0b0b"/><path d="${cantos}" fill="none" stroke="#4a4a4a" stroke-width="2"/><g transform="translate(${r2(x)} ${r2(y)}) scale(${r2(k * 1000) / 1000})">${pecas}</g></svg>\n`;
}

// ---- logo: "Mora." com o M do ícone no lugar do m (pedido do Gabriel) ----
// O M (104 x 80) entra como maiúscula: a base dele é a base das letras "ora.", que têm 60 de altura.
// DESENVOLVIMENTO WEB vai embaixo, na largura toda.
const VAO_M = 10; // entre o M e o o
function nomeComIcone() {
  const ic = icone();
  const L = OPCOES[NOME].letras();
  const n = palavra(L);
  const yL = ic.h - n.H;
  const tiraM = L.m.w + L.pares[0]; // "ora." começa depois do m e do primeiro espaço
  const ora = n.pecas.slice(1).map((p) => ({ d: mover(p.d, ic.w + VAO_M - tiraM, yL), ev: p.ev }));
  const largura = ic.w + VAO_M + n.largura - tiraM;
  const yFrase = ic.h + VAO;
  const fr = frase('DESENVOLVIMENTO WEB', largura, OPCOES[NOME].frase, FRASE);
  const tag = fr.pecas.map((p) => ({ d: mover(p.d, 0, yFrase), ev: p.ev }));
  return { pecas: [ic.peca, ...ora, ...tag], w: largura, h: yFrase + FRASE };
}

module.exports = { icone, montar, montarEmpilhado, nomeComIcone, compartilhar, svg };
if (require.main === module) {
  const ic = icone();
  fs.writeFileSync(IMG + 'mora-icone.svg', svg([ic.peca], ic.w, ic.h));
  const b = montar(true);
  fs.writeFileSync(IMG + 'mora-logo-completo.svg', svg(b.pecas, b.w, b.h));
  const nb = nomeComIcone();
  fs.writeFileSync(IMG + 'mora-logo.svg', svg(nb.pecas, nb.w, nb.h));
  fs.writeFileSync(__dirname + '/compartilhar.svg', compartilhar());
  console.log('ícone', r2(ic.w), r2(ic.h), '| completo', r2(b.w), r2(b.h), '| Mora.', r2(nb.w), r2(nb.h), '| compartilhar.svg 1200 x 630');
}
