// Rodada 5: a mesa de trabalho vista de cima (modelo que o Gabriel mandou), em preto, branco e cinza.
// Desenho original, feito aqui; nada copiado da imagem de referência.
// Gera mesa-larga.svg (computador, 1440 x 720) e mesa-celular.svg (recorte da esquerda, para tablet e celular),
// e o protótipo g-mesa.html.
// Uso: node gerar-mesa.cjs
const fs = require('fs');
const { icone } = require('../marca-nova/gerar-site.cjs');
const M = icone(80).peca.d; // 104 x 80
const f = (n) => Math.round(n * 100) / 100;
const logoM = (x, y, larg, cor) => `<path fill="${cor}" transform="translate(${x} ${y}) scale(${f(larg / 104)})" d="${M}"/>`;

// folha pontuda, saindo de (0,0) para a direita
const folha = (ang, comp, larg, cor, x, y) => `<g transform="translate(${x} ${y}) rotate(${ang})"><path fill="${cor}" d="M0 0C${f(comp * .3)} ${-larg} ${f(comp * .75)} ${-larg * .8} ${comp} 0C${f(comp * .75)} ${larg * .8} ${f(comp * .3)} ${larg} 0 0Z"/><path d="M6 0H${comp - 8}" stroke="#3f3f3f" stroke-width="2" fill="none"/></g>`;

// rabisco de letra de mão: uma linha ondulada
const rabisco = (x, y, w) => {
  let d = `M${x} ${y}`;
  for (let i = 0; i < w; i += 8) d += `q4 ${i % 16 ? 5 : -5} 8 0`;
  return `<path d="${d}" fill="none" stroke="#4b4b4b" stroke-width="2.4" stroke-linecap="round"/>`;
};

const objetos = {};

objetos.planta = `<circle cx="70" cy="66" r="80" fill="#262626"/><circle cx="70" cy="66" r="66" fill="#191919"/>`
  + folha(-10, 120, 30, '#7d7d7d', 70, 66) + folha(55, 110, 28, '#5f5f5f', 70, 66) + folha(120, 100, 26, '#7d7d7d', 70, 66)
  + folha(195, 90, 24, '#5f5f5f', 70, 66) + folha(250, 95, 26, '#7d7d7d', 70, 66) + folha(305, 105, 28, '#6c6c6c', 70, 66)
  + folha(25, 80, 20, '#a0a0a0', 70, 66);

objetos.nota1 = `<g transform="translate(245 34) rotate(-7)"><rect width="100" height="100" rx="3" fill="#f2f2f0"/><rect width="100" height="16" fill="#e2e2df"/>`
  + rabisco(14, 38, 64) + rabisco(14, 56, 48) + rabisco(14, 74, 56) + `</g>`;

objetos.nota2 = `<g transform="translate(372 26) rotate(6)"><rect width="90" height="90" rx="3" fill="#cfcfcc"/>`
  + [22, 44, 66].map((y, i) => `<rect x="12" y="${y - 7}" width="13" height="13" rx="2" fill="none" stroke="#3a3a3a" stroke-width="2"/>`
    + (i === 0 ? `<path d="M14 ${y} l4 4 l8 -10" fill="none" stroke="#0b0b0b" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>` : '')
    + rabisco(34, y, i === 2 ? 30 : 42)).join('') + `</g>`;

// tela do monitor: o próprio site, pequenininho (cabeçalho, o M de papel, o nome e a frase)
const tela = `<polygon points="166,174 594,174 576,390 184,390" fill="#0b0b0b"/>`
  + logoM(192, 186, 20, '#f5f5f5')
  + [430, 466, 502].map((x) => `<rect x="${x}" y="192" width="26" height="4" rx="2" fill="#5a5a5a"/>`).join('')
  + `<rect x="540" y="190" width="34" height="8" rx="2" fill="#8a8a8a"/>`
  + logoM(344, 222, 72, '#ecece8')
  + `<rect x="338" y="296" width="84" height="12" rx="2" fill="#f5f5f5"/><rect x="344" y="314" width="72" height="3" fill="#8a8a8a"/>`
  + `<rect x="318" y="334" width="124" height="5" rx="2" fill="#5a5a5a"/><rect x="336" y="346" width="88" height="5" rx="2" fill="#5a5a5a"/>`
  + `<rect x="184" y="376" width="392" height="14" fill="#f5f5f5" opacity=".9"/>`;

objetos.monitor = `<path d="M470 170C480 110 520 60 545 -12" fill="none" stroke="#222" stroke-width="7" stroke-linecap="round"/>`
  + `<rect x="318" y="404" width="124" height="60" rx="14" fill="#262626"/><rect x="358" y="384" width="44" height="34" fill="#1e1e1e"/>`
  + `<polygon points="150,158 610,158 590,404 170,404" fill="#1b1b1b" stroke="#1b1b1b" stroke-width="10" stroke-linejoin="round"/>`
  + `<path d="M146 157H614" stroke="#303030" stroke-width="3"/>` + tela;

const teclas = () => {
  let s = '';
  for (let r = 0; r < 4; r++) for (let c = 0; c < 15; c++) s += `<rect x="${194 + c * 26.6}" y="${484 + r * 23}" width="21" height="17" rx="3" fill="#2c2c2c"/>`;
  s += `<rect x="194" y="576" width="47.6" height="17" rx="3" fill="#2c2c2c"/><rect x="247" y="576" width="21" height="17" rx="3" fill="#2c2c2c"/>`;
  s += `<rect x="274" y="576" width="181" height="17" rx="3" fill="#2c2c2c"/>`;
  for (let c = 0; c < 6; c++) s += `<rect x="${461 + c * 26.6}" y="576" width="21" height="17" rx="3" fill="#2c2c2c"/>`;
  return s;
};
objetos.teclado = `<g transform="rotate(-2 392 538)"><rect x="180" y="470" width="424" height="136" rx="14" fill="#1d1d1d"/>${teclas()}</g>`;

objetos.mouse = `<path d="M657 500C672 452 540 470 442 446" fill="none" stroke="#232323" stroke-width="3.5" stroke-linecap="round"/>`
  + `<g transform="rotate(12 652 548)"><ellipse cx="652" cy="548" rx="33" ry="49" fill="#2a2a2a"/><path d="M652 500V538" stroke="#161616" stroke-width="2.5"/><rect x="648" y="512" width="8" height="16" rx="4" fill="#4a4a4a"/></g>`;

objetos.cafe = `<rect x="726" y="108" width="40" height="24" rx="11" fill="#dcdcd8" transform="rotate(-20 700 120)"/>`
  + `<circle cx="680" cy="120" r="50" fill="#dcdcd8"/><circle cx="680" cy="120" r="42" fill="#f2f2f0"/><circle cx="680" cy="120" r="35" fill="#262626"/>`
  + `<path d="M660 104a26 26 0 0 1 22-9" stroke="#444" stroke-width="5" fill="none" stroke-linecap="round"/>`;

objetos.caneta = `<g transform="translate(66 470) rotate(62)"><rect width="176" height="15" rx="7.5" fill="#f2f2f0"/><path d="M176 1.5L202 7.5L176 13.5Z" fill="#cfcfcc"/><path d="M196 6L204 7.5L196 9Z" fill="#0b0b0b"/><rect x="18" y="-4" width="60" height="5" rx="2.5" fill="#8a8a8a"/><rect x="0" y="0" width="26" height="15" rx="7.5" fill="#3a3a3a"/></g>`
  + `<g transform="translate(26 520) rotate(74)"><rect width="150" height="12" fill="#4b4b4b"/><rect y="4" width="150" height="4" fill="#5c5c5c"/><path d="M150 0L172 6L150 12Z" fill="#dcdcd8"/><path d="M166 4.4L172 6L166 7.6Z" fill="#0b0b0b"/><rect x="-14" width="16" height="12" rx="2" fill="#8a8a8a"/></g>`;

objetos.caderno = `<g transform="translate(1250 -70) rotate(18)"><rect width="270" height="210" rx="10" fill="#e9e9e5"/><rect width="24" height="210" rx="6" fill="#cfcfcb"/>`
  + `<rect x="226" width="9" height="210" fill="#262626"/>` + logoM(96, 70, 74, '#0b0b0b') + `</g>`;

objetos.fones = `<path d="M1228 612C1170 560 1120 650 1170 690S1330 720 1296 648" fill="none" stroke="#8a8a8a" stroke-width="2.6" stroke-linecap="round"/>`
  + `<path d="M1170 690C1150 720 1120 760 1100 800" fill="none" stroke="#8a8a8a" stroke-width="2.6"/>`
  + `<g transform="rotate(-30 1232 602)"><circle cx="1232" cy="602" r="17" fill="#f2f2f0"/><rect x="1226" y="614" width="12" height="20" rx="6" fill="#dcdcd8"/></g>`
  + `<g transform="rotate(40 1300 640)"><circle cx="1300" cy="640" r="17" fill="#f2f2f0"/><rect x="1294" y="652" width="12" height="20" rx="6" fill="#dcdcd8"/></g>`;

const ordem = ['planta', 'nota1', 'nota2', 'monitor', 'teclado', 'mouse', 'cafe', 'caneta', 'caderno', 'fones'];
const veios = [[-20, 250, 520], [-20, 590, 470], [700, 470, 300], [820, 690, 520], [900, 300, 560]]
  .map(([x, y, w]) => `<path d="M${x} ${y}c${w * .25} -14 ${w * .5} 10 ${w * .75} -4s${w * .2} 8 ${w * .25} 6" fill="none" stroke="#181818" stroke-width="2"/>`).join('');

const desenho = (vb, w, h) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${w}" height="${h}">`
  + `<defs><filter id="sombra" x="-20%" y="-20%" width="140%" height="140%"><feFlood flood-color="#000" flood-opacity=".5"/><feComposite in2="SourceAlpha" operator="in"/></filter>`
  + ordem.map((k) => `<g id="${k}">${objetos[k]}</g>`).join('') + `</defs>`
  + `<rect x="-100" y="-100" width="1640" height="920" fill="#121212"/>${veios}`
  + ordem.map((k) => `<use href="#${k}" transform="translate(7 9)" filter="url(#sombra)"/><use href="#${k}"/>`).join('')
  + `</svg>\n`;

fs.writeFileSync(__dirname + '/mesa-larga.svg', desenho('0 0 1440 720', 1440, 720));
fs.writeFileSync(__dirname + '/mesa-celular.svg', desenho('-56 -16 900 660', 900, 660));

// protótipo
let h = fs.readFileSync(__dirname + '/../index.html', 'utf8');
const t = (a, b) => { if (!h.includes(a)) throw new Error(a); h = h.replace(a, b); };
t('<meta charset="UTF-8">', '<meta charset="UTF-8">\n    <base href="../">');
h = h.replace(/<title>[^<]*<\/title>/, '<title>Banner: mesa de trabalho (protótipo)</title>');
t('<link rel="stylesheet" href="style.css">', '<link rel="stylesheet" href="style.css">\n    <link rel="stylesheet" href="banner-novo/mesa.css">');
h = h.replace(/href="#/g, 'href="banner-novo/g-mesa.html#');
h = h.replace(/\s*<div class="banner__detalhes" aria-hidden="true">[\s\S]*?\n\s*<\/div>/, '');
t('<section class="area-cabeçalho">', '<section class="area-cabeçalho mesa">\r\n            <picture class="mesa__cena"><source media="(max-width: 1100px)" srcset="banner-novo/mesa-celular.svg"><img src="banner-novo/mesa-larga.svg" alt="" width="1440" height="720"></picture>');
fs.writeFileSync(__dirname + '/g-mesa.html', h);
console.log('ok');
