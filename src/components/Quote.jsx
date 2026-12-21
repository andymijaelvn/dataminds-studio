import { useMemo, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../lib/motion.js';
import { TIPOS, EXTRAS, PAGE_PRICE, IGV, EXPRESS, waLink } from '../data/content.js';
import RollText from './RollText.jsx';
import './Quote.css';

const fmt = (n) => 'S/ ' + Math.round(n).toLocaleString('en-US');

// Cotizador: el precio se calcula al instante y se envía por WhatsApp.
export default function Quote() {
  const root = useRef(null);
  const totalRef = useRef(null);
  const [tipo, setTipo] = useState('web');
  const [extras, setExtras] = useState({});
  const [pages, setPages] = useState(0);
  const [express, setExpress] = useState(false);

  const q = useMemo(() => {
    const t = TIPOS.find((x) => x.id === tipo) || TIPOS[1];
    let sub = t.price;
    let days = t.days;
    const lines = [{ label: t.name, amount: t.price }];
    EXTRAS.forEach((e) => {
      if (extras[e.id]) { sub += e.price; days += e.days; lines.push({ label: e.name, amount: e.price }); }
    });
    if (pages > 0) {
      sub += pages * PAGE_PRICE;
      days += Math.ceil(pages / 2);
      lines.push({ label: pages === 1 ? '1 página adicional' : `${pages} páginas adicionales`, amount: pages * PAGE_PRICE });
    }
    if (express) {
      const add = Math.round(sub * EXPRESS);
      lines.push({ label: 'Entrega express (+25%)', amount: add });
      sub += add;
      days = Math.ceil(days * 0.6);
    }
    const igv = Math.round(sub * IGV);
    const total = sub + igv;
    return { lines, sub, igv, total, adelanto: Math.round(total / 2), days };
  }, [tipo, extras, pages, express]);

  // El total "rueda" hasta el nuevo valor
  useGSAP(
    () => {
      const el = totalRef.current;
      if (!el) return;
      const from = Number(el.dataset.value || q.total);
      el.dataset.value = q.total;
      if (prefersReducedMotion() || from === q.total) { el.textContent = fmt(q.total); return; }
      const o = { v: from };
      gsap.to(o, { v: q.total, duration: 0.7, ease: 'power3.out', onUpdate: () => { el.textContent = fmt(o.v); } });
      gsap.fromTo(el, { scale: 1.08 }, { scale: 1, duration: 0.6, ease: 'elastic.out(1, 0.5)' });
    },
    { dependencies: [q.total], scope: root }
  );

  const message =
    'Hola, quiero cotizar con Dataminds Studio:\n' +
    q.lines.map((l) => `- ${l.label}: ${fmt(l.amount)}`).join('\n') +
    `\nSubtotal: ${fmt(q.sub)}\nIGV (18%): ${fmt(q.igv)}\nTotal: ${fmt(q.total)}\nEntrega estimada: ${q.days} días hábiles`;

  return (
    <section id="cotizador" className="quote light" ref={root}>
      <div className="wrap">
        <div className="quote__head">
          <h2 className="display quote__title">
            Tu precio en <span className="it">un minuto</span>
          </h2>
          <p className="quote__lead">Elige lo que necesitas y mira el total al instante, con IGV. Sin registrarte, sin llamadas de venta.</p>
        </div>

        <div className="quote__grid">
          <div className="quote__form">
            <fieldset className="quote__block">
              <legend className="display"><span className="it">1.</span> ¿Qué necesitas?</legend>
              <div className="quote__types">
                {TIPOS.map((t) => (
                  <button
                    type="button"
                    key={t.id}
                    className={`qopt ${tipo === t.id ? 'is-on' : ''}`}
                    aria-pressed={tipo === t.id}
                    onClick={() => setTipo(t.id)}
                  >
                    <span className="qopt__top">
                      <span className="qopt__name">{t.name}</span>
                      <span className="qopt__radio" aria-hidden="true" />
                    </span>
                    <span className="qopt__desc">{t.desc}</span>
                    <span className="qopt__price">{fmt(t.price)} + IGV · {t.days} días</span>
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="quote__block">
              <legend className="display"><span className="it">2.</span> Agrega lo que te sirva</legend>
              <div className="quote__extras">
                {EXTRAS.map((e) => {
                  const on = !!extras[e.id];
                  return (
                    <button
                      type="button"
                      key={e.id}
                      className={`qext ${on ? 'is-on' : ''}`}
                      aria-pressed={on}
                      onClick={() => setExtras((s) => ({ ...s, [e.id]: !on }))}
                    >
                      <span className="qext__box" aria-hidden="true">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5L20 7" /></svg>
                      </span>
                      <span className="qext__name">{e.name}</span>
                      <span className="qext__price">+ {fmt(e.price)}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="quote__row">
              <fieldset className="quote__block">
                <legend className="display"><span className="it">3.</span> Páginas extra</legend>
                <div className="quote__stepper">
                  <button type="button" aria-label="Quitar una página" onClick={() => setPages((p) => Math.max(0, p - 1))}>−</button>
                  <span className="it" aria-live="polite">{pages}</span>
                  <button type="button" aria-label="Agregar una página" onClick={() => setPages((p) => Math.min(20, p + 1))}>+</button>
                  <small>{fmt(PAGE_PRICE)} cada una</small>
                </div>
              </fieldset>
              <fieldset className="quote__block">
                <legend className="display"><span className="it">4.</span> ¿Para cuándo?</legend>
                <div className="quote__seg">
                  <button type="button" className={!express ? 'is-on' : ''} aria-pressed={!express} onClick={() => setExpress(false)}>Plazo normal</button>
                  <button type="button" className={express ? 'is-on' : ''} aria-pressed={express} onClick={() => setExpress(true)}>Express (+25%)</button>
                </div>
              </fieldset>
            </div>
          </div>

          <aside className="quote__sum" aria-label="Resumen de tu cotización">
            <p className="display quote__sum-title">Tu cotización</p>
            <ul className="quote__lines">
              {q.lines.map((l) => (
                <li key={l.label}><span>{l.label}</span><span>{fmt(l.amount)}</span></li>
              ))}
            </ul>
            <div className="quote__sep" />
            <p className="quote__mini"><span>Subtotal</span><span>{fmt(q.sub)}</span></p>
            <p className="quote__mini"><span>IGV (18%)</span><span>{fmt(q.igv)}</span></p>
            <p className="quote__total">
              <span>Total</span>
              <span className="it" ref={totalRef} aria-live="polite" />
            </p>
            <div className="quote__info">
              <span>Adelanto para empezar (50%): <b>{fmt(q.adelanto)}</b></span>
              <span>Entrega estimada: <b>{q.days} días hábiles</b></span>
            </div>
            <a href={waLink(message)} target="_blank" rel="noopener" className="btn btn--red roll-host quote__send" data-cursor="Enviar">
              <RollText text="Enviar por WhatsApp" />
            </a>
            <p className="quote__fine">Precio referencial. Lo confirmamos en una llamada de 20 minutos y te enviamos la propuesta formal al mismo precio.</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
