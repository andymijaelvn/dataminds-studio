import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../lib/motion.js';
import './Manifesto.css';

const TEXT = [
  { t: 'Una web buena no se nota porque es bonita. Se nota porque ' },
  { t: 'te escriben más clientes', c: 'it' },
  { t: ', tu equipo trabaja menos y tu marca por fin ' },
  { t: 'se ve como lo que vale.', c: 'it' },
];

const STATS = [
  { k: '5–30 días', v: 'de la propuesta a tu web publicada, según el proyecto.' },
  { k: '+ IGV', v: 'siempre a la vista. Sin sorpresas al momento de pagar.' },
  { k: '30 días', v: 'de garantía por escrito después de la entrega.' },
  { k: '100% tuyo', v: 'el dominio y el código quedan a tu nombre.' },
];

export default function Manifesto() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      // Cada palabra se "enciende" mientras bajas
      gsap.fromTo(
        '.mf__w',
        { opacity: 0.14 },
        {
          opacity: 1,
          stagger: 0.05,
          ease: 'none',
          scrollTrigger: { trigger: '.mf__text', start: 'top 80%', end: 'bottom 45%', scrub: true },
        }
      );
      gsap.from('.mf__stat', {
        y: 60, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.1,
        scrollTrigger: { trigger: '.mf__stats', start: 'top 85%' },
      });
    },
    { scope: root }
  );

  return (
    <section id="manifiesto" className="mf" ref={root}>
      <div className="wrap">
        <p className="eyebrow mf__eyebrow">(Manifiesto)</p>
        <h2 className="mf__text">
          {TEXT.map((seg, si) =>
            seg.t.split(/(\s+)/).map((w, wi) =>
              /\s+/.test(w) ? (
                w
              ) : (
                <span key={`${si}-${wi}`} className={`mf__w ${seg.c || ''}`}>{w}</span>
              )
            )
          )}
        </h2>
        <div className="mf__stats">
          {STATS.map((s) => (
            <div className="mf__stat" key={s.k}>
              <p className="it mf__k">{s.k}</p>
              <p className="mf__v">{s.v}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
