// CABEÇALHO: link da seção atual destacado + borda ao rolar a página
(function () {
    const topo = document.querySelector('.topo');

    // Destaca no cabeçalho o link da seção que está no meio da tela
    const links = [...document.querySelectorAll('.links-navegacao a[href^="#"]')];
    const secoes = links.map((link) => document.querySelector(link.getAttribute('href'))).filter(Boolean);

    function marcarLink(id) {
        links.forEach((link) => {
            const ativo = link.getAttribute('href') === '#' + id;
            link.classList.toggle('link-ativo', ativo);
            if (ativo) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
        });
    }

    // A seção atual é a última cujo topo já passou do meio da tela
    let agendado = false;
    function atualizarLink() {
        agendado = false;
        const meio = window.innerHeight / 2;
        const passadas = secoes.filter((secao) => secao.getBoundingClientRect().top <= meio);
        const atual = passadas[passadas.length - 1];
        marcarLink(atual ? atual.id : '');
    }

    window.addEventListener('scroll', () => {
        if (!agendado) {
            agendado = true;
            requestAnimationFrame(atualizarLink);
        }
    }, { passive: true });
    window.addEventListener('resize', atualizarLink);
    atualizarLink();

    // Linha embaixo do cabeçalho só depois de rolar
    function marcarRolagem() {
        topo.classList.toggle('topo--rolou', window.scrollY > 8);
    }

    window.addEventListener('scroll', marcarRolagem, { passive: true });
    marcarRolagem();

    // Botão do WhatsApp: aparece depois do banner e some no contato e no rodapé,
    // onde já existem botões de WhatsApp
    const whats = document.querySelector('.whats-flutuante');
    const areas = [
        document.querySelector('.area-cabeçalho'),
        document.querySelector('.area-contato'),
        document.querySelector('footer'),
    ].filter(Boolean);

    if (whats && 'IntersectionObserver' in window) {
        const visiveis = new Set();
        const observador = new IntersectionObserver((entradas) => {
            entradas.forEach((entrada) => {
                if (entrada.isIntersecting) visiveis.add(entrada.target);
                else visiveis.delete(entrada.target);
            });
            whats.classList.toggle('whats-flutuante--visivel', visiveis.size === 0);
        }, { rootMargin: '0px 0px -20px 0px' });
        areas.forEach((area) => observador.observe(area));
    }
})();
