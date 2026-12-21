import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../lib/motion.js';
import { LogoIcon } from './Logo.jsx';
import './About.css';

const FACTS = [
  { k: '2024', v: 'Dataminds trabaja desde junio de 2024.' },
  { k: '100%', v: 'remoto, para negocios de todo el Perú.' },
  { k: 'SAP', v: 'y análisis de datos: experiencia en sistemas de empresa.' },
  { k: '50/50', v: 'pagas la mitad al empezar y la otra mitad al recibir.' },
];

export default function About() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from('.about__fact', {
        y: 80, opacity: 0, rotate: (i) => (i % 2 ? 4 : -4), duration: 1.1, ease: 'expo.out', stagger: 0.1,
        scrollTrigger: { trigger: '.about__facts', start: 'top 85%' },
      });
      gsap.from('.about__mark', {
        rotate: -90, scale: 0.4, opacity: 0, duration: 1.4, ease: 'expo.out',
        scrollTrigger: { trigger: '.about__mark', start: 'top 85%' },
      });
    },
    { scope: root }
  );

  return (
    <section className="about" ref={root}>
      <div className="wrap about__in">
        <div className="about__text">
          <LogoIcon size={84} className="about__mark" color="currentColor" />
          <h2 className="about__title">
            No somos un freelancer suelto. <span className="it">Somos Dataminds.</span>
          </h2>
          <p className="about__lead">
            Dataminds Studio es la línea de webs y sistemas de Dataminds, consultora de SAP y análisis de datos.
            Por eso lo que construimos puede crecer contigo: reportes, paneles y conexión con el sistema que ya usa tu empresa.
          </p>
        </div>
        <div className="about__facts">
          {FACTS.map((f) => (
            <div className="about__fact" key={f.k}>
              <p className="it about__k">{f.k}</p>
              <p className="about__v">{f.v}</p>
            </div>
          ))}
        </div>
        {/* Espacio para logos de clientes: ponlos solo con permiso de cada empresa */}
        <div className="about__logos">Logos de clientes de Dataminds (con su permiso)</div>
      </div>
    </section>
  );
}
