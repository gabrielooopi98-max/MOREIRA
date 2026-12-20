const fs = require('fs');
const { D, ic, P3, vbQuadrado } = require('C:/Users/Gabriel/Desktop/site-curriculo/marca-nova/direcoes-m.cjs');
const f = (n) => Math.round(n * 100) / 100;
const poli = (pp) => 'M' + pp.map((p) => p.map(f).join(' ')).join('L') + 'Z';
const nomeB = fs.readFileSync('C:/Users/Gabriel/Desktop/site-curriculo/marca-nova/mora-nome-preto.svg', 'utf8');
const nome = (cor, h) => nomeB.replace(/#0b0b0b/g, cor).replace('<svg ', `<svg height="${h}" style="width:auto;display:block" `);
const KUBO = { H: 1.32, t: 0.33 };
// sequência do cubo: pixel -> cubo -> M
const seqPixel = `<svg viewBox="-10 -10 120 120" width="120" height="120"><rect x="22" y="22" width="56" height="56" fill="#fff"/></svg>`;
const cuboCheio = (() => { const g = 0.06; const top = [[g, g, 0], [1, g, 0], [1, 1, 0], [g, 1, 0]]; const esq = [[1, 0, g], [0, 0, g], [0, 0, 1.32], [1, 0, 1.32]]; const dir = [[0, g, g], [0, 1, g], [0, 1, 1.32], [0, g, 1.32]];
  const all = [top, esq, dir].map((q) => q.map((p) => P3(...p))); const xs = all.flat(); const vb = vbQuadrado([Math.min(...xs.map((p) => p[0])), Math.min(...xs.map((p) => p[1])), Math.max(...xs.map((p) => p[0])), Math.max(...xs.map((p) => p[1]))], 14);
  return `<svg viewBox="${vb}" width="120" height="120"><path fill="#fff" d="${all.map(poli).join('')}"/></svg>`; })();
const seta = '<span class="seta">→</span>';
const C = [
  { id: 'cubo', n: 'A', t: 'O cubo', rec: true, op: KUBO,
    txt: 'O pixel, o quadradinho que marca todo o site, ganha volume e vira um cubo. As paredes da frente do cubo se abrem e desenham o M, e a tampa continua sendo o pixel. Um bloco, uma construção, um lugar para o negócio morar.',
    extra: `<div class="seq"><div>${seqPixel}<span>O pixel</span></div>${seta}<div>${cuboCheio}<span>Ganha volume</span></div>${seta}<div>${ic(D.cubo, '#fff', '#0b0b0b', 120, KUBO)}<span>Vira o M</span></div></div>` },
  { id: 'fio', n: 'B', t: 'O fio de seda', op: {},
    txt: 'Moreira vem de amoreira, a árvore que alimenta o bicho-da-seda, chamado Bombyx mori ("da amoreira"). Dele vem o fio de seda, e de fios se faz uma teia, em inglês: web. O M é desenhado por um fio só, que vai e volta três vezes.',
    extra: `<div class="chips"><span>Amoreira</span>→<span>Bicho-da-seda</span>→<span>Fio</span>→<span>Teia · web</span></div>` },
  { id: 'pixel', n: 'C', t: 'O pixel no coração', op: {},
    txt: 'Um M firme, com o pixel do site encaixado bem no meio, no V da letra. É o caminho mais simples e direto: forte em qualquer tamanho.', extra: '' },
];
const html = `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>mora: três caminhos para o M</title>
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box}body{margin:0;background:#f5f5f5;color:#0b0b0b;font-family:Outfit,system-ui,sans-serif}
.pagina{max-width:1240px;margin:0 auto;padding:56px 40px 80px}
.rotulo{display:flex;align-items:center;gap:10px;margin:0 0 14px;color:#5c5c5c;font-size:12px;font-weight:600;letter-spacing:.16em;text-transform:uppercase}.rotulo::before{content:"";width:6px;height:6px;background:#0b0b0b}
h1{margin:0 0 12px;font-size:44px;letter-spacing:-.02em}.sub{margin:0 0 48px;max-width:780px;color:#4b4b4b;font-size:18px;line-height:1.6}
.caminho{margin-bottom:64px;padding-top:36px;border-top:1px solid #dcdcdc}
.cab{display:flex;align-items:center;gap:14px;margin-bottom:14px}.letra{display:grid;place-items:center;width:36px;height:36px;background:#0b0b0b;color:#fff;font-weight:600}
.cab h2{margin:0;font-size:30px;letter-spacing:-.02em}.rec{padding:6px 10px;border:1px solid #0b0b0b;font-size:12px;font-weight:600;letter-spacing:.12em;text-transform:uppercase}
.txt{max-width:820px;margin:0 0 22px;color:#3a3a3a;font-size:16.5px;line-height:1.65}
.grade{display:grid;grid-template-columns:1.1fr 1.1fr 1fr;gap:16px}
.painel{display:grid;place-items:center;min-height:330px;border:1px solid #e2e2e2}.preto{background:#0b0b0b;border-color:#0b0b0b}.branco{background:#fff}
.lado{display:grid;gap:16px;align-content:stretch}
.caixa{display:flex;align-items:center;justify-content:center;gap:16px;padding:18px;border:1px solid #e2e2e2;background:#fff}
.caixa.escura{background:#0b0b0b;border-color:#0b0b0b}
.caixa.tam{align-items:flex-end}.tam div{display:grid;justify-items:center;gap:6px;font-size:11px;color:#8c8c8c}
.tile{display:grid;place-items:center;background:#0b0b0b;border-radius:22%}
.seq{display:flex;align-items:center;justify-content:center;gap:22px;margin-top:16px;padding:22px;background:#0b0b0b;color:#8c8c8c;font-size:12px;letter-spacing:.14em;text-transform:uppercase}
.seq div{display:grid;justify-items:center;gap:8px}.seta{color:#8c8c8c;font-size:24px}
.chips{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-top:16px;color:#8c8c8c}.chips span{padding:8px 14px;background:#fff;border:1px solid #e2e2e2;color:#0b0b0b;font-size:14px;font-weight:500}
.nota{padding:22px 24px;background:#fff;border:1px solid #e2e2e2;color:#3a3a3a;font-size:16px;line-height:1.6}
</style></head><body><div class="pagina">
<p class="rotulo">mora · o símbolo</p>
<h1>Três caminhos para o M</h1>
<p class="sub">Em vez de mais um desenho isolado, três ideias bem diferentes, cada uma com uma história de verdade por trás. Escolha o caminho que mais tem a ver com você, que eu levo até o fim.</p>
${C.map((x) => `<section class="caminho">
<div class="cab"><span class="letra">${x.n}</span><h2>${x.t}</h2>${x.rec ? '<span class="rec">Minha recomendação</span>' : ''}</div>
<p class="txt">${x.txt}</p>
<div class="grade">
<div class="painel preto">${ic(D[x.id], '#fff', '#0b0b0b', 250, x.op)}</div>
<div class="painel branco">${ic(D[x.id], '#0b0b0b', '#fff', 250, x.op)}</div>
<div class="lado">
<div class="caixa escura">${ic(D[x.id], '#fff', '#0b0b0b', 64, x.op)}${nome('#fff', 30)}</div>
<div class="caixa tam">${[48, 32, 24, 16].map((t) => `<div>${ic(D[x.id], '#0b0b0b', '#fff', t, x.op)}${t}px</div>`).join('')}</div>
<div class="caixa"><span class="tile" style="width:84px;height:84px">${ic(D[x.id], '#fff', '#0b0b0b', 58, x.op)}</span><span class="tile" style="width:44px;height:44px">${ic(D[x.id], '#fff', '#0b0b0b', 30, x.op)}</span></div>
</div></div>${x.extra}</section>`).join('')}
<div class="nota"><b>Se nenhum desses for o caminho:</b> me mande o nome de 2 ou 3 marcas que você acha top, de qualquer área, para eu entender o estilo que você curte. Com isso eu acerto bem mais rápido.</div>
</div></body></html>`;
fs.writeFileSync('C:/Users/Gabriel/Desktop/site-curriculo/marca-nova/caminhos-m.html', html); console.log('ok');
