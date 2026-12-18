// ROLAGEM: os conteúdos aparecem suavemente quando entram na tela.
// - O que já está visível ao abrir a página não é escondido.
// - Itens de uma mesma lista aparecem um depois do outro.
// - Sem JavaScript, ou com "reduzir movimento" ligado no aparelho, tudo aparece normal.
(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;

    // [seletor, aparecer um depois do outro?]
    const alvos = [
        ['.info-sobre-mim > p', true],
        ['#competencias > h2', false],
        ['.intro-competencias', false],
        ['.servicos__abas', false],
        ['.servicos__paineis', false],
        ['.servicos__nota', false],
        ['.processo__titulo', false],
        ['.processo__passos > li', true],
        ['#projetos > h2', false],
        ['.cards-projetos-grid > *', true],
        ['.faq__intro', false],
        ['.faq__item', true],
        ['.contato__intro', false],
        ['.contato__pedido', false],
        ['.contato__cartoes', false],
        ['.rodape__contato', true],
        ['.rodape__meio', false],
        ['.rodape__logo-link', false],
        ['.rodape__base', false],
    ];

    const PASSO = 90; // ms entre um item e o próximo da mesma lista
    const elementos = [];

    alvos.forEach(([seletor, emSequencia]) => {
        document.querySelectorAll(seletor).forEach((el, i) => {
            if (getComputedStyle(el).display === 'contents') return; // sem caixa própria
            const caixa = el.getBoundingClientRect();
            if (caixa.top < window.innerHeight && caixa.bottom > 0) return; // já está na tela
            if (emSequencia) el.style.setProperty('--revelar-atraso', Math.min(i, 5) * PASSO + 'ms');
            el.classList.add('revelar');
            elementos.push(el);
        });
    });

    if (!elementos.length) return;
    document.documentElement.classList.add('js-revelar');

    // Depois de aparecer, tira as classes para o elemento voltar ao normal
    // (assim não atrapalha as transições próprias dele, como o hover)
    function terminar(el) {
        el.classList.remove('revelar', 'revelado');
        el.style.removeProperty('--revelar-atraso');
    }

    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
            if (!entrada.isIntersecting) return;
            const el = entrada.target;
            observador.unobserve(el);
            el.classList.add('revelado');
            const atraso = parseFloat(el.style.getPropertyValue('--revelar-atraso')) || 0;
            setTimeout(() => terminar(el), atraso + 900);
        });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    elementos.forEach((el) => observador.observe(el));

    // No fim da página, mostra o que ainda faltar (o rodapé fica colado na borda de baixo)
    function conferirFim() {
        if (window.innerHeight + window.scrollY < document.documentElement.scrollHeight - 4) return;
        elementos.forEach((el) => {
            if (!el.classList.contains('revelar') || el.classList.contains('revelado')) return;
            observador.unobserve(el);
            el.classList.add('revelado');
            setTimeout(() => terminar(el), 900);
        });
        window.removeEventListener('scroll', conferirFim);
    }
    window.addEventListener('scroll', conferirFim, { passive: true });
})();
