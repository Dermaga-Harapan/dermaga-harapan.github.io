/* Dermaga Harapan, the cinematic layer of the About and Campus pages: the letterbox opens on the hero,
   blocks rise once as their scene arrives, and charts draw themselves when they come into view.
   Only transform and opacity move. Reduced motion and the motion switch show everything at rest. */
(function () {
  const root = document.documentElement;
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches || root.dataset.motion === 'off';
  function go() {
    const hero = document.querySelector('.hero');
    const rise = [...document.querySelectorAll('[data-rise]')], grow = [...document.querySelectorAll('[data-grow]')];
    if (still() || !('IntersectionObserver' in window)) { if (hero) hero.classList.add('is-open'); grow.forEach(g => g.classList.add('is-in')); return; }
    root.classList.add('js-rise');
    if (hero) requestAnimationFrame(() => requestAnimationFrame(() => hero.classList.add('is-open')));
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
    rise.forEach((el, i) => { if (!el.closest('.hero')) el.style.transitionDelay = (i % 4) * 60 + 'ms'; io.observe(el); });
    const gio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); gio.unobserve(e.target); } }), { threshold: 0.3 });
    grow.forEach(g => gio.observe(g));
    requestAnimationFrame(() => rise.forEach(el => { if (el.getBoundingClientRect().top < innerHeight * .9) el.classList.add('is-in'); }));
  }
  document.addEventListener('DOMContentLoaded', go);
})();

/* the research page: a way back to the story outline once it has scrolled out of view */
document.addEventListener('DOMContentLoaded', () => {
  const up = document.querySelector('.toindex'), list = document.getElementById('alur'), foot = document.querySelector('.aclose');
  if (!up || !list) return;
  let raf = 0;
  const check = () => { raf = 0; up.classList.toggle('is-on', list.getBoundingClientRect().bottom < 0 && !(foot && foot.getBoundingClientRect().top < innerHeight)); };
  const ask = () => { if (!raf) raf = requestAnimationFrame(check); };
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); check();
});
