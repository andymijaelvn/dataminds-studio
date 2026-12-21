import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../lib/motion.js';
import { waLink } from '../data/content.js';
import SplitChars from './SplitChars.jsx';
import RollText from './RollText.jsx';
import Magnetic from './Magnetic.jsx';
import Badge from './Badge.jsx';
import './Cta.css';

// Cierre con formulario corto que arma el mensaje de WhatsApp.
export default function Cta() {
  const root = useRef(null);
  const [form, setForm] = useState({ nombre: '', negocio: '', idea: '' });

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from('.cta__title .ch', {
        yPercent: 115, rotate: 6, duration: 1.2, ease: 'expo.out', stagger: 0.02,
        scrollTrigger: { trigger: '.cta__title', start: 'top 80%' },
      });
    },
    { scope: root }
  );

  const msg = `Hola, soy ${form.nombre || '[tu nombre]'} de ${form.negocio || '[tu negocio]'}. Quiero una web: ${form.idea || '[cuéntanos tu idea]'}`;
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <section className="cta" ref={root}>
      <div className="wrap">
        <h2 className="display cta__title">
          <SplitChars parts={[{ text: '¿Tu negocio' }]} />
          <SplitChars parts={[{ text: 'merece una' }]} />
          <SplitChars parts={[{ text: 'web ' }, { text: 'así?', className: 'it' }]} />
        </h2>

        <div className="cta__grid">
          <form className="cta__form" onSubmit={(e) => e.preventDefault()}>
            <label>
              <span>Tu nombre</span>
              <input value={form.nombre} onChange={set('nombre')} autoComplete="name" />
            </label>
            <label>
              <span>Tu negocio</span>
              <input value={form.negocio} onChange={set('negocio')} autoComplete="organization" />
            </label>
            <label className="cta__wide">
              <span>¿Qué te gustaría construir?</span>
              <textarea rows="3" value={form.idea} onChange={set('idea')} />
            </label>
            <Magnetic>
              <a href={waLink(msg)} target="_blank" rel="noopener" className="btn btn--ink roll-host cta__send" data-cursor="Enviar">
                <RollText text="Enviar por WhatsApp" />
              </a>
            </Magnetic>
          </form>
          <div className="cta__side">
            <Badge text="Hablemos 20 minutos • sin compromiso • " href="#cotizador" size={170} color="ink" />
            <p>Cuéntanos tu idea y te respondemos con una propuesta, un precio y una fecha de entrega.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
