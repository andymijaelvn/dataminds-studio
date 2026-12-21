import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../lib/motion.js';
import { waLink } from '../data/content.js';
import SplitChars from './SplitChars.jsx';
import RollText from './RollText.jsx';
import Magnetic from './Magnetic.jsx';
import Badge from './Badge.jsx';
import HeroCompare from './HeroCompare.jsx';
import './Hero.css';

// Portada: título gigante cuyas letras reaccionan al mouse, una luz que sigue
// al cursor sobre la cuadrícula y auroras de color de fondo.
export default function Hero({ ready }) {
  const root = useRef(null);

  useGSAP(
    () => {
      const hero = root.current;
      const reduce = prefersReducedMotion();
      const chars = gsap.utils.toArray('.hero__title .ch');

      // Coloca la tarjeta Antes/Después junto a las dos últimas líneas del título
      const head = hero.querySelector('.hero__head');
      const place = () => {
        const lines = head.querySelectorAll('.hero__title .line');
        if (lines.length < 4) return;
        const hr = head.getBoundingClientRect();
        const ins = [lines[2], lines[3]].map((l) => l.querySelector('.line__in').getBoundingClientRect());
        const left = Math.max(...ins.map((r) => r.right)) - hr.left;
        const fs = parseFloat(getComputedStyle(lines[2]).fontSize) || 100;
        const top = ins[0].top - hr.top + fs * 0.12;
        const bottom = ins[1].bottom - hr.top - fs * 0.02;
        const gap = Math.max(24, hr.width * 0.035);
        const w = hr.width - left - gap;
        const h = Math.min(bottom - top, w * 0.62);
        const side = window.innerWidth > 900 && w >= 300;
        head.classList.toggle('is-side', side);
        if (side) {
          head.style.setProperty('--vis-w', w + 'px');
          head.style.setProperty('--vis-h', h + 'px');
          head.style.setProperty('--vis-t', bottom - h + 'px');
        }
      };
      place();
      const ro = new ResizeObserver(place);
      ro.observe(head);
      document.fonts?.ready.then(place);

      // Luz que sigue al cursor (variables CSS)
      const setX = gsap.quickTo(hero, '--mx', { duration: 0.6, ease: 'power3.out' });
      const setY = gsap.quickTo(hero, '--my', { duration: 0.6, ease: 'power3.out' });
      gsap.set(hero, { '--mx': '70%', '--my': '40%' });

      if (reduce) return () => ro.disconnect();

      if (!ready) {
        gsap.set(chars, { yPercent: 115, rotate: 8 });
        gsap.set('.hero__fade', { opacity: 0, y: 30 });
        gsap.set('.hero__aurora i', { scale: 0.4, opacity: 0 });
        return () => ro.disconnect();
      }

      const tl = gsap.timeline({ delay: 0.1 });
      tl.to('.hero__aurora i', { scale: 1, opacity: 1, duration: 2.2, ease: 'expo.out', stagger: 0.15 }, 0)
        .to(chars, { yPercent: 0, rotate: 0, duration: 1.3, ease: 'expo.out', stagger: 0.02 }, 0.1)
        .to('.hero__fade', { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.1 }, '-=0.9');

      // Auroras que flotan sin parar
      gsap.utils.toArray('.hero__aurora i').forEach((el, i) => {
        gsap.to(el, {
          xPercent: gsap.utils.random(-25, 25), yPercent: gsap.utils.random(-20, 20),
          duration: 7 + i * 2, ease: 'sine.inOut', repeat: -1, yoyo: true,
        });
      });

      // Letras que se levantan cerca del cursor
      const fine = window.matchMedia('(pointer: fine)').matches;
      const movers = chars.map((c) => ({
        el: c,
        y: gsap.quickTo(c, 'y', { duration: 0.5, ease: 'power3.out' }),
        s: gsap.quickTo(c, 'scaleY', { duration: 0.5, ease: 'power3.out' }),
      }));
      gsap.set(chars, { transformOrigin: '50% 100%' });

      const onMove = (e) => {
        const r = hero.getBoundingClientRect();
        setX(((e.clientX - r.left) / r.width) * 100 + '%');
        setY(((e.clientY - r.top) / r.height) * 100 + '%');
        if (!fine || tl.isActive()) return;
        const R = Math.max(180, r.width * 0.14);
        movers.forEach((m) => {
          const b = m.el.getBoundingClientRect();
          const dx = e.clientX - (b.left + b.width / 2);
          const dy = e.clientY - (b.top + b.height / 2);
          const f = Math.max(0, 1 - Math.hypot(dx, dy) / R);
          const k = f * f * (3 - 2 * f);
          m.y(-k * b.height * 0.16);
          m.s(1 + k * 0.14);
        });
      };
      const onLeave = () => movers.forEach((m) => { m.y(0); m.s(1); });
      hero.addEventListener('pointermove', onMove);
      hero.addEventListener('pointerleave', onLeave);

      // Al bajar, el título se aleja y se desenfoca
      gsap.to('.hero__title', {
        yPercent: -14, opacity: 0.25, filter: 'blur(6px)',
        ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
      });

      gsap.to('.hero__vis', {
        yPercent: -10, ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
      });

      return () => {
        ro.disconnect();
        hero.removeEventListener('pointermove', onMove);
        hero.removeEventListener('pointerleave', onLeave);
      };
    },
    { dependencies: [ready], scope: root }
  );

  return (
    <section id="inicio" className="hero" ref={root}>
      <div className="hero__aurora" aria-hidden="true"><i /><i /><i /></div>
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__spot" aria-hidden="true" />

      <div className="wrap hero__in">
        <div className="hero__head">
          <h1 className="hero__title display">
            <SplitChars parts={[{ text: 'Hacemos webs' }]} />
            <SplitChars parts={[{ text: 'que se ven ' }, { text: 'caras', className: 'it' }]} />
            <SplitChars parts={[{ text: 'y venden' }]} />
            <SplitChars parts={[{ text: 'de verdad.' }]} />
          </h1>
          <div className="hero__vis">
            <HeroCompare ready={ready} />
          </div>
        </div>

        <div className="hero__bottom">
          <p className="hero__lead hero__fade">
            Landing pages, tiendas, sistemas a medida y lo que tu negocio necesite.
            Diseño que enamora, código que aguanta y un precio que no asusta.
          </p>
          <div className="hero__ctas hero__fade">
            <Magnetic>
              <a href="#cotizador" className="btn btn--red roll-host" data-cursor="Cotizar">
                <RollText text="Cotizar mi proyecto" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={waLink('Hola, quiero información de Dataminds Studio')}
                target="_blank"
                rel="noopener"
                className="btn btn--ghost roll-host"
                data-cursor="Hablar"
              >
                <RollText text="Escribir por WhatsApp" />
              </a>
            </Magnetic>
          </div>
          <div className="hero__badge hero__fade">
            <Badge text="Cotiza en 1 minuto • Precio con IGV • " href="#cotizador" size={128} />
          </div>
        </div>
      </div>
    </section>
  );
}
