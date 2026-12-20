// Gera as três páginas de protótipo do banner novo: uma cópia do index.html com só o banner trocado.
// Uso: node banner-novo/gerar-prototipos.cjs  (rode de novo sempre que o index.html mudar)
const fs = require('fs');
const RAIZ = __dirname + '/../';
const { OPCOES, f, palavra, frase: fraseMarca, mover } = require(RAIZ + 'marca-nova/nome-mora.cjs');

const index = fs.readFileSync(RAIZ + 'index.html', 'utf8');

// ícone do WhatsApp: o mesmo caminho que o site já usa
const zap = index.match(/<path\s+d="(M17\.472 14\.382[^"]+)"/)[1];
const svgZap = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${zap}"/></svg>`;
const svgSeta = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11 4h2v12.17l4.59-4.58L19 13l-7 7-7-7 1.41-1.41L11 16.17z"/></svg>';
const svgCadeado = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2a5 5 0 0 0-5 5v3H5v12h14V10h-2V7a5 5 0 0 0-5-5zm-3 8V7a3 3 0 0 1 6 0v3H9z"/></svg>';

// "mora" com as letras do logo (sem o ponto) e o losango para o ponto final
const L = OPCOES.chanfro.letras();
let x = 0; const letras = [];
[L.m, L.o, L.r, L.a].forEach((g, i) => {
  letras.push(`<path${g.ev ? ' fill-rule="evenodd"' : ''} transform="translate(${f(x)} 0)" d="${g.d}"/>`);
  x += g.w + (i < 3 ? L.pares[i] : 0);
});
const svgMora = `<svg viewBox="0 0 ${f(x)} ${L.H}" aria-hidden="true" focusable="false">${letras.join('')}</svg>`;
const svgPonto = '<svg viewBox="0 0 10 10" aria-hidden="true" focusable="false"><path d="M5 0L10 5L5 10L0 5Z"/></svg>';

// "mora." + DESENVOLVIMENTO WEB, sem o M (para o modelo E, onde o M fica gigante em cima)
const nome = palavra(L);
const tag = fraseMarca('DESENVOLVIMENTO WEB', nome.largura, OPCOES.chanfro.frase, 9);
const pecasNome = [...nome.pecas, ...tag.pecas.map((p) => ({ d: mover(p.d, 0, L.H + 13), ev: p.ev }))];
const svgNome = `<svg viewBox="0 0 ${f(nome.largura)} ${L.H + 13 + 9}" aria-hidden="true" focusable="false">${pecasNome.map((p) => `<path${p.ev ? ' fill-rule="evenodd"' : ''} d="${p.d}"/>`).join('')}</svg>`;

const ZAP_URL = 'https://wa.me/5564996762701?text=Ol%C3%A1%2C%20Gabriel!%20Vi%20seu%20portf%C3%B3lio%20e%20quero%20um%20or%C3%A7amento.%0A%0AMeu%20neg%C3%B3cio%3A%20%0AO%20que%20preciso%3A%20%0APrazo%3A%20';
const acoes = `<div class="bn__acoes">
                <a class="bn-botao" href="${ZAP_URL}" target="_blank" rel="noopener noreferrer">Pedir orçamento<span class="sr-only"> pelo WhatsApp (abre em nova aba)</span>${svgZap}</a>
                <a class="bn-botao bn-botao--contorno" href="#projetos">Ver projetos${svgSeta}</a>
            </div>`;
const frase = '<p class="bn__frase"><strong>Sites, landing pages, lojas virtuais e sistemas web</strong> para pequenos negócios.</p>';
const logo = '<h1 id="inicio" class="bn__marca"><img src="imagens/mora-logo-completo.svg" alt="mora desenvolvimento web" width="399" height="82" fetchpriority="high"></h1>';

// Modelo E com outros recheios no M (rodada 3): o mesmo banner, só muda o que vai dentro do M
const M_CORPO = 'M0 80L0 21A21 21 0 0 1 21 0L52 31L83 0A21 21 0 0 1 104 21L104 80L83 59L83 28L52 59L21 28L21 59Z';
const M_CORACAO = 'M52 0L64.67 12.67L52 25.34L39.33 12.67Z';
const contornoM = (extra = '') => `<svg class="bn-mgrande__contorno" viewBox="0 0 104 80" aria-hidden="true" focusable="false">${extra}<path d="${M_CORPO}" fill="none" stroke="#f5f5f5" stroke-width="2" vector-effect="non-scaling-stroke"/><path class="bn-mgrande__pulsa" d="${M_CORACAO}" fill="#f5f5f5"/></svg>`;
const bannerE = (variante, miolo) => `<section class="bn bn--e bn--${variante}">
        <div class="bn__dentro">
            <h1 id="inicio">
                <span class="bn-mgrande bn-mgrande--${variante}" aria-hidden="true">
                    ${miolo}
                </span>
                <span class="bn-nome">${svgNome}</span>
                <span class="sr-only">mora desenvolvimento web</span>
            </h1>
            ${frase}
        </div>
    </section>`;

// E1 · papel: o M recortado no preto, mostrando um papel claro como o do cartão de visita
const papel = `<svg class="bn-mgrande__papel" viewBox="0 0 104 80" aria-hidden="true" focusable="false">
                        <defs>
                            <linearGradient id="bn-papel-luz" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".4" stop-color="#fafaf8"/><stop offset="1" stop-color="#e9e9e5"/></linearGradient>
                            <filter id="bn-papel" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB">
                                <feTurbulence type="fractalNoise" baseFrequency="4.8" numOctaves="3" seed="7" result="ruido"/>
                                <feDiffuseLighting in="ruido" lighting-color="#fff" surfaceScale=".15" result="relevo"><feDistantLight azimuth="45" elevation="60"/></feDiffuseLighting>
                                <feComposite in="relevo" in2="SourceGraphic" operator="arithmetic" k1=".26" k3=".74" result="papel"/>
                                <feFlood flood-color="#000" flood-opacity=".55"/>
                                <feComposite in2="SourceAlpha" operator="out"/>
                                <feOffset dx=".4" dy=".58"/>
                                <feGaussianBlur stdDeviation=".36"/>
                                <feComposite in2="SourceAlpha" operator="in" result="sombra"/>
                                <feMerge><feMergeNode in="papel"/><feMergeNode in="sombra"/></feMerge>
                            </filter>
                        </defs>
                        <path d="${M_CORPO}${M_CORACAO}" fill="url(#bn-papel-luz)" filter="url(#bn-papel)"/>
                    </svg>`;

// E2 · penas: riscas finas em V, a 45° como os pés e as pontas das asas, presas dentro do M
const riscas = [];
for (let c = 1.3; c <= 138; c += 2.6) riscas.push(`M-10 ${f(c - 62)}L52 ${f(c)}L114 ${f(c - 62)}`);
const penas = contornoM(`<defs><clipPath id="bn-recorte-m"><path d="${M_CORPO}"/></clipPath></defs><g clip-path="url(#bn-recorte-m)"><path class="bn-mgrande__riscas" d="${riscas.join('')}" fill="none" stroke="#f5f5f5" stroke-width=".32"/></g>`);

// E3 · pixels do coração: losangos pequenos (o pixel do coração) e um pulso que sai do coração
const pixels = `<canvas class="bn-mgrande__pixels" width="104" height="80"></canvas>
                    ${contornoM()}`;

const BANNERS = {
  'a-vitrine': {
    titulo: 'A · Vitrine',
    html: `<section class="bn bn--a">
        <div class="bn__dentro">
            <div class="bn__texto">
                ${logo}
                ${frase}
                ${acoes}
            </div>
            <div class="bn__vitrine" aria-hidden="true">
                <div class="bn-cel bn-cel--1"><img src="imagens/servico-sites-celular.webp" alt=""></div>
                <div class="bn-cel bn-cel--2"><img src="imagens/servico-landing-celular.webp" alt=""></div>
                <div class="bn-cel bn-cel--3"><img src="imagens/servico-ecommerce-celular.webp" alt=""></div>
            </div>
        </div>
    </section>`,
  },
  'b-frase': {
    titulo: 'B · Frase',
    html: `<section class="bn bn--b">
        <div class="bn__dentro">
            <h1 id="inicio" class="bn__titulo">Onde o seu negócio <span class="bn-mora">${svgMora}<span class="sr-only">mora</span></span> na internet<span class="bn-ponto">${svgPonto}</span></h1>
            <div class="bn__base">
                ${frase}
                ${acoes}
            </div>
        </div>
    </section>`,
  },
  'c-endereco': {
    titulo: 'C · Endereço',
    html: `<section class="bn bn--c">
        <div class="bn__dentro">
            ${logo}
            <p class="bn-rotulo">O endereço do seu negócio na internet</p>
            <div class="bn-endereco" aria-hidden="true">${svgCadeado}<span><span class="bn-endereco__cinza">www.</span><span class="bn-endereco__nome">seunegocio</span><span class="bn-endereco__cinza">.com.br</span><span class="bn-endereco__cursor"></span></span></div>
            ${frase}
            ${acoes}
        </div>
    </section>`,
    script: '<script src="banner-novo/endereco.js"></script>',
  },
  'd-telao': {
    titulo: 'D · Telão com sites',
    html: `<section class="bn bn--d">
        <div class="bn-telao" aria-hidden="true">
            <div class="bn-navegador">
                <div class="bn-navegador__barra"><i></i><i></i><i></i><b></b></div>
                <div class="bn-navegador__tela">
                    <img src="imagens/servico-sites-computador.webp" alt="">
                    <img src="imagens/servico-landing-computador.webp" alt="">
                    <img src="imagens/servico-ecommerce-computador.webp" alt="">
                    <img src="imagens/servico-apps-computador.webp" alt="">
                </div>
            </div>
            <div class="bn-telao__desfoque"></div>
        </div>
        <span class="bn-canto bn-canto--cima" aria-hidden="true"></span>
        <span class="bn-canto bn-canto--baixo" aria-hidden="true"></span>
        <div class="bn__dentro">
            <div class="bn__texto">
                ${logo}
                ${frase}
            </div>
        </div>
    </section>`,
  },
  'e-m-de-sites': {
    titulo: 'E · O M feito de sites',
    html: `<section class="bn bn--e">
        <div class="bn__dentro">
            <h1 id="inicio">
                <span class="bn-mgrande" aria-hidden="true">
                    <span class="bn-mgrande__sites"><span class="bn-mgrande__trilho">
                        <img src="imagens/servico-landing-computador.webp" alt="">
                        <img src="imagens/servico-ecommerce-computador.webp" alt="">
                        <img src="imagens/img-projeto-studio-homefit-1200.webp" alt="">
                        <img src="imagens/servico-apps-computador.webp" alt="">
                    </span></span>
                    <svg class="bn-mgrande__contorno" viewBox="0 0 104 80" aria-hidden="true" focusable="false"><path d="M0 80L0 21A21 21 0 0 1 21 0L52 31L83 0A21 21 0 0 1 104 21L104 80L83 59L83 28L52 59L21 28L21 59Z" fill="none" stroke="#f5f5f5" stroke-width="2" vector-effect="non-scaling-stroke"/><path d="M52 0L64.67 12.67L52 25.34L39.33 12.67Z" fill="#f5f5f5"/></svg>
                </span>
                <span class="bn-nome">${svgNome}</span>
                <span class="sr-only">mora desenvolvimento web</span>
            </h1>
            ${frase}
        </div>
    </section>`,
  },
  'e1-papel': { titulo: 'E1 · Papel', html: bannerE('papel', papel) },
  'e2-penas': { titulo: 'E2 · Penas', html: bannerE('penas', penas) },
  'e3-pixels': { titulo: 'E3 · Pixels do coração', html: bannerE('pixels', pixels), script: '<script src="banner-novo/pixels.js"></script>' },
};

// o botão flutuante do WhatsApp aparece depois do banner: na cópia, ele observa o banner novo
const menu = fs.readFileSync(RAIZ + 'js/menu.js', 'utf8');
if (!menu.includes("document.querySelector('.area-cabeçalho')")) throw new Error('menu.js mudou');
fs.writeFileSync(__dirname + '/menu-prototipo.js', menu.replace("document.querySelector('.area-cabeçalho')", "document.querySelector('.bn')"));

const ini = index.indexOf('<section class="area-cabeçalho">');
const fim = index.indexOf('</section>', ini) + '</section>'.length;
if (ini < 0 || fim < ini) throw new Error('banner não encontrado no index.html');

for (const [arq, b] of Object.entries(BANNERS)) {
  let h = index.slice(0, ini) + b.html + index.slice(fim);
  h = h.replace('<meta charset="UTF-8">', '<meta charset="UTF-8">\n    <base href="../">');
  h = h.replace(/<title>[^<]*<\/title>/, `<title>Banner ${b.titulo} (protótipo)</title>`);
  h = h.replace('<link rel="stylesheet" href="style.css">', '<link rel="stylesheet" href="style.css">\n    <link rel="stylesheet" href="banner-novo/prototipo.css">');
  h = h.replace(/href="#/g, `href="banner-novo/${arq}.html#`);
  h = h.replace(/\s*<script src="js\/codigo-banner\.js"><\/script>/, '');
  h = h.replace('<script src="js/menu.js"></script>', '<script src="banner-novo/menu-prototipo.js"></script>');
  if (b.script) h = h.replace('</body>', `    ${b.script}\n</body>`);
  fs.writeFileSync(__dirname + `/${arq}.html`, h);
  console.log('ok', arq);
}
