import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, getLenis } from '../lib/motion.js';
import { NAV } from '../data/content.js';
import RollText from './RollText.jsx';
import Logo from './Logo.jsx';
import './Nav.css';

export default function Nav({ ready }) {
  const root = useRef(null);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  // Entrada después de la pantalla de carga
  useGSAP(() => {
    if (!ready) return;
    gsap.from('.nav__in > *', {
      yPercent: -120, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.08, delay: 0.5,
    });
  }, { dependencies: [ready], scope: root });

  // Se esconde al bajar y aparece al subir
  useEffect(() => {
    let last = 0;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > 200 && y > last);
      last = y;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.round((y / max) * 100) : 0);
    };
    const lenis = getLenis();
    if (lenis) lenis.on('scroll', onScroll);
    else window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (lenis) lenis.off('scroll', onScroll);
      else window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <header ref={root} className={`nav ${hidden && !open ? 'nav--hidden' : ''} ${open ? 'nav--open' : ''}`}>
      <div className="nav__in wrap">
        <a href="#inicio" className="nav__logo" aria-label="Dataminds Studio, ir al inicio">
          <Logo height={26} />
        </a>
        <nav className="nav__links" aria-label="Principal">
          {NAV.map((l) => (
            <a key={l.href} href={l.href} className="roll-host nav__link" onClick={() => setOpen(false)}>
              <RollText text={l.label} />
            </a>
          ))}
          <span className="nav__progress" aria-hidden="true">{String(progress).padStart(2, '0')}%</span>
        </nav>
        <a href="#cotizador" className="btn btn--ink roll-host nav__cta" data-cursor="Cotizar">
          <span className="nav__dot" aria-hidden="true" />
          <RollText text="Cotiza en 1 minuto" />
        </a>
        <button
          className="nav__burger"
          aria-expanded={open}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setOpen((o) => !o)}
        >
          <span /><span />
        </button>
      </div>
    </header>
  );
}
