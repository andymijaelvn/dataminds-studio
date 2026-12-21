import { gsap, ScrollTrigger, prefersReducedMotion } from './motion.js';

const GLYPHS = '01<>/{}[]#$%&*+=?ABCDEFGHJKLMNPQRSTUVWXYZ';

// Efecto "decodificar": el texto aparece como caracteres al azar que se van resolviendo
export function scramble(el, duration = 0.9) {
  const final = el.dataset.text || el.textContent;
  el.dataset.text = final;
  const obj = { p: 0 };
  return gsap.to(obj, {
    p: 1,
    duration,
    ease: 'none',
    onUpdate: () => {
      const n = Math.floor(obj.p * final.length);
      let out = final.slice(0, n);
      for (let i = n; i < final.length; i++) {
        out += final[i] === ' ' ? ' ' : GLYPHS[(Math.random() * GLYPHS.length) | 0];
      }
      el.textContent = out;
    },
    onComplete: () => { el.textContent = final; },
  });
}

// Animaciones comunes a toda la página, después de la intro
export function setupReveals() {
  if (prefersReducedMotion()) return () => {};
  const ctx = gsap.context(() => {
    // Títulos de sección: aparecen desde abajo con una máscara
    gsap.utils.toArray('main section h2.display:not(.cta__title):not(.hero__title)').forEach((h) => {
      gsap.fromTo(h,
        { clipPath: 'inset(-20% 0 100% 0)', y: 60 },
        {
          clipPath: 'inset(-20% -5% -20% -5%)', y: 0, duration: 1.3, ease: 'expo.out',
          scrollTrigger: { trigger: h, start: 'top 88%' },
        });
    });
    // Etiquetas pequeñas: se "decodifican"
    gsap.utils.toArray('main .eyebrow').forEach((el) => {
      ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => scramble(el) });
    });
  });
  return () => ctx.revert();
}
