import { useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import HiringAssistant from './components/HiringAssistant';

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  const appShellRef = useRef(null);

  useEffect(() => {
    document.body.classList.remove('theme-dark', 'theme-light');
    document.body.classList.add(`theme-${theme}`);
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return undefined;
    }

    const glowCards = Array.from(document.querySelectorAll('[data-mouse-glow]'));

    if (!glowCards.length) {
      return undefined;
    }

    const cleanups = glowCards.map((card) => {
      let frameId = 0;

      const syncGlowPosition = (event) => {
        const activeSurface = event.target.closest('[data-mouse-glow]');

        if (activeSurface !== card) {
          card.setAttribute('data-glow-active', 'false');
          return;
        }

        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        if (frameId) {
          window.cancelAnimationFrame(frameId);
        }

        frameId = window.requestAnimationFrame(() => {
          card.style.setProperty('--glow-x', `${x}px`);
          card.style.setProperty('--glow-y', `${y}px`);
          card.setAttribute('data-glow-active', 'true');
        });
      };

      const disableGlow = () => {
        if (frameId) {
          window.cancelAnimationFrame(frameId);
          frameId = 0;
        }

        card.setAttribute('data-glow-active', 'false');
      };

      card.addEventListener('pointerenter', syncGlowPosition);
      card.addEventListener('pointermove', syncGlowPosition);
      card.addEventListener('pointerleave', disableGlow);

      return () => {
        if (frameId) {
          window.cancelAnimationFrame(frameId);
        }

        card.removeEventListener('pointerenter', syncGlowPosition);
        card.removeEventListener('pointermove', syncGlowPosition);
        card.removeEventListener('pointerleave', disableGlow);
      };
    });

    return () => {
      cleanups.forEach((cleanup) => cleanup());
    };
  }, []);

  useEffect(() => {
    const appShell = appShellRef.current;

    if (!appShell || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return undefined;
    }

    let frameId = 0;

    const syncPageGlow = (event) => {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }

      frameId = window.requestAnimationFrame(() => {
        appShell.style.setProperty('--page-glow-x', `${event.clientX}px`);
        appShell.style.setProperty('--page-glow-y', `${event.clientY}px`);
        appShell.setAttribute('data-page-glow-active', 'true');
      });
    };

    const disablePageGlow = () => {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      }

      appShell.setAttribute('data-page-glow-active', 'false');
    };

    window.addEventListener('pointermove', syncPageGlow, { passive: true });
    window.addEventListener('pointerdown', syncPageGlow, { passive: true });
    window.addEventListener('blur', disablePageGlow);
    document.addEventListener('pointerleave', disablePageGlow);

    return () => {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }

      window.removeEventListener('pointermove', syncPageGlow);
      window.removeEventListener('pointerdown', syncPageGlow);
      window.removeEventListener('blur', disablePageGlow);
      document.removeEventListener('pointerleave', disablePageGlow);
    };
  }, []);

  const toggleTheme = () => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div
      ref={appShellRef}
      data-page-glow-active="false"
      className="app-shell relative min-h-screen overflow-x-hidden bg-base text-white transition-colors duration-500"
    >
      <div className="app-radial pointer-events-none absolute inset-0 bg-hero-radial transition-opacity duration-500" />
      <div className="app-grid pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:72px_72px] opacity-20 transition-opacity duration-500" />
      <div className="page-pointer-glow pointer-events-none fixed inset-0 transition-opacity duration-300" />

      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <main className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>

      <HiringAssistant />
      <Footer />
    </div>
  );
}

export default App;
