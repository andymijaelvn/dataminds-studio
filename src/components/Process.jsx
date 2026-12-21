import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../lib/motion.js';
import { STEPS } from '../data/content.js';
import './Process.css';

// Tarjetas que se apilan al hacer scroll (sticky) y se encogen al quedar atrás.
export default function Process() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const cards = gsap.utils.toArray('.step');
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return;
        gsap.to(card.querySelector('.step__in'), {
          scale: 0.9 + i * 0.02,
          '--shade': 0.45,
          ease: 'none',
          scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 20%', scrub: true },
        });
      });
    },
    { scope: root }
  );

  return (
    <section className="process" ref={root}>
      <div className="wrap">
        <div className="process__head">
          <p className="eyebrow red">(Cómo trabajamos)</p>
          <h2 className="display process__title">
            Rápido, completo <span className="it">y sin dramas</span>
          </h2>
        </div>
        <div className="process__stack">
          {STEPS.map((s, i) => (
            <article className="step" key={s.n} style={{ '--i': i }}>
              <div className={`step__in step__in--${i}`}>
                <p className="display step__n">{s.n}</p>
                <div className="step__txt">
                  <h3 className="display">{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
