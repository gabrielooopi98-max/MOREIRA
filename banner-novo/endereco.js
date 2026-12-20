// C · Endereço: digita e apaga nomes de negócios na barra de endereço.
// Com "reduzir movimento" ligado, fica parado em www.seunegocio.com.br.
(function () {
    const alvo = document.querySelector('.bn-endereco__nome');
    if (!alvo) return;
    const nomes = ['suabarbearia', 'suaconfeitaria', 'seustudio', 'sualoja', 'seunegocio'];
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        alvo.textContent = 'seunegocio';
        return;
    }
    let i = 0;
    let j = 0;
    let apagando = false;
    function passo() {
        const nome = nomes[i];
        if (!apagando) {
            j++;
            alvo.textContent = nome.slice(0, j);
            if (j === nome.length) {
                apagando = true;
                setTimeout(passo, 1800);
                return;
            }
            setTimeout(passo, 85);
            return;
        }
        j--;
        alvo.textContent = nome.slice(0, j);
        if (j === 0) {
            apagando = false;
            i = (i + 1) % nomes.length;
            setTimeout(passo, 400);
            return;
        }
        setTimeout(passo, 40);
    }
    alvo.textContent = '';
    setTimeout(passo, 600);
})();
