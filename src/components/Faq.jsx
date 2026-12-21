import { useState } from 'react';
import { FAQ } from '../data/content.js';
import './Faq.css';

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="preguntas" className="faq light">
      <div className="wrap faq__in">
        <h2 className="display faq__title">
          Preguntas <span className="it">frecuentes</span>
        </h2>
        <div className="faq__list">
          {FAQ.map((f, i) => {
            const isOpen = open === i;
            return (
              <div className={`faq__item ${isOpen ? 'is-open' : ''}`} key={f.q}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span>{f.q}</span>
                    <span className="faq__icon" aria-hidden="true" />
                  </button>
                </h3>
                <div className="faq__panel" id={`faq-${i}`} role="region">
                  <div><p>{f.a}</p></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
