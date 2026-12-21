import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../lib/motion.js';
import { SERVICES } from '../data/content.js';
import { MOCKS } from './Mockups.jsx';
import RollText from './RollText.jsx';
import './Services.css';

// Lista numerada. Al pasar el mouse por una fila, aparece una vista previa que sigue al cursor.
export default function Services() {
  const root = useRef(null);
  const preview = useRef(null);
  const [active, setActive] = useState(null);
  const moveRef = useRef(null);

  useGSAP(
    () => {
      if (!prefersReducedMotion()) {
        gsap.from('.svc__row', {
          y: 50, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.06,
          scrollTrigger: { trigger: '.svc__list', start: 'top 80%' },
        });
      }
      if (!window.matchMedia('(pointer: fine)').matches) return;
      const xTo = gsap.quickTo(preview.current, 'x', { duration: 0.6, ease: 'power3' });
      const yTo = gsap.quickTo(preview.current, 'y', { duration: 0.6, ease: 'power3' });
      moveRef.current = (e) => { xTo(e.clientX); yTo(e.clientY); };
    },
    { scope: root }
  );

  const Mock = active ? MOCKS[active] : null;

  return (
    <section id="servicios" className="svc light" ref={root}>
      <div className="wrap">
        <div className="svc__head">
          <h2 className="display svc__title">
            Todo en <span className="it">un solo</span> lugar
          </h2>
          <p className="svc__lead">
            Desde tu primera página hasta el sistema que ordena tu negocio. Sin tener que buscar a otro proveedor.
          </p>
        </div>
        <ul
          className="svc__list"
          onPointerMove={(e) => moveRef.current && moveRef.current(e)}
          onPointerLeave={() => setActive(null)}
        >
          {SERVICES.map((s) => (
            <li key={s.n}>
              <a
                href="#cotizador"
                className="svc__row roll-host"
                onPointerEnter={(e) => { moveRef.current && moveRef.current(e); setActive(s.preview); }}
                onFocus={() => setActive(null)}
                data-cursor="Cotizar"
              >
                <span className="svc__n mono">{s.n}</span>
                <span className="svc__name display"><RollText text={s.name} /></span>
                <span className="svc__desc">{s.desc}</span>
                <span className="svc__arr" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className={`svc__preview ${active ? 'is-on' : ''}`} ref={preview} aria-hidden="true">
        <div className="svc__preview-in">{Mock && <Mock />}</div>
      </div>
    </section>
  );
}
