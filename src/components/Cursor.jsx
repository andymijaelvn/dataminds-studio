import { useEffect, useRef, useState } from 'react';
import { gsap } from '../lib/motion.js';
import './Cursor.css';

// Cursor personalizado: un punto y un anillo que lo sigue con retraso.
// Sobre elementos con data-cursor="Texto" el anillo crece y muestra el texto.
export default function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const [label, setLabel] = useState('');
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add('has-cursor');
    const dx = gsap.quickTo(dot.current, 'x', { duration: 0.08, ease: 'power3' });
    const dy = gsap.quickTo(dot.current, 'y', { duration: 0.08, ease: 'power3' });
    const rx = gsap.quickTo(ring.current, 'x', { duration: 0.45, ease: 'power3' });
    const ry = gsap.quickTo(ring.current, 'y', { duration: 0.45, ease: 'power3' });

    const move = (e) => {
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);
    };
    const over = (e) => {
      const t = e.target.closest('[data-cursor], a, button');
      if (!t) { ring.current.classList.remove('is-hover', 'is-label'); setLabel(''); return; }
      const text = t.getAttribute('data-cursor');
      ring.current.classList.add('is-hover');
      if (text) { ring.current.classList.add('is-label'); setLabel(text); }
      else { ring.current.classList.remove('is-label'); setLabel(''); }
    };
    const leave = () => gsap.to([dot.current, ring.current], { opacity: 0, duration: 0.2 });
    const enter = () => gsap.to([dot.current, ring.current], { opacity: 1, duration: 0.2 });

    window.addEventListener('pointermove', move);
    document.addEventListener('pointerover', over);
    document.addEventListener('pointerleave', leave);
    document.addEventListener('pointerenter', enter);
    return () => {
      document.documentElement.classList.remove('has-cursor');
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', over);
      document.removeEventListener('pointerleave', leave);
      document.removeEventListener('pointerenter', enter);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <>
      <div className="cursor-ring" ref={ring} aria-hidden="true"><span>{label}</span></div>
      <div className="cursor-dot" ref={dot} aria-hidden="true" />
    </>
  );
}
