const fs = require('fs');
const { svgCircuito, circuitoM } = require('C:/Users/Gabriel/Desktop/site-curriculo/marca-nova/circuito-m.cjs');
const O = { s: 17, Hb: 62 };
const ic = (cor, tam, pad = 4) => svgCircuito(O, cor, { pad, tam });
const nomeB = fs.readFileSync('C:/Users/Gabriel/Desktop/site-curriculo/marca-nova/mora-nome-preto.svg', 'utf8');
const nome = (cor, h) => nomeB.replace(/#0b0b0b/g, cor).replace('<svg ', `<svg height="${h}" style="width:auto;display:block" `);
// construção: grade a 45° e legendas
const x = circuitoM(O);
let grade = ''; for (let i = -12; i <= 24; i++) { const a = i * 10; grade += `<line x1="${a - 120}" y1="-20" x2="${a + 20}" y2="120"/><line x1="${a + 20}" y1="-20" x2="${a - 120}" y2="120"/>`; }
const construcao = `<svg viewBox="-36 -16 172 136" width="540" height="427" aria-hidden="true">
<g stroke="#e3e3e3" stroke-width="0.3">${grade}</g>
<path fill="#0b0b0b" d="${x.d}"/><circle cx="${x.anel.cx}" cy="${x.anel.cy}" r="${x.anel.r}" fill="none" stroke="#0b0b0b" stroke-width="${x.anel.e}"/>
<g font-family="Outfit,sans-serif" font-size="3.7" fill="#5c5c5c" letter-spacing=".3">
<line x1="${x.anel.cx}" y1="${x.anel.cy + 14}" x2="${x.anel.cx}" y2="${x.anel.cy + 20}" stroke="#8c8c8c" stroke-width=".35"/><text x="${x.anel.cx}" y="${x.anel.cy + 25}" text-anchor="middle">PONTO VAZIO · A IDEIA</text>
<line x1="${100 - 8.5}" y1="${62 + 27 + 4}" x2="${100 - 8.5}" y2="${62 + 27 + 10}" stroke="#8c8c8c" stroke-width=".35"/><text x="${100 - 8.5}" y="${62 + 27 + 15}" text-anchor="middle">PIXEL ACESO · O SITE NO AR</text>
<text x="50" y="-6" text-anchor="middle">A TRILHA · DIAGONAIS A 45°, COMO NO BANNER</text></g></svg>`;
// trilha do banner, para mostrar a origem
const trilha = `<svg viewBox="0 0 300 40" width="420" height="56" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="1.4"><circle cx="8" cy="28" r="4"/><path d="M12 28H80L96 12H190L206 28H284"/><circle cx="288" cy="28" r="4"/></g><rect x="140" y="4" width="5" height="5" fill="#fff"/></svg>`;
const html = `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>mora: o M de circuito</title>
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box}body{margin:0;background:#f5f5f5;color:#0b0b0b;font-family:Outfit,system-ui,sans-serif}
.pagina{max-width:1240px;margin:0 auto;padding:56px 40px 80px}
.rotulo{display:flex;align-items:center;gap:10px;margin:0 0 14px;color:#5c5c5c;font-size:12px;font-weight:600;letter-spacing:.16em;text-transform:uppercase}.rotulo::before{content:"";width:6px;height:6px;background:#0b0b0b}
h1{margin:0 0 12px;font-size:44px;letter-spacing:-.02em}.sub{margin:0 0 44px;max-width:780px;color:#4b4b4b;font-size:18px;line-height:1.6}
.dupla{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:56px}.painel{display:grid;place-items:center;min-height:470px;border:1px solid #e2e2e2}.preto{background:#0b0b0b;border-color:#0b0b0b}.branco{background:#fff}
.secao{margin-bottom:56px}
.historia{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.historia div{padding:24px;background:#fff;border:1px solid #e2e2e2}.historia b{display:block;margin-bottom:8px;font-size:18px}.historia p{margin:0;color:#4b4b4b;font-size:15.5px;line-height:1.6}
.historia .n{display:block;margin-bottom:14px;color:#8c8c8c;font-size:12px;font-weight:600;letter-spacing:.16em}
.cons{display:grid;grid-template-columns:auto 1fr;gap:40px;align-items:center;padding:28px;background:#fff;border:1px solid #e2e2e2}
.cons ul{margin:0;padding:0;list-style:none}.cons li{padding:14px 0;border-bottom:1px solid #e5e5e5;font-size:16px;line-height:1.5;color:#3a3a3a}.cons li:first-child{border-top:1px solid #e5e5e5}.cons b{color:#0b0b0b}
.origem{display:flex;align-items:center;justify-content:center;gap:40px;min-height:200px;background:#0b0b0b;color:#8c8c8c;font-size:13px;letter-spacing:.14em;text-transform:uppercase}
.origem div{display:grid;justify-items:center;gap:14px}
.assina{display:flex;align-items:flex-end;justify-content:center;gap:26px;min-height:240px;padding-bottom:84px;background:#0b0b0b}
.escada{display:flex;align-items:flex-end;gap:44px;padding:34px 40px;border:1px solid #e2e2e2;background:#fff}.escada div{display:grid;justify-items:center;gap:10px;font-size:12px;color:#8c8c8c}
.usos{display:grid;grid-template-columns:1.4fr 1fr;gap:16px}.uso{display:grid;place-items:center;gap:16px;min-height:260px;padding:28px;background:#fff;border:1px solid #e2e2e2}
.cab{display:flex;align-items:center;gap:22px;width:100%;height:64px;padding:0 22px;background:#0b0b0b;color:#cfcfcf;font-size:14px}.cab .tel{margin-left:auto;color:#fff;font-weight:600}
.aba{display:flex;align-items:center;gap:10px;width:70%;padding:10px 14px;border:1px solid #e2e2e2;font-size:13px}
.app{display:flex;gap:24px;align-items:flex-end}.app div{display:grid;justify-items:center;gap:10px;font-size:13px;color:#5c5c5c}.tile{display:grid;place-items:center;background:#0b0b0b;border-radius:22%}
.nota{padding:20px 22px;background:#fff;border:1px solid #e2e2e2;color:#3a3a3a;font-size:15px;line-height:1.6}
</style></head><body><div class="pagina">
<p class="rotulo">mora · o símbolo</p>
<h1>O M que leva a ideia até a internet</h1>
<p class="sub">O M da mora é uma trilha de circuito. Ele nasce num ponto vazio, a ideia do cliente, percorre o caminho e termina num pixel aceso: o site no ar. E pixel aceso é luz acesa, sinal de que tem alguém morando ali. É o que você faz, desenhado numa letra só.</p>
<div class="dupla"><div class="painel preto">${ic('#fff', 330)}</div><div class="painel branco">${ic('#0b0b0b', 330)}</div></div>
<div class="secao"><p class="rotulo">A história no desenho</p><div class="historia">
<div><span class="n">01 · O PONTO VAZIO</span><b>A ideia</b><p>Todo projeto começa vazio: uma ideia, um negócio que ainda não está na internet.</p></div>
<div><span class="n">02 · A TRILHA</span><b>O caminho</b><p>O traço sobe, desce e sobe de novo, com as diagonais a 45° das trilhas do banner do site: é o trabalho de construir.</p></div>
<div><span class="n">03 · O PIXEL ACESO</span><b>O site no ar</b><p>O caminho termina no quadradinho cheio, o mesmo dos rótulos e listas do site. Luz acesa: o negócio agora mora na internet.</p></div>
</div></div>
<div class="secao"><p class="rotulo">Construção</p><div class="cons">${construcao}<ul>
<li><b>Grade a 45°.</b> As diagonais do M seguem o mesmo ângulo das trilhas de circuito do banner. O símbolo nasce da identidade que o site já tem.</li>
<li><b>Um traço só.</b> Hastes e diagonais com a mesma espessura, cantos vivos, como as letras do nome mora.</li>
<li><b>Os dois pontos de ligação.</b> O círculo vazado e o quadrado cheio têm o mesmo tamanho e a mesma base: começo e fim em equilíbrio.</li>
<li><b>Preto e branco.</b> Funciona numa cor só, do favicon ao cartão de visita.</li>
</ul></div></div>
<div class="secao"><p class="rotulo">De onde veio</p><div class="origem"><div>${trilha}Trilha do banner do site</div><span style="font-size:28px">→</span><div>${ic('#fff', 120, 2)}O M da mora</div></div></div>
<div class="secao"><p class="rotulo">Com o nome</p><div class="assina">${ic('#fff', 112, 0)}<div style="padding-bottom:20px">${nome('#fff', 52)}</div></div></div>
<div class="secao"><p class="rotulo">Tamanhos</p><div class="escada">${[160, 96, 64, 48, 32, 24, 16].map((t) => `<div>${ic('#0b0b0b', t, 3)}${t}px</div>`).join('')}</div></div>
<div class="secao"><p class="rotulo">Em uso</p><div class="usos">
<div class="uso"><div class="cab">${ic('#fff', 40, 2)}<span>Sobre</span><span>Competências</span><span>Projetos</span><span>Contato</span><span class="tel">(64) 99676-2701</span></div><div class="aba">${ic('#0b0b0b', 16, 3)}mora · Desenvolvimento web</div></div>
<div class="uso"><div class="app"><div><span class="tile" style="width:120px;height:120px">${ic('#fff', 78, 2)}</span>Celular</div><div><span class="tile" style="width:60px;height:60px">${ic('#fff', 38, 2)}</span>Atalho</div></div></div>
</div></div>
<div class="nota"><b>Sobre ser único:</b> não existe como garantir que ninguém no mundo já desenhou algo parecido, mas a combinação de M, trilha de circuito, ponto vazio e pixel aceso, ligada à história da mora, é bem própria. Antes de registrar, vale fazer a busca de marca no INPI.</div>
</div></body></html>`;
fs.writeFileSync('C:/Users/Gabriel/Desktop/site-curriculo/marca-nova/m-circuito.html', html); console.log('ok');
