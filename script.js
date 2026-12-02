// BEYOND THE GRID — JavaScript puro, sem dependências.
'use strict';
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('.navigation');
function setMenu(open) {
  if (!menu || !nav) return;
  nav.classList.toggle('is-open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
}
if (menu && nav) {
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { setMenu(false); menu.focus(); }
  });
  document.addEventListener('click', event => {
    if (!nav.contains(event.target) && !menu.contains(event.target)) setMenu(false);
  });
  window.matchMedia('(max-width: 900px)').addEventListener('change', () => setMenu(false));
}
// Oculta a legenda provisória somente quando a foto realmente existe.
document.querySelectorAll('.photo').forEach(photo => {
  const value = photo.style.getPropertyValue('--photo');
  const match = value.match(/url\(\s*['"]?(.*?)['"]?\s*\)/);
  if (!match) return;
  const img = new Image();
  img.onload = () => photo.classList.add('has-photo');
  img.src = match[1];
});
// Animações de entrada suaves, respeitando a preferência de acessibilidade.
if ('IntersectionObserver' in window) {
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const reveal = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          reveal.unobserve(entry.target);
        }
      });
    }, {threshold: 0.08});
    document.querySelectorAll('.section-copy, .featured, .experience, .pillars article, .collab-grid article, .section > h2').forEach(el => {
      if (el.closest('[hidden]')) return;
      if (el.getBoundingClientRect().top >= window.innerHeight) el.classList.add('reveal-pending');
      reveal.observe(el);
    });
  }
  // Destaca no menu a seção visível.
  const links = [...document.querySelectorAll('.navigation a[href^="#"]')];
  const active = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(link => {
        const selected = link.hash === '#' + entry.target.id;
        link.classList.toggle('active', selected);
        if (selected) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, {rootMargin: '-15% 0px -55% 0px'});
  document.querySelectorAll('main > section:not([hidden])').forEach(section => active.observe(section));
}


// =====================================
// ALL ACCESS PASS - INTERAÇÃO 3D
// =====================================

(() => {

    const passStage = document.getElementById('passStage');
    const accessPass = document.getElementById('accessPass');

    if (!passStage || !accessPass) return;

    const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    );

    passStage.addEventListener('pointermove', (event) => {

        if (reducedMotion.matches) return;
        if (event.pointerType === 'touch') return;

        const rect = passStage.getBoundingClientRect();

        const x =
            (event.clientX - rect.left) / rect.width - 0.5;

        const y =
            (event.clientY - rect.top) / rect.height - 0.5;

        const rotateY = x * 35;
        const rotateX = y * -35;

        accessPass.style.transform = `
            rotateY(${rotateY}deg)
            rotateX(${rotateX}deg)
            rotate(8deg)
        `;

    });

    function resetPass() {
        accessPass.style.transform = 'rotate(8deg)';
    }

    passStage.addEventListener('pointerleave', resetPass);
    passStage.addEventListener('pointercancel', resetPass);

})();

