import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Philosophy from './components/Philosophy';
import Styles from './components/Styles';
import Process from './components/Process';
import Portfolio from './components/Portfolio';
import Artists from './components/Artists';
import Safety from './components/Safety';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);

  // Simulate a high-end loader
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-brand-dark">
        <div className="flex flex-col items-center gap-4">
          <div className="h-[2px] w-32 bg-brand-surface overflow-hidden">
            <div className="h-full bg-brand-accent animate-[loading_1.5s_ease-in-out_infinite]" style={{ width: '50%' }}></div>
          </div>
          <span className="font-display font-bold tracking-[0.2em] text-sm uppercase text-brand-muted">Obsidian & Needle</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-dark text-brand-text font-sans selection:bg-brand-accent selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <Philosophy />
        <Styles />
        <Process />
        <Portfolio />
        <Artists />
        <Safety />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;