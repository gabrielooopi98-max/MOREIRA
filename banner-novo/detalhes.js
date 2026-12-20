// Protótipos da rodada 4: medidas reais na dica do "inspecionar" e a última linha do editor.
(() => {
  const m = document.querySelector('.banner__m');
  const medida = document.querySelector('[data-medida]');
  const editor = document.querySelector('.det-editor');
  function ajustar() {
    if (medida && m) {
      const r = m.getBoundingClientRect();
      medida.textContent = `${Math.round(r.width)} × ${Math.round(r.height)}`;
    }
    if (editor) {
      const passo = parseFloat(getComputedStyle(editor).getPropertyValue('--passo'));
      const topo = parseFloat(getComputedStyle(editor).getPropertyValue('--topo'));
      const n = Math.floor((editor.clientHeight - 2 * topo) / passo);
      editor.style.setProperty('--ultima', n);
    }
  }
  addEventListener('resize', ajustar);
  if (m && !m.complete) m.addEventListener('load', ajustar);
  ajustar();
})();
