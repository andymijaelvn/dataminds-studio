import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../lib/motion.js';
import { WORKS } from '../data/content.js';
import { MOCKS } from './Mockups.jsx';
import './Works.css';

// Sección con scroll horizontal: al bajar, las tarjetas se desplazan de lado.
export default function Works() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 901px)', () => {
        if (prefersReducedMotion()) return;
        const track = root.current.querySelector('.works__track');
        const distance = () => track.scrollWidth - window.innerWidth;
        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
        // Cada tarjeta gira un poco al entrar
        gsap.utils.toArray('.work').forEach((card) => {
          gsap.from(card.querySelector('.work__screen'), {
            rotate: 6, scale: 0.9, ease: 'none',
            scrollTrigger: { trigger: card, containerAnimation: tween, start: 'left right', end: 'center center', scrub: true },
          });
        });
        // Barra de progreso
        gsap.to('.works__progress span', {
          scaleX: 1, ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: () => `+=${distance()}`, scrub: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section id="trabajos" className="works" ref={root}>
      <div className="works__track">
        <div className="works__intro">
          <p className="eyebrow red">(Lo que hacemos)</p>
          <h2 className="display works__title">
            Páginas buenas para <span className="it">cualquier</span> negocio
          </h2>
          <p className="works__lead">
            Restaurantes, tiendas, clínicas, talleres o empresas que necesitan ordenar su operación.
            Así se ve lo que podemos construirte.
          </p>
          <p className="works__hint" aria-hidden="true">
            Sigue bajando
            <svg width="40" height="12" viewBox="0 0 40 12" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M0 6h38M33 1l5 5-5 5" /></svg>
          </p>
        </div>
        {WORKS.map((w, i) => {
          const Mock = MOCKS[w.id];
          return (
            <article className="work" key={w.id} data-cursor="Lo quiero">
              <div className="work__screen" style={{ background: w.bg, color: w.dark ? 'var(--fg)' : 'var(--ink)' }}>
                <span className="work__num">{String(i + 1).padStart(2, '0')} / {String(WORKS.length).padStart(2, '0')}</span>
                <div className="work__mock"><Mock /></div>
              </div>
              <div className="work__meta">
                <h3 className="display">{w.kind}</h3>
                <p>{w.title}</p>
                <span className="work__tag">{w.tag}</span>
              </div>
            </article>
          );
        })}
      </div>
      <div className="works__progress" aria-hidden="true"><span /></div>
    </section>
  );
}
