/* Apparition douce des blocs au défilement (le contenu reste visible sans JavaScript). */
(function () {
  const els = document.querySelectorAll('.rv');
  const show = (el) => el.classList.add('in');
  if (!('IntersectionObserver' in window)) { els.forEach(show); return; }
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    const sib = [...en.target.parentElement.children].filter((c) => c.classList.contains('rv'));
    en.target.style.transitionDelay = Math.min(sib.indexOf(en.target), 4) * 90 + 'ms';
    show(en.target); io.unobserve(en.target);
  }), { rootMargin: '0px 0px -8% 0px' });
  els.forEach((el) => io.observe(el));
})();
