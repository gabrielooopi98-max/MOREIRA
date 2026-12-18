// SERVIÇOS: abas acessíveis (clique, setas, Home e End)
// Sem JavaScript, os três painéis aparecem um embaixo do outro
(() => {
    const raiz = document.querySelector('.servicos');
    if (!raiz) return;

    const abas = [...raiz.querySelectorAll('[role="tab"]')];
    const paineis = abas.map((aba) => document.getElementById(aba.getAttribute('aria-controls')));

    function ativar(indice, focar) {
        abas.forEach((aba, i) => {
            const ativa = i === indice;
            aba.setAttribute('aria-selected', String(ativa));
            aba.tabIndex = ativa ? 0 : -1;
            paineis[i].classList.toggle('servico-painel--ativo', ativa);
            paineis[i].toggleAttribute('inert', !ativa);
        });
        if (focar) abas[indice].focus();
    }

    abas.forEach((aba, i) => {
        aba.addEventListener('click', () => ativar(i, false));
        aba.addEventListener('keydown', (evento) => {
            const teclas = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: abas.length - 1 };
            if (!(evento.key in teclas)) return;
            evento.preventDefault();
            ativar((teclas[evento.key] + abas.length) % abas.length, true);
        });
    });

    ativar(0, false);
    raiz.classList.add('servicos--pronto');
})();
