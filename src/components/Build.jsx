import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../lib/motion.js';
import './Build.css';

const STEPS = [
  { n: '01', t: 'Boceto', d: 'Ordenamos qué va en cada parte de tu web antes de diseñar nada.' },
  { n: '02', t: 'Diseño', d: 'Le ponemos tu marca: colores, fotos y textos que venden.' },
  { n: '03', t: 'En vivo', d: 'La publicamos y empieza a trabajar: pedidos, mensajes y números.' },
];

const PRODUCTS = [
  { n: 'Blend Andino', p: 'S/ 39', c: '#ff7a5c' },
  { n: 'Geisha Cusco', p: 'S/ 52', c: '#0b98a6' },
  { n: 'Cold brew', p: 'S/ 18', c: '#8ff5f8' },
];

// Bloque de la página de ejemplo: contorno de boceto (wf) + contenido final (fx)
function Blk({ label, className = '', children }) {
  return (
    <div className={`blk ${className}`}>
      <i className="wf" aria-hidden="true"><em>{label}</em></i>
      <div className="fx">{children}</div>
    </div>
  );
}

// Sección "Así nace tu web": una página de ejemplo que se arma sola mientras bajas.
export default function Build() {
  const root = useRef(null);
  const [step, setStep] = useState(0);

  useGSAP(
    () => {
      const reduce = prefersReducedMotion();
      const q = gsap.utils.selector(root);

      if (reduce) {
        gsap.set(q('.wf'), { opacity: 0 });
        gsap.set(q('.bs__chip'), { opacity: 1 });
        setStep(2);
        return;
      }

      const counter = q('.bs__count')[0];
      const num = { v: 0 };

      // Arma la línea de tiempo completa (se usa con scroll en PC y sola en celular)
      const makeTl = (cfg) => {
        gsap.set(q('.wf'), { clipPath: 'inset(0 100% 0 0)', opacity: 1, scale: 1 });
        gsap.set(q('.wf em'), { opacity: 0 });
        gsap.set(q('.fx'), { clipPath: 'inset(0 0 100% 0)' });
        gsap.set(q('.bs__chip'), { opacity: 0, y: 30, scale: 0.9 });
        gsap.set(q('.bw__live'), { opacity: 0, scale: 0.6 });
        gsap.set(q('.bw__url-a'), { opacity: 1 });
        gsap.set(q('.bw__url-b'), { opacity: 0 });
        gsap.set(q('.bw__guide--h'), { scaleX: 0, opacity: 1 });
        gsap.set(q('.bw__guide--v'), { scaleY: 0, opacity: 1 });
        gsap.set(q('.bw__cur'), { left: '78%', top: '80%', opacity: 0, scale: 1 });
        gsap.set(q('.cb'), { scaleY: 0.05 });
        gsap.set(q('.bw'), { rotateX: 22, rotateY: -24 });
        num.v = 0;
        counter.textContent = '0';

        const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, ...cfg });
        // 1 · Boceto: contornos que se dibujan, guías y cursor de diseño
        tl.to(q('.bw'), { rotateX: 14, rotateY: -16, duration: 1.3, ease: 'none' }, 0)
          .to(q('.wf'), { clipPath: 'inset(0 0% 0 0)', duration: 0.5, stagger: 0.07 }, 0.05)
          .to(q('.wf em'), { opacity: 1, duration: 0.3, stagger: 0.07 }, 0.25)
          .to(q('.bw__guide--h'), { scaleX: 1, duration: 0.6 }, 0.2)
          .to(q('.bw__guide--v'), { scaleY: 1, duration: 0.6 }, 0.3)
          .to(q('.bw__cur'), { opacity: 1, duration: 0.2 }, 0.2)
          .to(q('.bw__cur'), { left: '63%', top: '30%', duration: 0.5, ease: 'power2.inOut' }, 0.3)
          .to(q('.bw__cur'), { left: '72%', top: '50%', duration: 0.4, ease: 'power2.inOut' }, 0.8)
          // 2 · Diseño: el contenido real entra por bloques y el boceto se apaga
          .to(q('.fx'), { clipPath: 'inset(0 0 0% 0)', duration: 0.55, stagger: 0.08, ease: 'power2.inOut' }, 1.3)
          .to(q('.wf'), { opacity: 0, duration: 0.4, stagger: 0.06 }, 1.55)
          .to(q('.bw__guide'), { opacity: 0, duration: 0.3 }, 1.6)
          .to(q('.bw__url-a'), { opacity: 0, duration: 0.15 }, 1.7)
          .to(q('.bw__url-b'), { opacity: 1, duration: 0.15 }, 1.8)
          .to(q('.bw'), { rotateX: 6, rotateY: -6, duration: 1.4, ease: 'none' }, 1.3)
          .to(q('.bw__cur'), { left: '22%', top: '62%', duration: 0.6, ease: 'power2.inOut' }, 2.0)
          // 3 · En vivo: la web funciona sola
          .to(q('.bw'), { rotateX: 0, rotateY: 0, duration: 0.6, ease: 'power2.out' }, 2.7)
          .to(q('.bw__live'), { opacity: 1, scale: 1, duration: 0.3, ease: 'back.out(3)' }, 2.75)
          .to(q('.pg__btn'), { scale: 0.9, duration: 0.12, yoyo: true, repeat: 1, ease: 'power1.inOut' }, 2.85)
          .to(q('.bw__cur'), { scale: 0.8, duration: 0.12, yoyo: true, repeat: 1 }, 2.85)
          .to(q('.bs__chip'), { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.18, ease: 'back.out(1.6)' }, 3.0)
          .to(q('.cb'), { scaleY: 1, duration: 0.6, stagger: 0.05, ease: 'power2.out' }, 3.2)
          .to(num, {
            v: 1284, duration: 0.8, ease: 'power2.out',
            onUpdate: () => { counter.textContent = Math.round(num.v).toLocaleString('es-PE'); },
          }, 3.2)
          .to(q('.bw__cur'), { opacity: 0, duration: 0.3 }, 3.6)
          .to({}, { duration: 0.4 });
        return tl;
      };
      const stepAt = (t) => setStep(t < 1.3 ? 0 : t < 2.7 ? 1 : 2);

      const mm = gsap.matchMedia();
      mm.add('(min-width: 901px)', () => {
        const tl = makeTl({
          scrollTrigger: { trigger: root.current, start: 'top top', end: '+=240%', pin: true, scrub: 0.8 },
          onUpdate() { stepAt(this.time()); },
        });
      });
      mm.add('(max-width: 900px)', () => {
        const tl = makeTl({ paused: true, onUpdate() { stepAt(this.time()); } });
        gsap.timeline({
          scrollTrigger: { trigger: q('.bs__stage')[0], start: 'top 75%', once: true, onEnter: () => tl.timeScale(0.8).play(0) },
        });
      });

      // Inclinación extra con el mouse (en un envoltorio aparte)
      const tilt = q('.bs__tilt')[0];
      const rx = gsap.quickTo(tilt, 'rotateX', { duration: 0.8, ease: 'power3.out' });
      const ry = gsap.quickTo(tilt, 'rotateY', { duration: 0.8, ease: 'power3.out' });
      const onMove = (e) => {
        const r = tilt.getBoundingClientRect();
        rx(-((e.clientY - r.top) / r.height - 0.5) * 6);
        ry(((e.clientX - r.left) / r.width - 0.5) * 8);
      };
      const onLeave = () => { rx(0); ry(0); };
      const stage = q('.bs__stage')[0];
      stage.addEventListener('pointermove', onMove);
      stage.addEventListener('pointerleave', onLeave);
      return () => {
        mm.revert();
        stage.removeEventListener('pointermove', onMove);
        stage.removeEventListener('pointerleave', onLeave);
      };
    },
    { scope: root }
  );

  return (
    <section className="bs" id="como-nace" ref={root}>
      <div className="wrap bs__in">
        <div className="bs__side">
          <p className="eyebrow">(Así nace tu web)</p>
          <h2 className="display bs__title">Mírala <span className="it">armarse</span> sola</h2>
          <ol className="bs__steps">
            {STEPS.map((s, i) => (
              <li key={s.n} className={`bs__step${i === step ? ' is-on' : ''}${i < step ? ' is-done' : ''}`}>
                <span className="bs__n">{s.n}</span>
                <div>
                  <h3 className="display">{s.t}</h3>
                  <p>{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="bs__hint">Baja para verla terminar ↓</p>
        </div>

        <div className="bs__stage" aria-label="Animación: una página de ejemplo pasa de boceto a diseño y a web publicada">
          <div className="bs__tilt">
            <div className="bw">
              <div className="bw__bar" aria-hidden="true">
                <span className="bw__dots"><i /><i /><i /></span>
                <span className="bw__url">
                  <span className="bw__url-a">boceto · sin título</span>
                  <span className="bw__url-b">🔒 casanativa.pe</span>
                </span>
                <span className="bw__live">● En línea</span>
              </div>
              <div className="bw__page" aria-hidden="true">
                <div className="pg">
                  <Blk label="NAV" className="blk--nav">
                    <div className="pg__nav">
                      <span className="pg__logo"><b />Casa Nativa</span>
                      <span className="pg__links"><span>Menú</span><span>Tienda</span><span>Nosotros</span></span>
                      <span className="pg__pill">Pedir</span>
                    </div>
                  </Blk>
                  <div className="pg__hero">
                    <div className="pg__copy">
                      <Blk label="H1" className="blk--h1">
                        <p className="pg__h1">Café que despierta tu día</p>
                      </Blk>
                      <Blk label="TEXTO" className="blk--p">
                        <p className="pg__p">Tostado en Cusco y en tu puerta en 24 horas.</p>
                      </Blk>
                      <Blk label="BOTÓN" className="blk--btn">
                        <span className="pg__btn">Comprar ahora →</span>
                      </Blk>
                    </div>
                    <Blk label="IMG 640×420" className="blk--img">
                      <div className="pg__img">
                        <svg viewBox="0 0 200 140" aria-hidden="true">
                          <circle cx="150" cy="30" r="46" fill="#ff7a5c" opacity="0.9" />
                          <rect x="46" y="58" width="80" height="62" rx="10" fill="#eaf6fb" />
                          <path d="M126 70 q26 0 26 20 t-26 20" fill="none" stroke="#eaf6fb" strokeWidth="8" />
                          <path d="M66 48 q6 -10 0 -20 M86 48 q6 -10 0 -20 M106 48 q6 -10 0 -20" fill="none" stroke="#eaf6fb" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
                          <rect x="30" y="120" width="140" height="6" rx="3" fill="#03182a" opacity="0.4" />
                        </svg>
                        <span className="pg__tag">−20%</span>
                      </div>
                    </Blk>
                  </div>
                  <div className="pg__cards">
                    {PRODUCTS.map((p) => (
                      <Blk key={p.n} label="CARD" className="blk--card">
                        <div className="pg__card">
                          <span className="pg__sw" style={{ background: p.c }} />
                          <span className="pg__cn">{p.n}</span>
                          <span className="pg__cp">{p.p}</span>
                        </div>
                      </Blk>
                    ))}
                  </div>
                </div>
                <i className="bw__guide bw__guide--h" />
                <i className="bw__guide bw__guide--v" />
                <span className="bw__cur" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22"><path d="M4 2l16 9-7 2-3 7z" fill="#03060a" stroke="#8ff5f8" strokeWidth="1.6" strokeLinejoin="round" /></svg>
                  <em>Dataminds</em>
                </span>
              </div>
            </div>

            <div className="bs__chip bs__chip--order">
              <span className="bs__ico">🛒</span>
              <div><b>Nuevo pedido</b><span>Blend Andino × 2 · S/ 78</span></div>
            </div>
            <div className="bs__chip bs__chip--stats">
              <span className="bs__k"><span className="bs__count">0</span> visitas</span>
              <span className="bs__s">esta semana</span>
              <span className="bs__bars">{[40, 55, 48, 70, 62, 85, 100].map((h, i) => <i key={i} className="cb" style={{ height: `${h}%` }} />)}</span>
            </div>
            <div className="bs__chip bs__chip--wa">
              <span className="bs__ico bs__ico--wa">💬</span>
              <div><b>WhatsApp</b><span>¿Hacen envíos a Arequipa?</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
