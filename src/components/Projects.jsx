import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../lib/motion.js';
import { PROJECTS } from '../data/content.js';
import RollText from './RollText.jsx';
import './Projects.css';

const asset = (p) => `${import.meta.env.BASE_URL}${p}`;

function Project({ p, i }) {
  const card = useRef(null);

  // Inclinación 3D de la captura al mover el mouse
  const onMove = (e) => {
    if (prefersReducedMotion()) return;
    const el = card.current.querySelector('.pj__frame');
    const r = el.getBoundingClientRect();
    gsap.to(el, {
      rotateY: ((e.clientX - r.left) / r.width - 0.5) * 7,
      rotateX: -((e.clientY - r.top) / r.height - 0.5) * 5,
      duration: 0.8, ease: 'power3.out',
    });
  };
  const onLeave = () => gsap.to(card.current.querySelector('.pj__frame'), { rotateX: 0, rotateY: 0, duration: 0.9, ease: 'power3.out' });

  return (
    <article className="pj" ref={card} onPointerMove={onMove} onPointerLeave={onLeave}>
      <a className="pj__visual" href={p.url} target="_blank" rel="noopener" data-cursor="Visitar" aria-label={`Visitar ${p.domain} (se abre en otra pestaña)`}>
        <div className="pj__frame">
          <div className="pj__bar" aria-hidden="true">
            <span className="pj__dots"><i /><i /><i /></span>
            <span className="pj__url">🔒 {p.domain}</span>
            <span className="pj__live">● En línea</span>
          </div>
          <div className="pj__shot">
            <img src={asset(p.image)} alt={`Portada de ${p.domain}`} loading="lazy" decoding="async" />
            <span className="pj__shine" aria-hidden="true" />
          </div>
        </div>
        {p.extra && (
          <figure className="pj__extra">
            <img src={asset(p.extra.image)} alt={`${p.extra.label} de ${p.domain}`} loading="lazy" decoding="async" />
            <figcaption>{p.extra.label}</figcaption>
          </figure>
        )}
      </a>

      <div className="pj__info">
        <p className="pj__meta"><span className="pj__n">{String(i + 1).padStart(2, '0')}</span>{p.kind}</p>
        <h3 className="display pj__name">{p.name}</h3>
        <p className="pj__desc">{p.desc}</p>
        <ul className="pj__tags">
          {p.tags.map((t) => <li key={t}>{t}</li>)}
        </ul>
        <a className="btn btn--red roll-host pj__cta" href={p.url} target="_blank" rel="noopener" data-cursor="Visitar">
          <RollText text="Visitar el sitio ↗" />
        </a>
      </div>
    </article>
  );
}

// Sección de proyectos reales publicados. Se llena desde PROJECTS en content.js.
export default function Projects() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.utils.toArray('.pj').forEach((card) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: card, start: 'top 78%' } });
        tl.fromTo(card.querySelector('.pj__frame'),
          { clipPath: 'inset(12% 12% 12% 12% round 22px)', scale: 0.92, opacity: 0 },
          { clipPath: 'inset(0% 0% 0% 0% round 16px)', scale: 1, opacity: 1, duration: 1.4, ease: 'expo.out' })
          .from(card.querySelector('.pj__shot img'), { scale: 1.25, duration: 1.8, ease: 'expo.out', clearProps: 'transform' }, 0)
          .from(card.querySelectorAll('.pj__info > *'), { y: 40, opacity: 0, duration: 1, ease: 'power3.out', stagger: 0.08 }, 0.2)
          .from(card.querySelector('.pj__extra'), { y: 60, rotate: 8, opacity: 0, duration: 1.1, ease: 'back.out(1.4)' }, 0.5);

      });
      gsap.from('.pj-next', {
        y: 50, opacity: 0, duration: 1.1, ease: 'power3.out',
        scrollTrigger: { trigger: '.pj-next', start: 'top 88%' },
      });
    },
    { scope: root }
  );

  return (
    <section id="proyectos" className="projects" ref={root}>
      <div className="wrap">
        <div className="projects__head">
          <div>
            <p className="eyebrow">(Proyectos reales)</p>
            <h2 className="display projects__title">Webs que ya están <span className="it">en línea</span></h2>
          </div>
          <p className="projects__lead">Trabajos publicados y funcionando hoy. Entra, navégalos y mira el nivel de detalle que le ponemos a cada uno.</p>
        </div>

        <div className="projects__list">
          {PROJECTS.map((p, i) => <Project key={p.url} p={p} i={i} />)}
        </div>

        <a href="#cotizador" className="pj-next roll-host" data-cursor="Cotizar">
          <span className="pj-next__n">{String(PROJECTS.length + 1).padStart(2, '0')}</span>
          <span className="pj-next__t display"><RollText text="Tu proyecto puede ser el siguiente" /></span>
          <span className="pj-next__a" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </span>
        </a>
      </div>
    </section>
  );
}
