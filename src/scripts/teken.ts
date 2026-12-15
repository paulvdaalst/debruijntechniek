// Scroll-trigger voor de bewaarde tekeningen: pauzeer de bestaande animatie
// (@keyframes trek op .l) tot de tekening in beeld komt. Zie animations.css.
export function startTekenen() {
  const vakken = [...document.querySelectorAll<HTMLElement>('[data-teken]')];
  if (!('IntersectionObserver' in window)) return;
  const obs = new IntersectionObserver((items) => {
    items.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.remove('teken-wacht');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.25 });
  vakken.forEach((v) => {
    const r = v.getBoundingClientRect();
    if (r.top > window.innerHeight) {
      v.classList.add('teken-wacht');
      obs.observe(v);
    }
  });
}
