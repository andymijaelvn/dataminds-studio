import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../lib/motion.js';
import { NAV, EMAIL, WHATSAPP } from '../data/content.js';
import { LOGO_FULL } from '../data/logo.js';
import RollText from './RollText.jsx';
import './Footer.css';

export default function Footer() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from('.foot__big', {
        yPercent: 40, opacity: 0, duration: 1.4, ease: 'expo.out',
        scrollTrigger: { trigger: '.foot__big', start: 'top 98%' },
      });
      gsap.from('.foot__studio', {
        xPercent: 30, opacity: 0, duration: 1.4, ease: 'expo.out', delay: 0.15,
        scrollTrigger: { trigger: '.foot__big', start: 'top 98%' },
      });
    },
    { scope: root }
  );

  return (
    <footer className="foot" ref={root}>
      <div className="wrap">
        <div className="foot__top">
          <div className="foot__col">
            <p className="eyebrow">Navega</p>
            {NAV.map((l) => (
              <a key={l.href} href={l.href} className="roll-host"><RollText text={l.label} /></a>
            ))}
          </div>
          <div className="foot__col">
            <p className="eyebrow">Contacto</p>
            <span>{EMAIL}</span>
            <span>{WHATSAPP ? `+${WHATSAPP}` : '[número de WhatsApp]'}</span>
            <span>100% remoto · todo el Perú</span>
          </div>
          <div className="foot__col">
            <p className="eyebrow">Dataminds Studio</p>
            <span>Una línea de Dataminds</span>
            <span>Consultora de SAP y datos</span>
            <a href="#inicio" className="roll-host foot__up"><RollText text="Volver arriba ↑" /></a>
          </div>
        </div>
        <div className="foot__brand" aria-label="Dataminds Studio">
          <svg className="foot__big" viewBox={LOGO_FULL.vb} fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d={LOGO_FULL.d} />
          </svg>
          <span className="foot__studio display" aria-hidden="true">studio</span>
        </div>
        <div className="foot__bottom">
          <span>© {new Date().getFullYear()} Dataminds. Todos los derechos reservados.</span>
          <span>Hecho con datos y mucho café, en Perú.</span>
        </div>
      </div>
    </footer>
  );
}
