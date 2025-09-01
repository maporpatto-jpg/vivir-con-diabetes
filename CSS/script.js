/* JS/script.js
   Vivir con Diabetes — utilidades de UI + accesibilidad
   - Sincroniza --hero-scale con el zoom de texto (REM)
   - Expone --header-h con la altura real del <header> (para anclas)
   - Enfoca el <main> al usar el skip-link
   - Asegura scroll-margin-top en secciones con id
*/
(() => {
  const root = document.documentElement;

  // -------------------------------
  // 1) HERO: escalar imagen según zoom de texto (REM)
  // -------------------------------
  const BASE_REM = 16; // tamaño base de fuente del navegador

  function setHeroScale() {
    const rem = parseFloat(getComputedStyle(root).fontSize) || BASE_REM;
    const scale = rem / BASE_REM;
    root.style.setProperty('--hero-scale', String(scale));
  }

  // Observa cambios que suelen modificar el REM o layout
  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(() => setHeroScale());
    ro.observe(root);
  }
  window.addEventListener('resize', setHeroScale);
  window.addEventListener('orientationchange', setHeroScale);

  // -------------------------------
  // 2) HEADER: publicar su altura en --header-h para offsets de anclas
  // -------------------------------
  function setHeaderVar() {
    const header = document.querySelector('header');
    if (!header) return;
    const h = Math.ceil(header.getBoundingClientRect().height);
    root.style.setProperty('--header-h', h + 'px');
  }

  let resizeTimer = null;
  function onResize() {
    setHeroScale();
    setHeaderVar();
  }

  window.addEventListener('load', onResize);
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(onResize, 120); // debounce suave
  });

  // -------------------------------
  // 3) Skip link: mover foco al <main id="contenido">
  // -------------------------------
  function wireSkipLink() {
    const skip = document.querySelector('.skip-link');
    const main = document.getElementById('contenido');
    if (!skip || !main) return;
    // Dejar que el navegador haga el salto y luego enfocar el main
    skip.addEventListener('click', () => {
      setTimeout(() => { main.focus(); }, 0);
    });
  }
  document.addEventListener('DOMContentLoaded', wireSkipLink);

  // -------------------------------
  // 4) Asegurar scroll-margin-top en anclas para que el header no tape títulos
  // -------------------------------
  function addScrollMarginToAnchors() {
    const anchors = document.querySelectorAll('section[id], h2[id], h3[id], main[id="contenido"]');
    anchors.forEach(el => {
      el.style.scrollMarginTop = 'calc(var(--header-h, 72px) + 12px)';
    });
  }
  document.addEventListener('DOMContentLoaded', addScrollMarginToAnchors);

  // -------------------------------
  // 5) Inicialización
  // -------------------------------
  setHeroScale();
  setHeaderVar();
})();
