import { useEffect, useState } from 'react';
import { startSmoothScroll, scrollToTarget, lockScroll, ScrollTrigger } from './lib/motion.js';
import { setupReveals } from './lib/reveals.js';
import Intro from './components/Intro.jsx';
import Cursor from './components/Cursor.jsx';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Build from './components/Build.jsx';
import Manifesto from './components/Manifesto.jsx';
import Works from './components/Works.jsx';
import Projects from './components/Projects.jsx';
import Services from './components/Services.jsx';
import Pricing from './components/Pricing.jsx';
import Quote from './components/Quote.jsx';
import Process from './components/Process.jsx';
import About from './components/About.jsx';
import Faq from './components/Faq.jsx';
import Cta from './components/Cta.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    startSmoothScroll();
    lockScroll(true);

    // Los enlaces internos (#seccion) usan el scroll suave
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const href = a.getAttribute('href');
      if (href.length < 2) return;
      e.preventDefault();
      scrollToTarget(href);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  useEffect(() => {
    if (!ready) return undefined;
    const off = setupReveals();
    ScrollTrigger.refresh();
    return off;
  }, [ready]);

  const handleLoaded = () => {
    lockScroll(false);
    setReady(true);
    requestAnimationFrame(() => ScrollTrigger.refresh());
  };

  return (
    <>
      <Intro onDone={handleLoaded} />
      <Cursor />
      <Nav ready={ready} />
      <main>
        <Hero ready={ready} />
        <Build />
        <Manifesto />
        <Works />
        <Projects />
        <Services />
        <Pricing />
        <Quote />
        <Process />
        <About />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
