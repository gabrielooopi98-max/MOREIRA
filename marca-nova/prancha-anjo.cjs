// Prancha do M com asas: node prancha-anjo.cjs  ->  m-anjo.html
const fs = require('fs');
const { mAsas, comAureola, svg, caminhos, f, S2 } = require('./m-anjo.cjs');
const { pixelV } = require('./direcoes-m.cjs');
const nomeB = fs.readFileSync(__dirname + '/mora-nome-preto.svg', 'utf8');
const nome = (cor, h) => nomeB.replace(/#0b0b0b/g, cor).replace('<svg ', `<svg height="${h}" style="width:auto;display:block" aria-hidden="true" `);

const M = mAsas(), A = comAureola(mAsas());
const ic = (m, cor, tam, op = {}) => svg(m, cor, { tam, ...op });
const icQ = (m, cor, tam, pad = 8) => svg(m, cor, { tam, pad, quadrado: true });
// o C do jeito que estava na prancha anterior
const cAntes = (() => { const x = pixelV({}); return { d: null, svg: (cor, tam) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-12 -22 124 124" width="${tam}" height="${tam}">${x.svg(cor)}</svg>` }; })();
const sOmbro = mAsas({}, { pes: false });

// ---- construção ----
const { W, H, T, c, va, r, yb, h, g } = M;
const P = { x: 21 + 15.5, y: 59 - 15.5 }; // onde o corte do pé encontra o braço
const u1 = [-1 / S2, 1 / S2], u2 = [1 / S2, 1 / S2], s = 3.2;
let grade = ''; for (let i = -14; i <= 26; i++) { const a = i * 10.5; grade += `<line x1="${a - 130}" y1="-30" x2="${a + 20}" y2="120"/><line x1="${a + 20}" y1="-30" x2="${a - 130}" y2="120"/>`; }
const guia = 'stroke="#9a9a9a" stroke-width=".4" stroke-dasharray="1.6 1.2" fill="none"';
const fino = 'stroke="#8c8c8c" stroke-width=".4" fill="none"';
const construcao = `<svg viewBox="-74 -24 252 124" width="1120" height="551" aria-hidden="true" style="display:block;max-width:100%;height:auto">
<defs><clipPath id="area"><rect x="-6" y="-14" width="116" height="102"/></clipPath></defs>
<g stroke="#ececec" stroke-width=".3" clip-path="url(#area)">${grade}</g>
<path fill="#0b0b0b" d="${M.d}"/>
<line x1="-6" y1="0" x2="110" y2="0" ${guia}/>
<line x1="-6" y1="${H - T}" x2="110" y2="${H - T}" ${guia}/>
<circle cx="${r}" cy="${r}" r="${r}" ${guia}/>
<line x1="${r}" y1="${r}" x2="0" y2="${r}" stroke="#fff" stroke-width=".45"/><circle cx="${r}" cy="${r}" r=".9" fill="#fff"/>
<line x1="21" y1="59" x2="${P.x}" y2="${P.y}" ${guia}/>
<polyline points="${f(P.x + s * u1[0])},${f(P.y + s * u1[1])} ${f(P.x + s * u1[0] + s * u2[0])},${f(P.y + s * u1[1] + s * u2[1])} ${f(P.x + s * u2[0])},${f(P.y + s * u2[1])}" ${fino}/>
<path d="M28 0A7 7 0 0 1 ${f(21 + 7 / S2)} ${f(7 / S2)}" ${fino}/>
<polyline points="${f(c + h + 1.41)},${f(h + 1.41)} ${f(c + h + 1.41)},-5.83 110,-5.83" ${fino}/><circle cx="${f(c + h + 1.41)}" cy="${f(h + 1.41)}" r=".75" fill="#8c8c8c"/>
<line x1="-6" y1="${r}" x2="-1" y2="${r}" ${fino}/>
<line x1="-6" y1="${H + 1.5}" x2="-1.5" y2="${H}" ${fino}/>
<g font-family="Outfit,sans-serif" font-size="3.1" fill="#5c5c5c" letter-spacing=".2">
<text x="33.6" y="6.6" text-anchor="middle" fill="#0b0b0b">45°</text>
<text x="-8" y="1.4" text-anchor="end">TOPO: OMBROS E PIXEL</text>
<text x="-8" y="${r - 0.6}" text-anchor="end">OMBRO: QUARTO DE CÍRCULO</text>
<text x="-8" y="${r + 3.6}" text-anchor="end">RAIO = LARGURA DA HASTE</text>
<text x="-8" y="${H - 1}" text-anchor="end">PÉ A 90° DO BRAÇO,</text>
<text x="-8" y="${H + 3.2}" text-anchor="end">COMO A PENA NA ASA</text>
<text x="112" y="-7">PIXEL A UM VÃO</text>
<text x="112" y="-2.6">CONSTANTE DOS BRAÇOS</text>
<text x="112" y="${H - T + 1.4}">FUNDO DO V NA LINHA</text>
<text x="112" y="${H - T + 5.6}">ONDE AS HASTES ACABAM</text>
</g></svg>`;

const seta = '<span class="seta">→</span>';
const tamanhos = [160, 96, 64, 48, 32, 24, 16];
const html = `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>mora: o M com asas</title>
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box}body{margin:0;background:#f5f5f5;color:#0b0b0b;font-family:Outfit,system-ui,sans-serif}
.pagina{max-width:1240px;margin:0 auto;padding:56px 40px 80px}
.rotulo{display:flex;align-items:center;gap:10px;margin:0 0 14px;color:#5c5c5c;font-size:12px;font-weight:600;letter-spacing:.16em;text-transform:uppercase}.rotulo::before{content:"";width:6px;height:6px;background:#0b0b0b}
h1{margin:0 0 12px;font-size:44px;letter-spacing:-.02em}.sub{margin:0 0 44px;max-width:800px;color:#4b4b4b;font-size:18px;line-height:1.6}
.dupla{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:56px}.painel{display:grid;place-items:center;min-height:470px;border:1px solid #e2e2e2}.preto{background:#0b0b0b;border-color:#0b0b0b}.branco{background:#fff}
.secao{margin-bottom:56px}
.historia{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.historia div{padding:24px;background:#fff;border:1px solid #e2e2e2}.historia b{display:block;margin-bottom:8px;font-size:19px}.historia p{margin:0;color:#4b4b4b;font-size:15.5px;line-height:1.6}
.historia .n{display:block;margin-bottom:14px;color:#8c8c8c;font-size:12px;font-weight:600;letter-spacing:.16em}
.cons{display:grid;gap:8px;padding:28px 28px 30px;background:#fff;border:1px solid #e2e2e2}.cons svg{margin:0 auto}
.cons ul{display:grid;grid-template-columns:repeat(5,1fr);gap:22px;margin:0;padding:22px 0 0;border-top:1px solid #e5e5e5;list-style:none}.cons li{font-size:14.5px;line-height:1.55;color:#3a3a3a}.cons b{display:block;margin-bottom:4px;color:#0b0b0b;font-size:15.5px}
.evolucao{display:flex;align-items:center;justify-content:center;gap:34px;padding:34px 24px;background:#0b0b0b;color:#8c8c8c;font-size:12px;letter-spacing:.14em;text-transform:uppercase}
.evolucao div{display:grid;justify-items:center;gap:12px;text-align:center;line-height:1.5}.evolucao b{color:#fff;font-weight:600}.seta{color:#5c5c5c;font-size:26px}
.assinaturas{display:grid;grid-template-columns:1.35fr 1fr;gap:16px}
.assina{display:flex;align-items:flex-end;justify-content:center;gap:24px;min-height:250px;padding:40px}
.empilhada{display:grid;justify-items:center;align-content:center;gap:20px;min-height:250px}
.escada{display:flex;align-items:flex-end;justify-content:space-between;padding:34px 40px;border:1px solid #e2e2e2;background:#fff}.escada div{display:grid;justify-items:center;gap:10px;font-size:12px;color:#8c8c8c}
.usos{display:grid;grid-template-columns:1.4fr 1fr;gap:16px}.uso{display:grid;place-items:center;gap:18px;min-height:250px;padding:28px;background:#fff;border:1px solid #e2e2e2}
.cab{display:flex;align-items:center;gap:22px;width:100%;height:64px;padding:0 22px;background:#0b0b0b;color:#cfcfcf;font-size:14px}.cab .tel{margin-left:auto;color:#fff;font-weight:600}
.aba{display:flex;align-items:center;gap:10px;width:72%;padding:10px 14px;border:1px solid #e2e2e2;border-radius:8px 8px 0 0;font-size:13px}
.app{display:flex;gap:26px;align-items:flex-end}.app div{display:grid;justify-items:center;gap:10px;font-size:13px;color:#5c5c5c}.tile{display:grid;place-items:center;background:#0b0b0b;border-radius:22%}.bola{display:grid;place-items:center;background:#0b0b0b;border-radius:50%}
.variacao{display:grid;grid-template-columns:1fr 1fr 1.1fr;gap:16px}.variacao .painel{min-height:330px}
.miudos{display:grid;align-content:center;gap:18px;padding:26px;background:#fff;border:1px solid #e2e2e2;color:#3a3a3a;font-size:15.5px;line-height:1.6}.miudos p{margin:0}
.fila{display:flex;align-items:flex-end;gap:18px}
.nota{padding:20px 22px;background:#fff;border:1px solid #e2e2e2;color:#3a3a3a;font-size:15px;line-height:1.6}
</style></head><body><div class="pagina">
<p class="rotulo">mora · o símbolo · proposta final</p>
<h1>O M que abre as asas</h1>
<p class="sub">O pixel continua no coração do M, como no caminho C que você escolheu. A novidade é que as duas metades do M viraram asas. Gabriel, na Bíblia, é o anjo mensageiro, e um site faz exatamente isso: leva a mensagem do seu cliente a qualquer hora, para quem estiver procurando.</p>
<div class="dupla"><div class="painel preto">${ic(M, '#fff', 250)}</div><div class="painel branco">${ic(M, '#0b0b0b', 250)}</div></div>

<div class="secao"><p class="rotulo">A história no desenho</p><div class="historia">
<div><span class="n">01 · O ANJO</span><b>Gabriel</b><p>Na Bíblia, Gabriel é o anjo enviado por Deus para levar boas notícias (Lucas 1:19). É o nome por trás da marca.</p></div>
<div><span class="n">02 · AS ASAS</span><b>Anjo quer dizer mensageiro</b><p>A palavra anjo vem do grego <i>ángelos</i>, que significa mensageiro. As duas metades do M são as asas: o site que leva o negócio do cliente até as pessoas.</p></div>
<div><span class="n">03 · O PIXEL</span><b>O coração</b><p>Entre as asas, protegido, fica o pixel: o mesmo quadradinho que marca todo o site. É o negócio do cliente, guardado no centro de tudo.</p></div>
</div></div>

<div class="secao"><p class="rotulo">Do C até aqui</p><div class="evolucao">
<div>${cAntes.svg('#fff', 120)}<span><b>O pixel no coração</b><br>o caminho que você escolheu</span></div>${seta}
<div>${icQ(sOmbro, '#fff', 120, 10)}<span><b>Ombros de asa</b><br>o canto de fora fica redondo</span></div>${seta}
<div>${icQ(M, '#fff', 120, 10)}<span><b>Pés de pena</b><br>a ponta da asa, a 45°</span></div>
</div></div>

<div class="secao"><p class="rotulo">Construção</p><div class="cons">${construcao}<ul>
<li><b>Braços a 45°.</b> O mesmo ângulo das trilhas de circuito do banner do site: o símbolo conversa com a identidade que já existe.</li>
<li><b>Ombro redondo.</b> Um quarto de círculo com o raio igual à largura da haste. É a única curva do símbolo: a curva da asa.</li>
<li><b>Pés de pena.</b> Cada pé é cortado em ângulo reto com o próprio braço, do jeito que as penas saem da asa.</li>
<li><b>Tudo alinhado.</b> O fundo do V fica na linha onde as hastes acabam, e a ponta do pixel na altura dos ombros.</li>
<li><b>Uma cor só.</b> Funciona em preto ou branco, do favicon ao cartão de visita, sem degradê nem sombra.</li>
</ul></div></div>

<div class="secao"><p class="rotulo">Com o nome</p><div class="assinaturas">
<div class="assina preto">${ic(M, '#fff', 84)}${nome('#fff', 60)}</div>
<div class="empilhada branco" style="border:1px solid #e2e2e2">${ic(M, '#0b0b0b', 78)}${nome('#0b0b0b', 40)}</div>
</div></div>

<div class="secao"><p class="rotulo">Tamanhos</p><div class="escada">${tamanhos.map((t) => `<div>${icQ(M, '#0b0b0b', t, 4)}${t}px</div>`).join('')}</div></div>

<div class="secao"><p class="rotulo">Em uso</p><div class="usos">
<div class="uso"><div class="cab">${ic(M, '#fff', 30)}<span>Sobre</span><span>Competências</span><span>Projetos</span><span>Contato</span><span class="tel">(64) 99676-2701</span></div><div class="aba">${icQ(M, '#0b0b0b', 16, 3)}mora · Desenvolvimento web</div></div>
<div class="uso"><div class="app"><div><span class="tile" style="width:116px;height:116px">${icQ(M, '#fff', 70, 2)}</span>Ícone de app</div><div><span class="bola" style="width:116px;height:116px">${icQ(M, '#fff', 66, 2)}</span>Foto de perfil</div><div><span class="tile" style="width:54px;height:54px">${icQ(M, '#fff', 32, 2)}</span>Atalho</div></div></div>
</div></div>

<div class="secao"><p class="rotulo">Variação: com auréola</p><div class="variacao">
<div class="painel preto">${ic(A, '#fff', 200)}</div><div class="painel branco">${ic(A, '#0b0b0b', 200)}</div>
<div class="miudos"><p><b>O anjo fica explícito:</b> a auréola em cima do pixel não deixa dúvida.</p><p>Por outro lado, fica mais literal, e a auréola some abaixo de 32px:</p><div class="fila">${[48, 32, 24, 16].map((t) => icQ(A, '#0b0b0b', t, 4)).join('')}</div><p>Minha recomendação é a versão sem auréola: o anjo já está nas asas, e a história a gente conta no site.</p></div>
</div></div>

<div class="nota"><b>Sobre ser único:</b> não tem como garantir que ninguém no mundo já desenhou algo parecido. Mas a combinação de M, asas, pixel no coração e a história do anjo mensageiro, ligada ao seu nome, é bem própria. Antes de registrar, vale fazer a busca de marca no INPI.</div>
</div></body></html>`;
fs.writeFileSync(__dirname + '/m-anjo.html', html); console.log('ok');
