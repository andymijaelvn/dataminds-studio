import { useEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '../lib/motion.js';
import Logo, { LogoIcon } from './Logo.jsx';
import { LOGO_ICON } from '../data/logo.js';
import './Intro.css';

// Línea enredada (el problema), generada con una semilla fija para que siempre se vea igual
function scribblePath() {
  let seed = 11;
  const r = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  let x = 12, y = 120;
  let d = `M${x} ${y}`;
  for (let i = 0; i < 24; i++) {
    const nx = 12 + (i / 23) * 376 + (r() - 0.5) * 70;
    const ny = 120 + (r() - 0.5) * 170;
    const c1x = x + (r() - 0.5) * 170, c1y = y + (r() - 0.5) * 190;
    const c2x = nx + (r() - 0.5) * 170, c2y = ny + (r() - 0.5) * 190;
    d += ` C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${nx.toFixed(1)} ${ny.toFixed(1)}`;
    x = nx; y = ny;
  }
  return d;
}
const SCRIBBLE = scribblePath();
const CIRCUIT = 'M12 170 H110 L150 130 H250 L290 90 H388';
const NODES = [[12, 170], [110, 170], [150, 130], [250, 130], [290, 90], [388, 90]];

// Pantalla de carga: logo que se dibuja → "Tu problema / Nuestra solución" → telón que se abre
export default function Intro({ onDone }) {
  const root = useRef(null);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;
  const tlRef = useRef(null);
  const [n, setN] = useState(0);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const reduced = prefersReducedMotion();
    if (reduced) {
      setGone(true);
      doneRef.current();
      return;
    }
    let seen = false;
    try { seen = sessionStorage.getItem('dm-intro') === '1'; sessionStorage.setItem('dm-intro', '1'); } catch (e) { /* sin almacenamiento */ }

    const q = gsap.utils.selector(root);
    const ctx = gsap.context(() => {
      const prep = (el) => {
        const len = el.getTotalLength();
        gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
        return len;
      };
      const iconOutline = q('.intro__icon-line path')[0];
      prep(iconOutline);
      prep(q('.intro__scribble')[0]);
      const circuit = q('.intro__circuit')[0];
      const cLen = prep(circuit);
      const packet = q('.intro__packet')[0];
      const counter = { p: 0 };

      gsap.set(q('.intro__col, .intro__divider, .intro__head .ln > span, .intro__node'), { autoAlpha: 0 });
      gsap.set(q('.intro__head .ln > span'), { yPercent: 110, autoAlpha: 1 });
      gsap.set(q('.intro__divider'), { scaleY: 0, autoAlpha: 1 });
      gsap.set(q('.intro__node'), { scale: 0 });

      const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });
      tlRef.current = tl;

      // 1. El logo se dibuja y se rellena
      tl.from(q('.intro__ui > *'), { autoAlpha: 0, y: 14, duration: 0.6, stagger: 0.06 }, 0)
        .to(iconOutline, { strokeDashoffset: 0, duration: 1.3, ease: 'power2.inOut' }, 0.1)
        .from(q('.intro__icon-fill'), { autoAlpha: 0, duration: 0.5 }, 1.0)
        .from(q('.intro__tagline'), { autoAlpha: 0, y: 10, duration: 0.5 }, 1.0)
        .to(q('.intro__logo'), { autoAlpha: 0, scale: 0.8, filter: 'blur(8px)', duration: 0.5, ease: 'power2.in' }, 1.75)

        // 2. Tu problema / Nuestra solución
        .to(q('.intro__divider'), { scaleY: 1, duration: 0.8, ease: 'expo.inOut' }, 2.05)
        .to(q('.intro__col'), { autoAlpha: 1, duration: 0.4, stagger: 0.15 }, 2.25)
        .from(q('.intro__col .intro__label'), { y: 20, duration: 0.6, stagger: 0.15 }, 2.25)
        .to(q('.intro__scribble'), { strokeDashoffset: 0, duration: 1.5, ease: 'none' }, 2.4)
        .to(circuit, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut' }, 2.7)
        .to(q('.intro__node'), { autoAlpha: 1, scale: 1, duration: 0.3, stagger: 0.12, ease: 'back.out(3)' }, 2.75)
        .fromTo(packet, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }, 3.5)
        .to({ t: 0 }, {
          t: 1, duration: 0.9, ease: 'power1.inOut',
          onUpdate() {
            const pt = circuit.getPointAtLength(this.targets()[0].t * cLen);
            packet.setAttribute('cx', pt.x); packet.setAttribute('cy', pt.y);
          },
        }, 3.5)
        .from(q('.intro__caption'), { autoAlpha: 0, y: 12, duration: 0.6, stagger: 0.15 }, 2.9)

        // 3. Del caos a una web que vende
        .to(q('.intro__split'), { autoAlpha: 0, y: -30, duration: 0.5, ease: 'power2.in' }, 4.55)
        .to(q('.intro__head .ln > span'), { yPercent: 0, duration: 0.9, ease: 'expo.out', stagger: 0.1 }, 4.85)

        // 4. Telón
        .to(q('.intro__stage, .intro__ui'), { autoAlpha: 0, duration: 0.35, ease: 'power2.in' }, 5.8)
        .add(() => doneRef.current(), 5.9)
        .to(q('.intro__half--top'), { yPercent: -100, duration: 1.1, ease: 'expo.inOut' }, 5.95)
        .to(q('.intro__half--bot'), { yPercent: 100, duration: 1.1, ease: 'expo.inOut' }, 5.95)
        .add(() => setGone(true));

      // El contador sigue el avance de la intro
      tl.eventCallback('onUpdate', () => {
        counter.p = Math.min(100, Math.round((tl.time() / 5.8) * 100));
        setN(counter.p);
      });

      if (seen) tl.timeScale(2.2);
      const fonts = document.fonts ? document.fonts.ready : Promise.resolve();
      Promise.race([fonts, new Promise((r) => setTimeout(r, 1500))]).then(() => tl.play());
    }, root);

    return () => ctx.revert();
  }, []);

  const skip = () => {
    const tl = tlRef.current;
    if (tl && tl.time() < 5.8) tl.seek(5.8);
  };

  if (gone) return null;

  return (
    <div className="intro" ref={root} role="status" aria-label={`Cargando ${n}%`}>
      <div className="intro__half intro__half--top" />
      <div className="intro__half intro__half--bot" />

      <div className="intro__ui">
        <div className="intro__top">
          <Logo height={26} color="#eaf6fb" />
          <p className="mono intro__meta">Webs y sistemas · 100% remoto</p>
        </div>
        <div className="intro__bottom">
          <button type="button" className="mono intro__skip" onClick={skip}>Saltar intro →</button>
          <p className="intro__count mono">{String(n).padStart(3, '0')}<span>%</span></p>
        </div>
        <div className="intro__bar"><span style={{ transform: `scaleX(${n / 100})` }} /></div>
      </div>

      <div className="intro__stage">
        <div className="intro__logo">
          <div className="intro__icon">
            <LogoIcon className="intro__icon-fill" size={170} color="#8ff5f8" />
            <svg className="intro__icon-line" viewBox="80 55 452 428" width="170" height="170" aria-hidden="true">
              <path d={LOGO_ICON.d} />
            </svg>
          </div>
          <p className="mono intro__tagline">Preparando tu próxima web</p>
        </div>

        <div className="intro__split">
          <div className="intro__col intro__col--prob">
            <p className="mono intro__label"><span>01</span> Tu problema</p>
            <svg viewBox="0 0 400 240" className="intro__art" aria-hidden="true">
              <path className="intro__scribble" d={SCRIBBLE} />
            </svg>
            <p className="intro__caption">Una web que nadie encuentra, cotizaciones a mano y Excel por todos lados.</p>
          </div>
          <div className="intro__divider" />
          <div className="intro__col intro__col--sol">
            <p className="mono intro__label"><span>02</span> Nuestra solución</p>
            <svg viewBox="0 0 400 240" className="intro__art" aria-hidden="true">
              <path className="intro__circuit" d={CIRCUIT} />
              {NODES.map(([x, y], i) => (
                <circle key={i} className="intro__node" cx={x} cy={y} r="7" />
              ))}
              <circle className="intro__packet" cx="12" cy="170" r="5" />
            </svg>
            <p className="intro__caption">Una web rápida, un cotizador que trabaja solo y tus datos en orden.</p>
          </div>
        </div>

        <h2 className="intro__head display" aria-label="Del caos a una web que vende">
          <span className="ln" aria-hidden="true"><span className="red">Del caos</span></span>
          <span className="ln" aria-hidden="true"><span>a una web <span className="it">que vende</span></span></span>
        </h2>
      </div>
    </div>
  );
}
