// CONTATO: botão de copiar o e-mail do cartão (ajuda quem não tem um
// programa de e-mail configurado). Mostra "E-mail copiado" por alguns segundos.
(() => {
    const botaoCopiar = document.querySelector('.contato__copiar');
    const aviso = document.querySelector('.contato__aviso');
    if (!botaoCopiar) return;

    let espera;

    async function copiar(texto) {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(texto);
            return;
        }
        // Alternativa para navegadores antigos ou página sem HTTPS
        const campo = document.createElement('textarea');
        campo.value = texto;
        campo.setAttribute('readonly', '');
        campo.style.position = 'fixed';
        campo.style.opacity = '0';
        document.body.append(campo);
        campo.select();
        const ok = document.execCommand('copy');
        campo.remove();
        if (!ok) throw new Error('não copiou');
    }

    botaoCopiar.addEventListener('click', async () => {
        clearTimeout(espera);
        try {
            await copiar(botaoCopiar.dataset.copiar);
            botaoCopiar.classList.add('contato__copiar--feito');
            aviso.textContent = 'E-mail copiado';
        } catch {
            aviso.textContent = 'Não foi possível copiar. O e-mail é ' + botaoCopiar.dataset.copiar + '.';
        }
        espera = setTimeout(() => {
            botaoCopiar.classList.remove('contato__copiar--feito');
            aviso.textContent = '';
        }, 2500);
    });
})();
