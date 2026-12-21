import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../lib/motion.js';
import './HeroCompare.css';

// Tarjeta "Antes / Después": la misma web vieja y rediseñada. La barra se mueve sola
// y, al pasar el mouse o el dedo, la persona la controla.
export default function HeroCompare({ ready }) {
  const root = useRef(null);

  useGSAP(
    () => {
      const el = root.current;
      const pos = { p: 50 };
      const apply = () => el.style.setProperty('--pos', pos.p.toFixed(2) + '%');
      apply();
      if (prefersReducedMotion()) return;

      let auto, resume;
      const startAuto = () => {
        auto?.kill();
        auto = gsap.timeline({ repeat: -1 })
          .to(pos, { p: 24, duration: 2.2, ease: 'sine.inOut', onUpdate: apply })
          .to(pos, { p: 78, duration: 3.2, ease: 'sine.inOut', onUpdate: apply })
          .to(pos, { p: 50, duration: 2, ease: 'sine.inOut', onUpdate: apply });
      };

      if (!ready) {
        gsap.set(el, { clipPath: 'inset(0 0 0 100% round 18px)', opacity: 0 });
        return;
      }
      gsap.to(el, {
        clipPath: 'inset(0 0 0 0% round 18px)', opacity: 1, duration: 1.3, ease: 'expo.inOut', delay: 0.7,
        onComplete: () => { gsap.set(el, { clearProps: 'clipPath' }); startAuto(); },
      });

      const follow = gsap.quickTo(pos, 'p', { duration: 0.45, ease: 'power3.out', onUpdate: apply });
      const onMove = (e) => {
        const r = el.getBoundingClientRect();
        follow(gsap.utils.clamp(4, 96, ((e.clientX - r.left) / r.width) * 100));
      };
      const onEnter = () => { resume?.kill(); auto?.pause(); };
      const onLeave = () => { resume?.kill(); resume = gsap.delayedCall(0.8, startAuto); };
      el.addEventListener('pointerenter', onEnter);
      el.addEventListener('pointermove', onMove);
      el.addEventListener('pointerdown', onMove);
      el.addEventListener('pointerleave', onLeave);
      return () => {
        auto?.kill();
        resume?.kill();
        el.removeEventListener('pointerenter', onEnter);
        el.removeEventListener('pointermove', onMove);
        el.removeEventListener('pointerdown', onMove);
        el.removeEventListener('pointerleave', onLeave);
      };
    },
    { dependencies: [ready], scope: root }
  );

  return (
    <div className="hc" ref={root} data-cursor="Desliza" role="img" aria-label="Comparación: una web antigua frente a la misma web rediseñada por Dataminds Studio">
      {/* ANTES: la web vieja */}
      <div className="hc__layer hc__old" aria-hidden="true">
        <div className="old__nav">
          <b>MI EMPRESA S.A.C.</b>
          <span><u>Inicio</u> | <u>Nosotros</u> | <u>Contacto</u></span>
        </div>
        <div className="old__body">
          <div className="old__txt">
            <p className="old__h">¡¡Bienvenidos a nuestra página web!!</p>
            <p className="old__p">Somos una empresa líder con años de experiencia brindando servicios de calidad a nuestros clientes...</p>
            <span className="old__btn">Click aquí</span>
            <span className="old__count">Visitante N° 000123</span>
          </div>
          <div className="old__img"><span>imagen.jpg</span></div>
        </div>
      </div>

      {/* DESPUÉS: la misma web, rediseñada */}
      <div className="hc__layer hc__new" aria-hidden="true">
        <div className="new__nav">
          <b><i />Tu Empresa</b>
          <span>Servicios · Casos · Contacto</span>
          <em>Cotizar</em>
        </div>
        <div className="new__body">
          <div className="new__txt">
            <p className="new__h">Tu negocio, <span>en otro nivel</span></p>
            <p className="new__p">Atención rápida, precios claros y pedidos por WhatsApp.</p>
            <span className="new__btn">Pedir ahora →</span>
          </div>
          <div className="new__img">
            <span className="new__bars">{[45, 62, 54, 78, 70, 92].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</span>
            <span className="new__toast">✓ Pedido confirmado</span>
          </div>
        </div>
      </div>

      <span className="hc__tag hc__tag--old">Antes</span>
      <span className="hc__tag hc__tag--new">Después</span>
      <span className="hc__handle" aria-hidden="true">
        <i>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6" /></svg>
        </i>
      </span>
    </div>
  );
}
