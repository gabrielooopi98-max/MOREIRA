// Rodada 4: detalhes em volta do banner ligados a programação e criação de site.
// Cada protótipo é uma cópia do index.html com o banner atual (M de papel + "Mora.")
// e uma camada de detalhes por cima (detalhes.css / detalhes.js).
// Uso: node gerar-detalhes.cjs
const fs = require('fs');
const raiz = __dirname + '/../';
const base = fs.readFileSync(raiz + 'index.html', 'utf8');
const linhas = Array.from({ length: 60 }, (_, i) => `<span>${i + 1}</span>`).join('');
const P = [
  { arq: 'f1-inspecionar', titulo: 'Inspecionar elemento', classe: 'det-f1',
    noH1: '<span class="det-caixa" aria-hidden="true"><span class="det-dica"><b>img</b>.banner__m <i data-medida>360 × 277</i></span><svg class="det-cursor" viewBox="0 0 12 18"><path d="M1 1v14l3.6-3.4 2.6 5.6 2.2-1-2.6-5.5H12Z"/></svg></span>',
    noBanner: '<p class="det-trilha" aria-hidden="true"><span>html</span><span>body</span><span>main</span><span>section.area-cabeçalho</span><span>h1</span><b>img.banner__m</b></p>' },
  { arq: 'f2-editor', titulo: 'Editor de código', classe: 'det-f2',
    noBanner: `<div class="det-editor" aria-hidden="true"><div class="det-numeros">${linhas}</div><span class="det-abre">&lt;header <i>class</i>=<u>"mora"</u>&gt;</span><span class="det-guia"></span><span class="det-fecha">&lt;/header&gt;</span></div>` },
  { arq: 'f3-grade', titulo: 'Grade do layout', classe: 'det-f3',
    noBanner: `<div class="det-grade" aria-hidden="true">${Array.from({ length: 12 }, (_, i) => `<span>${i + 1}</span>`).join('')}</div>` },
];
for (const p of P) {
  let h = base;
  const t = (a, b) => { if (!h.includes(a)) throw new Error(p.arq + ': ' + a); h = h.replace(a, b); };
  t('<meta charset="UTF-8">', '<meta charset="UTF-8">\n    <base href="../">');
  h = h.replace(/<title>[^<]*<\/title>/, `<title>Banner: ${p.titulo} (protótipo)</title>`);
  t('<link rel="stylesheet" href="style.css">', '<link rel="stylesheet" href="style.css">\n    <link rel="stylesheet" href="banner-novo/detalhes.css">');
  h = h.replace(/href="#/g, `href="banner-novo/${p.arq}.html#`);
  t('<div class="banner">', `<div class="banner ${p.classe}">` + (p.noBanner ? '\r\n                ' + p.noBanner : ''));
  if (p.noH1) t('alt="" width="104" height="80" fetchpriority="high">', 'alt="" width="104" height="80" fetchpriority="high">\r\n                    ' + p.noH1);
  t('</body>', '    <script src="banner-novo/detalhes.js"></script>\n</body>');
  fs.writeFileSync(__dirname + `/${p.arq}.html`, h);
}
console.log('ok', P.map((p) => p.arq).join(', '));
