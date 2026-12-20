// Prancha do nome: node prancha-nome.cjs  ->  nome-mora.html
const fs = require('fs');
const { OPCOES, palavra, frase, svgPecas, f } = require('./nome-mora.cjs');
const { icone } = require('./gerar-site.cjs');
const antesB = fs.readFileSync(__dirname + '/mora-nome-preto.svg', 'utf8');
const { mAsas } = require('./m-anjo.cjs');
// detalhe: o ombro do M e o ombro do m são a mesma curva (raio = traço)
const detalhe = (() => {
  const M = mAsas(), n = palavra(OPCOES.asa.letras()), T = 11.5;
  const guia = 'fill="none" stroke="#8c8c8c" stroke-width="WIDTH" stroke-dasharray="DASH"';
  const g1 = guia.replace('WIDTH', '.5').replace('DASH', '2 1.6'), g2 = guia.replace('WIDTH', '.28').replace('DASH', '1.1 .9');
  const a = `<svg viewBox="-6 -6 50 50" width="170" height="170" aria-hidden="true"><path fill="#0b0b0b" d="${M.d}"/><circle cx="21" cy="21" r="21" ${g1}/><line x1="21" y1="21" x2="0" y2="21" stroke="#fff" stroke-width=".6"/><circle cx="21" cy="21" r="1" fill="#fff"/></svg>`;
  const b = `<svg viewBox="-3.3 -3.3 27.4 27.4" width="170" height="170" aria-hidden="true">${n.pecas.map((p) => `<path fill="#0b0b0b"${p.ev ? ' fill-rule="evenodd"' : ''} d="${p.d}"/>`).join('')}<circle cx="${T}" cy="${T}" r="${T}" ${g2}/><line x1="${T}" y1="${T}" x2="0" y2="${T}" stroke="#fff" stroke-width=".33"/><circle cx="${T}" cy="${T}" r=".55" fill="#fff"/></svg>`;
  return `<div class="detalhe"><div>${a}<span>No símbolo</span></div><b>=</b><div>${b}<span>No nome</span></div><p><b>A mesma curva.</b> Nos dois, o canto de fora é um quarto de círculo com o raio igual à espessura do traço, e o canto de dentro fica vivo. É isso que faz o nome e o símbolo parecerem da mesma família.</p></div>`;
})();

// assinatura: M (85 de altura) + nome (60) apoiado na linha das pontas das asas; completa = com a frase
function assinatura(chave, { completo = false, cor = '#fff', alt = 60 } = {}) {
  const I = 85, gap = 22.5, ic = icone(I);
  const n = chave === 'antes' ? null : palavra(OPCOES[chave].letras());
  const x = ic.w + gap;
  let nomeSvg, largura;
  if (n) {
    const y = completo ? 0 : I - n.H;
    nomeSvg = `<g transform="translate(${f(x)} ${f(y)})">${n.pecas.map((p) => `<path fill="${cor}"${p.ev ? ' fill-rule="evenodd"' : ''} d="${p.d}"/>`).join('')}</g>`;
    largura = n.largura;
    if (completo) { const fr = frase('DESENVOLVIMENTO WEB', n.largura, OPCOES[chave].frase); nomeSvg += `<g transform="translate(${f(x)} ${f(I - 11)})">${fr.pecas.map((p) => `<path fill="${cor}"${p.ev ? ' fill-rule="evenodd"' : ''} d="${p.d}"/>`).join('')}</g>`; }
  } else {
    largura = 280; nomeSvg = `<g transform="translate(${f(x)} ${I - 60})">${antesB.replace(/<\/?svg[^>]*>/g, '').replace(/#0b0b0b/g, cor)}</g>`;
  }
  const w = x + largura + 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f(w)} ${I + 2}" height="${alt}" style="width:auto;display:block" aria-hidden="true"><path fill="${cor}" d="${ic.peca.d}"/>${nomeSvg}</svg>`;
}
function soNome(chave, cor, alt) { const n = palavra(OPCOES[chave].letras()); return svgPecas(n.pecas, n.largura, n.H + 2, cor, ` style="height:${alt}px;width:auto;display:block" aria-hidden="true"`).replace(/ width="[^"]+" height="[^"]+"/, ''); }

const C = [
  { k: 'asa', n: 'A', rec: true, txt: 'As letras continuam firmes, com a base reta, mas os cantos de cima ficam redondos, com o raio igual à espessura do traço: a mesma regra dos ombros do M. O m ganha dois ombros, como o M do ícone. É a que mais parece da mesma família.' },
  { k: 'chanfro', n: 'B', txt: 'Os mesmos cantos, cortados a 45°, no ângulo dos braços e dos pés do M. Fica mais afiada, com cara de tecnologia, mas mais dura ao lado das curvas do M.' },
  { k: 'redonda', n: 'C', txt: 'Geométrica clássica: arcos no m e no r, o redondo e a de um andar. É a mais simpática e fácil de ler, mas se parece mais com uma fonte comum.' },
];
const pontos = `<svg viewBox="0 0 120 40" width="180" height="60" aria-hidden="true"><rect x="14" y="14" width="16" height="16" fill="#fff"/><path d="M52 22H72M66 16L72 22L66 28" stroke="#8c8c8c" stroke-width="1.6" fill="none"/><path d="M100 10L112 22L100 34L88 22Z" fill="#fff"/></svg>`;
const html = `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>mora: o nome</title>
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box}body{margin:0;background:#f5f5f5;color:#0b0b0b;font-family:Outfit,system-ui,sans-serif}
.pagina{max-width:1240px;margin:0 auto;padding:56px 40px 80px}
.rotulo{display:flex;align-items:center;gap:10px;margin:0 0 14px;color:#5c5c5c;font-size:12px;font-weight:600;letter-spacing:.16em;text-transform:uppercase}.rotulo::before{content:"";width:6px;height:6px;background:#0b0b0b}
h1{margin:0 0 12px;font-size:44px;letter-spacing:-.02em}.sub{margin:0 0 40px;max-width:820px;color:#4b4b4b;font-size:18px;line-height:1.6}
.antes{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:56px}.antes>div{display:grid;justify-items:center;align-content:center;gap:22px;min-height:230px;background:#0b0b0b;color:#8c8c8c;font-size:12px;letter-spacing:.14em;text-transform:uppercase}.antes b{color:#fff;font-weight:600}
.caminho{margin-bottom:60px;padding-top:34px;border-top:1px solid #dcdcdc}
.cab{display:flex;align-items:center;gap:14px;margin-bottom:12px}.letra{display:grid;place-items:center;width:36px;height:36px;background:#0b0b0b;color:#fff;font-weight:600}
.cab h2{margin:0;font-size:30px;letter-spacing:-.02em}.rec{padding:6px 10px;border:1px solid #0b0b0b;font-size:12px;font-weight:600;letter-spacing:.12em;text-transform:uppercase}
.txt{max-width:840px;margin:0 0 20px;color:#3a3a3a;font-size:16.5px;line-height:1.65}
.grade{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.painel{display:grid;place-items:center;min-height:210px;padding:30px;border:1px solid #e2e2e2}.preto{background:#0b0b0b;border-color:#0b0b0b}.branco{background:#fff}
.linha{grid-column:1/-1;display:flex;align-items:center;justify-content:space-around;gap:24px;padding:26px 30px;background:#0b0b0b}
.linha div{display:grid;justify-items:center;gap:10px;color:#8c8c8c;font-size:11px;letter-spacing:.14em;text-transform:uppercase}
.ponto{display:flex;align-items:center;gap:32px;margin-bottom:56px;padding:26px 30px;background:#0b0b0b;color:#cfcfcf;font-size:16px;line-height:1.6}.ponto b{color:#fff}
.detalhe{grid-column:1/-1;display:flex;align-items:center;gap:30px;padding:26px 30px;background:#fff;border:1px solid #e2e2e2}.detalhe>div{display:grid;justify-items:center;gap:10px;color:#8c8c8c;font-size:11px;letter-spacing:.14em;text-transform:uppercase}.detalhe>b{font-size:28px;color:#8c8c8c;font-weight:400}.detalhe p{margin:0 0 0 12px;max-width:440px;color:#3a3a3a;font-size:16px;line-height:1.6}.detalhe p b{color:#0b0b0b}
.nota{padding:20px 22px;background:#fff;border:1px solid #e2e2e2;color:#3a3a3a;font-size:15px;line-height:1.6}
</style></head><body><div class="pagina">
<p class="rotulo">mora · o nome</p>
<h1>O nome com o mesmo desenho do M</h1>
<p class="sub">O M ganhou ombros de asa, cortes a 45° e o pixel em losango, mas o nome continuava no estilo quadrado de antes, e os dois não conversavam. Aqui estão três jeitos de redesenhar o <b>mora.</b> com as regras do M.</p>
<div class="antes"><div>${assinatura('antes', { alt: 70 })}<span><b>Antes</b> · letras quadradas, estilo pixel</span></div><div>${assinatura('asa', { alt: 70 })}<span><b>Depois (A)</b> · as mesmas regras do M</span></div></div>
<div class="ponto">${pontos}<p style="margin:0"><b>Em todas as opções, o ponto final vira o losango:</b> o mesmo pixel que fica no coração do M. O nome passa a terminar com a marca.</p></div>
${C.map((x) => `<section class="caminho">
<div class="cab"><span class="letra">${x.n}</span><h2>${OPCOES[x.k].t}</h2>${x.rec ? '<span class="rec">Minha recomendação</span>' : ''}</div>
<p class="txt">${x.txt}</p>
<div class="grade">
<div class="painel branco">${soNome(x.k, '#0b0b0b', 96)}</div>
<div class="painel preto">${assinatura(x.k, { alt: 84 })}</div>
<div class="linha">
<div>${assinatura(x.k, { completo: true, alt: 64 })}Cartão e rodapé</div>
<div>${assinatura(x.k, { alt: 30 })}Pequena</div>
<div>${soNome(x.k, '#fff', 18)}Só o nome</div>
</div>
${x.rec ? detalhe : ''}</div></section>`).join('')}
<div class="nota">Depois que você escolher, eu aplico o nome novo no banner, nos cartões de visita e no rodapé, junto com o M.</div>
</div></body></html>`;
fs.writeFileSync(__dirname + '/nome-mora.html', html); console.log('ok');
