// Modelo E3: o M cheio de losangos pequenos, o mesmo "pixel" do coração da marca.
// De tempos em tempos o coração bate duas vezes (tum-tum) e um pulso atravessa o M,
// do coração até os pés. Com "reduzir movimento" o desenho fica parado.
(() => {
    const caixa = document.querySelector('.bn-mgrande--pixels');
    if (!caixa) return;
    const tela = caixa.querySelector('canvas');
    const coracao = caixa.querySelector('.bn-mgrande__pulsa');
    const ctx = tela.getContext('2d');

    const L = 104, A = 80;          // medidas do M, as mesmas do SVG
    const P = 3;                  // distância entre um losango e outro
    const CX = 52, CY = 12.67;      // centro do coração
    const BASE = 0.4;              // tamanho do losango parado (1 = encostam uns nos outros)
    const CICLO = 5000;             // tempo entre uma batida e a próxima (ms)
    const VEL = 0.046;              // velocidade do pulso (medidas do M por ms)
    const LARG = 4.4;               // largura do pulso
    const ALCANCE = 96;             // distância em que o pulso some
    const FIM = 340 + (ALCANCE + 3 * LARG) / VEL;

    // centros dos losangos: linhas desencontradas, como um ladrilho de losangos
    const pontos = [];
    for (let j = -1; (j * P) / 2 <= A + P; j++) {
        for (let i = -1; i * P <= L + P; i++) {
            const x = i * P + (Math.abs(j) % 2 ? P / 2 : 0);
            const y = (j * P) / 2;
            pontos.push(x, y, Math.hypot(x - CX, y - CY));
        }
    }

    let escala = 1;
    function medir() {
        const r = caixa.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        tela.width = Math.max(1, Math.round(r.width * dpr));
        tela.height = Math.max(1, Math.round(r.height * dpr));
        escala = tela.width / L;
    }

    // t = tempo desde a batida (ms); t < 0 desenha o M parado
    function desenhar(t) {
        const r1 = t >= 0 ? (t - 60) * VEL : -1e3;
        const r2 = t >= 0 ? (t - 340) * VEL : -1e3;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, tela.width, tela.height);
        ctx.setTransform(escala, 0, 0, escala, 0, 0);
        ctx.fillStyle = '#f5f5f5';
        ctx.beginPath();
        for (let k = 0; k < pontos.length; k += 3) {
            const x = pontos[k], y = pontos[k + 1], d = pontos[k + 2];
            let s = BASE;
            const queda = 1 - d / ALCANCE;
            if (queda > 0) {
                const a = (d - r1) / LARG, b = (d - r2) / LARG;
                s += (0.46 * Math.exp(-a * a) + 0.28 * Math.exp(-b * b)) * queda;
            }
            const r = (Math.min(s, 0.96) * P) / 2;
            ctx.moveTo(x, y - r);
            ctx.lineTo(x + r, y);
            ctx.lineTo(x, y + r);
            ctx.lineTo(x - r, y);
            ctx.closePath();
        }
        ctx.fill();

        const batida = t >= 0
            ? 0.09 * Math.exp(-(((t - 70) / 55) ** 2)) + 0.05 * Math.exp(-(((t - 350) / 60) ** 2))
            : 0;
        coracao.style.transform = batida > 0.001 ? `scale(${(1 + batida).toFixed(4)})` : '';
    }

    const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visivel = true, quadro = 0, inicio = 0, parado = false;

    function passo(agora) {
        quadro = 0;
        if (!visivel || reduzir.matches) return;
        const t = (agora - inicio) % CICLO;
        if (t < FIM) {
            desenhar(t);
            parado = false;
        } else if (!parado) {
            desenhar(-1);
            parado = true;
        }
        quadro = requestAnimationFrame(passo);
    }

    function comecar() {
        if (quadro || !visivel || reduzir.matches) return;
        // a primeira batida vem logo depois que o banner aparece
        inicio = performance.now() + 700;
        quadro = requestAnimationFrame(passo);
    }

    function parar() {
        if (quadro) cancelAnimationFrame(quadro);
        quadro = 0;
        desenhar(-1);
    }

    medir();
    desenhar(-1);

    new ResizeObserver(() => {
        medir();
        if (!quadro) desenhar(-1);
    }).observe(caixa);

    new IntersectionObserver(([e]) => {
        visivel = e.isIntersecting;
        if (visivel) comecar(); else parar();
    }).observe(caixa);

    reduzir.addEventListener('change', () => (reduzir.matches ? parar() : comecar()));
})();
