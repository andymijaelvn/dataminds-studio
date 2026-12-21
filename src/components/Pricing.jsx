import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../lib/motion.js';
import { PLANS } from '../data/content.js';
import RollText from './RollText.jsx';
import './Pricing.css';

export default function Pricing() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from('.plan', {
        y: 120, rotate: (i) => [-6, 0, 6][i] || 0, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: 0.12,
        scrollTrigger: { trigger: '.plans', start: 'top 80%' },
      });
    },
    { scope: root }
  );

  // Inclinación 3D siguiendo el mouse
  const tilt = (e) => {
    const card = e.currentTarget;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(card, { rotateY: x * 10, rotateX: -y * 10, duration: 0.5, ease: 'power3.out', transformPerspective: 900 });
  };
  const reset = (e) => gsap.to(e.currentTarget, { rotateY: 0, rotateX: 0, duration: 0.8, ease: 'elastic.out(1, 0.5)' });

  return (
    <section id="precios" className="pricing" ref={root}>
      <div className="wrap">
        <div className="pricing__head">
          <h2 className="display pricing__title">
            Precios claros, <span className="it">sin letra chica</span>
          </h2>
          <p className="pricing__lead">
            Pagas 50% para empezar y 50% al recibir. Hosting y dominio incluidos el primer año.
          </p>
        </div>
        <div className="plans">
          {PLANS.map((p) => (
            <article
              key={p.name}
              className={`plan ${p.featured ? 'plan--featured' : ''}`}
              onPointerMove={tilt}
              onPointerLeave={reset}
            >
              {p.featured && <span className="plan__flag">La más pedida</span>}
              <p className="eyebrow plan__tier">{p.tier}</p>
              <h3 className="display plan__name">{p.name}</h3>
              <p className="plan__price">
                {p.from && <small>desde </small>}
                {p.price}
              </p>
              <p className="plan__note">{p.note}</p>
              <ul className="plan__items">
                {p.items.map((it) => (
                  <li key={it}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7" /></svg>
                    {it}
                  </li>
                ))}
              </ul>
              <a href="#cotizador" className={`btn roll-host ${p.featured ? 'btn--red' : 'btn--light'}`} data-cursor="Cotizar">
                <RollText text="Cotizar este plan" />
              </a>
            </article>
          ))}
        </div>
        <div className="pricing__strip">
          <span className="halftone pricing__dots" aria-hidden="true" />
          <p className="display">Sin contratos de permanencia · <span className="it">sin letra chica</span> · el código es tuyo</p>
        </div>
        <p className="pricing__more">¿Una web corporativa (S/ 2,800) o una tienda virtual (S/ 2,500)? También están en el cotizador.</p>
      </div>
    </section>
  );
}
