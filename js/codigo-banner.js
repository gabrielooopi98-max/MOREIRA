// BANNER: TELÃO DE CÓDIGO À DIREITA + DESENHOS À ESQUERDA
// À direita, uma tela de editor em perspectiva com um código fictício rolando devagar.
// À esquerda, nos espaços vazios em volta do texto: listras, uma barra amarela,
// uma linha de circuito, números binários e uma moldura com ×.
// Tudo decorativo (escondido de leitores de tela). Quem pediu menos movimento
// vê tudo parado.
(function () {
    const banner = document.querySelector('.area-cabeçalho');
    if (!banner) return;

    const menosMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Código fictício (agenda de uma barbearia), só para ilustrar
    const CODIGO = `import { salvarAgendamento } from './api.js';

const servicos = [
    { nome: "Corte masculino", preco: 45, duracao: 30 },
    { nome: "Barba completa", preco: 35, duracao: 20 },
    { nome: "Corte + barba", preco: 70, duracao: 50 },
];

// SOMA O VALOR DOS SERVIÇOS ESCOLHIDOS
function calcularTotal(itens) {
    return itens.reduce((total, item) => total + item.preco, 0);
}

async function buscarHorarios(data) {
    const resposta = await fetch('/api/horarios?data=' + data);
    if (!resposta.ok) throw new Error("Não foi possível carregar");
    return resposta.json();
}

// MONTA A LISTA DE SERVIÇOS NA TELA
function renderizarServicos(lista) {
    const container = document.querySelector('#servicos');
    container.innerHTML = '';

    lista.forEach(servico => {
        const item = document.createElement('li');
        item.textContent = servico.nome + ' - R$ ' + servico.preco;
        container.appendChild(item);
    });
}

renderizarServicos(servicos);
`;

    const escapar = (texto) => texto.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    // Destaque de sintaxe simples: comentários, textos, palavras-chave, funções e números
    function colorir(codigo) {
        const regra = /(\/\/.*$)|("[^"]*"|'[^']*')|\b(const|let|function|return|if|async|await|import|from|new|throw)\b|\b([A-Za-z_]\w*)(?=\()|\b(\d+)\b/gm;
        let html = '';
        let ultimo = 0;
        codigo.replace(regra, (trecho, comentario, texto, palavra, funcao, numero, posicao) => {
            html += escapar(codigo.slice(ultimo, posicao));
            const classe = comentario ? 'c' : texto ? 's' : palavra ? 'k' : funcao ? 'f' : 'n';
            html += `<span class="cod-${classe}">${escapar(trecho)}</span>`;
            ultimo = posicao + trecho.length;
            return trecho;
        });
        return html + escapar(codigo.slice(ultimo));
    }

    function criar(tag, classe, texto) {
        const elemento = document.createElement(tag);
        if (classe) elemento.className = classe;
        if (texto) elemento.textContent = texto;
        return elemento;
    }

    // ---------- Telão de código (direita) ----------
    const barra = criar('div', 'editor__barra');
    ['app.js', 'servicos.js', 'estilo.css'].forEach((nome, i) => {
        barra.append(criar('span', i === 0 ? 'editor__aba editor__aba--ativa' : 'editor__aba', nome));
    });

    const arvore = criar('div', 'editor__arvore');
    [
        ['MEU-PROJETO', 'pasta'],
        ['public', 'pasta'],
        ['src', 'pasta'],
        ['api.js', 'arquivo'],
        ['app.js', 'arquivo ativo'],
        ['servicos.js', 'arquivo'],
        ['index.html', 'raiz'],
        ['estilo.css', 'raiz'],
        ['package.json', 'raiz'],
    ].forEach(([nome, tipo]) => {
        arvore.append(criar('span', 'editor__item ' + tipo.split(' ').map((c) => 'editor__item--' + c).join(' '), nome));
    });

    // 4 cópias: a animação sobe uma cópia (25%) e recomeça sem emenda
    const linhas = colorir(CODIGO)
        .split('\n')
        .map((linha, i) => `<span class="editor__linha"><span class="editor__numero">${i + 1}</span>${linha || ' '}</span>`)
        .join('');
    const rolagem = criar('pre', 'editor__rolagem');
    rolagem.innerHTML = linhas.repeat(4);
    const codigo = criar('div', 'editor__codigo');
    codigo.append(rolagem);

    const corpo = criar('div', 'editor__corpo');
    corpo.append(arvore, codigo);

    const status = criar('div', 'editor__status');
    ['main', 'JavaScript', 'UTF-8'].forEach((texto) => status.append(criar('span', '', texto)));

    const editor = criar('div', 'editor');
    editor.append(barra, corpo, status);

    const telao = criar('div', 'codigo-fundo');
    telao.setAttribute('aria-hidden', 'true');
    telao.append(editor, criar('div', 'codigo-fundo__desfoque'));

    // ---------- Desenhos (esquerda) ----------
    const desenhos = criar('div', 'banner-desenhos');
    desenhos.setAttribute('aria-hidden', 'true');

    ['listras', 'barra-amarela'].forEach((nome) => {
        desenhos.append(criar('span', `banner-desenhos__${nome}`));
    });

    // Linha de circuito com binários embaixo dos botões
    const SVG = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(SVG, 'svg');
    svg.setAttribute('class', 'banner-desenhos__circuito');
    svg.setAttribute('viewBox', '0 0 440 110');

    const CAMINHO = 'M6 26 H150 L180 56 H300 L330 26 H430';
    svg.innerHTML = `
        <path d="${CAMINHO}" />
        <circle class="banner-desenhos__ponta" cx="6" cy="26" r="5" />
        <circle class="banner-desenhos__ponta" cx="430" cy="26" r="5" />
        <rect x="24" y="70" width="30" height="9" fill="#3e63dd" />
        <text x="240" y="96" class="banner-desenhos__binario">0010100010</text>
    `;

    if (!menosMovimento) {
        const ponto = document.createElementNS(SVG, 'circle');
        ponto.setAttribute('r', '2.5');
        ponto.setAttribute('class', 'banner-desenhos__pulso');
        const movimento = document.createElementNS(SVG, 'animateMotion');
        movimento.setAttribute('dur', '6s');
        movimento.setAttribute('repeatCount', 'indefinite');
        movimento.setAttribute('path', CAMINHO);
        ponto.appendChild(movimento);
        svg.appendChild(ponto);
    }

    const moldura = criar('span', 'banner-desenhos__moldura');
    moldura.append(criar('span', 'banner-desenhos__x'));

    // Detalhes nos cantos: cantoneiras em "L" e uma cruzinha
    ['canto canto--cima', 'canto canto--baixo', 'mira'].forEach((nome) => {
        desenhos.append(criar('span', nome.split(' ').map((c) => `banner-desenhos__${c}`).join(' ')));
    });

    // Linha vertical na margem esquerda, saindo do canto de baixo
    const trilho = document.createElementNS(SVG, 'svg');
    trilho.setAttribute('class', 'banner-desenhos__trilho');
    trilho.setAttribute('viewBox', '0 0 40 380');
    const CAMINHO_TRILHO = 'M12 380 V230 L28 214 V96 L12 80 V6';
    trilho.innerHTML = `
        <path d="${CAMINHO_TRILHO}" />
        <circle class="banner-desenhos__ponta" cx="12" cy="6" r="5" />
    `;
    if (!menosMovimento) {
        const ponto = document.createElementNS(SVG, 'circle');
        ponto.setAttribute('r', '2.5');
        ponto.setAttribute('class', 'banner-desenhos__pulso');
        const movimento = document.createElementNS(SVG, 'animateMotion');
        movimento.setAttribute('dur', '7s');
        movimento.setAttribute('repeatCount', 'indefinite');
        movimento.setAttribute('path', CAMINHO_TRILHO);
        ponto.appendChild(movimento);
        trilho.appendChild(ponto);
    }

    desenhos.append(svg, moldura, trilho);

    banner.prepend(telao, desenhos);
})();

// NOME DIGITADO: quando o site abre, o nome aparece letra por letra com o
// cursor andando junto, como num editor de código. O espaço de cada letra já
// fica reservado (só fica invisível), então nada pula na tela. Leitores de tela
// leem o nome inteiro, e quem pediu menos movimento vê o nome pronto.
(function () {
    const titulo = document.getElementById('inicio');
    const cursor = titulo && titulo.querySelector('.cursor-nome');
    if (!cursor) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    titulo.setAttribute('aria-label', titulo.textContent.replace(/\s+/g, ' ').trim());

    // Separa cada letra do nome num span próprio
    const letras = [];
    const percurso = document.createTreeWalker(titulo, NodeFilter.SHOW_TEXT);
    const textos = [];
    while (percurso.nextNode()) textos.push(percurso.currentNode);

    textos.forEach(function (texto) {
        if (!texto.textContent.trim()) return;
        const pedacos = document.createDocumentFragment();
        for (const caractere of texto.textContent) {
            const letra = document.createElement('span');
            letra.className = 'letra-nome';
            letra.setAttribute('aria-hidden', 'true');
            letra.textContent = caractere;
            pedacos.appendChild(letra);
            letras.push(letra);
        }
        texto.replaceWith(pedacos);
    });

    titulo.classList.add('nome-digitando');
    letras[0].before(cursor);

    let posicao = 0;
    function proximaLetra() {
        const letra = letras[posicao];
        letra.classList.add('letra-nome--visivel');
        letra.after(cursor);
        posicao++;

        if (posicao >= letras.length) {
            titulo.classList.remove('nome-digitando');
            titulo.classList.add('nome-digitado');
            return;
        }

        // Pausa um pouco no fim de cada palavra
        const pausa = letra.textContent === ' ' || !letra.nextElementSibling ? 160 : 55;
        setTimeout(proximaLetra, pausa);
    }

    setTimeout(proximaLetra, 450);
})();
