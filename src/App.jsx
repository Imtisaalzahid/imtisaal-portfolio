import React, { useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WorkPortfolio from './components/WorkPortfolio';

export default function App() {
  // 'home' | 'portfolio'
  const [view, setView] = useState('home');
  // Track transition direction for animation class
  const [transitionClass, setTransitionClass] = useState('');

  const goToPortfolio = useCallback(() => {
    setTransitionClass('page-enter-right');
    setView('portfolio');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const goToHome = useCallback(() => {
    setTransitionClass('page-enter-left');
    setView('home');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  // ── Work Portfolio View ──
  if (view === 'portfolio') {
    return (
      <div className={`page-wrapper ${transitionClass}`}>
        <WorkPortfolio onBack={goToHome} />
      </div>
    );
  }

  // ── Home / Main Portfolio View ──
  return (
    <div className={`min-h-screen bg-[#000000] text-[#e5e2e1] font-body selection:bg-accent-blue selection:text-white page-wrapper ${transitionClass}`}>
      <Navbar onPortfolioSwitch={goToPortfolio} />
      <main>
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
