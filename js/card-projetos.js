// CRIA O CARD DE UM PROJETO
// Vitrine com o print do computador numa janela de navegador e, se houver,
// o print do celular por cima. Embaixo: número e tipo do projeto, nome,
// descrição e botão do site. Se o projeto tiver "recursos" em dados-projetos.js,
// aparece ao lado uma lista do que tem nele (categoria e recursos são opcionais)
function criarCardProjeto(projeto, indice = 0) {
    const card = document.createElement('article');
    card.classList.add('projeto');
    const endereco = new URL(projeto.links.verSite).host;
    const numero = String(indice + 1).padStart(2, '0');

    const categoria = projeto.categoria ? `<span class="projeto__categoria">${projeto.categoria}</span>` : '';
    const ficha = projeto.recursos && projeto.recursos.length ? `
        <div class="projeto__ficha">
            <span class="projeto__rotulo">O que tem no projeto</span>
            <ul class="projeto__lista">
                ${projeto.recursos.map((recurso) => `<li>${recurso}</li>`).join('')}
            </ul>
        </div>` : '';

    const celular = projeto.imagemCelular ? `
        <div class="projeto__celular">
            <img src="${projeto.imagemCelular}" alt="Projeto ${projeto.titulo} aberto no celular" class="projeto__imagem-celular" loading="lazy" decoding="async">
        </div>` : '';

    card.innerHTML = `
    <div class="projeto__vitrine">
        <div class="projeto__janela">
            <div class="projeto__barra" aria-hidden="true"><i></i><i></i><i></i><span>${endereco}</span></div>
            <img src="${projeto.imagem}" srcset="${projeto.imagem.replace('-1200.webp', '-640.webp')} 640w, ${projeto.imagem} 1200w"
                sizes="(min-width: 901px) 860px, 84vw" alt="Tela inicial do projeto ${projeto.titulo} no computador" class="projeto__imagem" loading="lazy" decoding="async">
        </div>${celular}
    </div>

    <div class="projeto__info${ficha ? '' : ' projeto__info--sem-ficha'}">
        <div class="projeto__texto">
            <p class="projeto__meta" aria-hidden="true"><span class="projeto__numero">${numero}</span>${categoria}</p>
            <h3 class="projeto__titulo">${projeto.titulo}</h3>
            <p class="projeto__descricao">${projeto.descricao}</p>
            <a href="${projeto.links.verSite}" class="projeto__botao" target="_blank" rel="noopener noreferrer"
                aria-label="Ver o site do projeto ${projeto.titulo} (abre em nova aba)">
                Ver site
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
            </a>
        </div>${ficha}
    </div>
    `;

    return card;
}

// RENDERIZA OS CARDS
function renderizarCards() {
    const container = document.querySelector('.cards-projetos-grid');

    projetos.forEach((projeto, indice) => {
        container.appendChild(criarCardProjeto(projeto, indice));
    });
}

// BOLINHAS DO CARROSSEL (aparecem só em telas menores)
function iniciarDots() {
    const container = document.querySelector('.cards-projetos-grid');
    const areaDots = document.querySelector('.area-dots');
    const cards = container.querySelectorAll('.projeto');

    // Com um projeto só não há o que passar
    container.classList.toggle('cards-projetos-grid--unico', cards.length === 1);
    if (cards.length < 2) {
        areaDots.hidden = true;
        return;
    }

    const dots = [...cards].map((card, indice) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'dot';
        dot.setAttribute('aria-label', `Ir para o projeto ${projetos[indice].titulo}`);
        dot.addEventListener('click', () => {
            container.scrollTo({ left: card.offsetLeft - container.offsetLeft, behavior: 'smooth' });
        });
        areaDots.appendChild(dot);
        return dot;
    });

    function marcarDotAtual() {
        const passo = cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : container.clientWidth;
        const rolagemMaxima = container.scrollWidth - container.clientWidth;
        const noFim = rolagemMaxima > 2 && container.scrollLeft >= rolagemMaxima - 2;
        const indice = noFim ? cards.length - 1 : Math.round(container.scrollLeft / passo);
        dots.forEach((dot, i) => {
            const ativo = i === indice;
            dot.classList.toggle('ativo', ativo);
            dot.setAttribute('aria-current', ativo ? 'true' : 'false');
        });
    }

    container.addEventListener('scroll', () => requestAnimationFrame(marcarDotAtual), { passive: true });
    marcarDotAtual();
}

renderizarCards();
iniciarDots();

// ANO ATUAL NO RODAPÉ
document.getElementById('ano-atual').textContent = new Date().getFullYear();
