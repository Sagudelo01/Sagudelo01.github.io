// Encabezado con sombra al bajar y botón flotante de WhatsApp después de la portada.
const header = document.querySelector('.top');
const fab = document.querySelector('.fab');
const hero = document.querySelector('.hero');

const onScroll = () => {
  header.classList.toggle('is-scrolled', window.scrollY > 8);
  fab.classList.toggle('is-visible', hero.getBoundingClientRect().bottom < 0);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Animaciones suaves con GSAP. Si GSAP no carga o la persona pidió menos movimiento,
// todo se muestra tal cual, sin animar.
const root = document.documentElement;
const showAll = () => root.classList.remove('anim');

if (!window.gsap || !window.ScrollTrigger) {
  showAll();
} else {
  gsap.registerPlugin(ScrollTrigger);
  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.defaults({ ease: 'power3.out', duration: 0.8 });

    gsap.timeline()
      .fromTo('[data-hero]', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, stagger: 0.09 })
      .fromTo('[data-hero-visual] .browser', { autoAlpha: 0, y: 40, scale: 0.97 }, { autoAlpha: 1, y: 0, scale: 1, duration: 1 }, 0.25)
      .fromTo('[data-hero-visual] .phone', { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 1 }, 0.45)
      .fromTo('[data-hero-visual] figcaption', { autoAlpha: 0 }, { autoAlpha: 1 }, 0.8)
      .set('[data-hero-visual]', { autoAlpha: 1 }, 0);

    // Las tarjetas de un mismo grupo entran en cascada; el resto, una por una.
    ScrollTrigger.batch('[data-reveal]', {
      start: 'top 88%',
      once: true,
      onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, stagger: 0.08, overwrite: true }),
    });

    // Movimiento leve del celular de la portada al bajar.
    gsap.to('[data-hero-visual] .phone', {
      yPercent: -8,
      ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
    });
  });

  mm.add('(prefers-reduced-motion: reduce)', showAll);
}
