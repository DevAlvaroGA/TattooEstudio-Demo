import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t, language, setLanguage } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t.navbar.philosophy, href: '#philosophy' },
    { name: t.navbar.styles, href: '#styles' },
    { name: t.navbar.process, href: '#process' },
    { name: t.navbar.portfolio, href: '#portfolio' },
    { name: t.navbar.artists, href: '#artists' },
    { name: t.navbar.faq, href: '#faq' },
  ];

  const toggleLanguage = () => {
    setLanguage(language === 'es' ? 'en' : 'es');
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 border-b ${scrolled ? 'bg-brand-dark/95 backdrop-blur-md border-white/5 py-4' : 'bg-transparent border-transparent py-6'
        }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group z-50 relative">
          <div className="w-8 h-8 bg-brand-accent flex items-center justify-center rounded-sm transition-transform group-hover:rotate-45 duration-300">
            <span className="material-symbols-outlined text-black font-bold">ink_pen</span>
          </div>
          <span className="font-display font-bold text-xl tracking-tighter uppercase text-white group-hover:text-brand-accent transition-colors">
            Obsidian
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-bold uppercase tracking-widest text-brand-muted hover:text-white transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-brand-accent transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}

          <button
            onClick={toggleLanguage}
            className="text-xs font-bold uppercase tracking-widest text-brand-accent hover:text-white transition-colors border border-brand-accent/30 px-3 py-1 rounded hover:bg-brand-accent/10"
          >
            {language === 'es' ? 'EN' : 'ES'}
          </button>

          <a
            href="#contact"
            className="ml-6 px-6 py-3 border border-white/20 text-xs font-bold uppercase tracking-widest text-white hover:bg-brand-accent hover:border-brand-accent hover:text-black transition-all duration-300"
          >
            {t.navbar.contact}
          </a>
        </nav>

        {/* Mobile Toggle & Lang */}
        <div className="flex items-center gap-4 lg:hidden z-50 relative">
          <button
            onClick={toggleLanguage}
            className="text-xs font-bold uppercase tracking-widest text-brand-accent hover:text-white transition-colors border border-brand-accent/30 px-3 py-1 rounded"
          >
            {language === 'es' ? 'EN' : 'ES'}
          </button>

          <button
            className="text-white hover:text-brand-accent transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="material-symbols-outlined text-3xl">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-30 bg-brand-dark flex flex-col items-center justify-center gap-8 transition-all duration-500 lg:hidden ${mobileMenuOpen ? 'opacity-100 pointer-events-auto translate-x-0' : 'opacity-0 pointer-events-none translate-x-full'
          }`}
      >
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="font-display text-3xl font-bold uppercase text-white hover:text-brand-accent transition-colors"
            onClick={() => setMobileMenuOpen(false)}
          >
            {link.name}
          </a>
        ))}
        <a
          href="#contact"
          className="mt-8 px-8 py-4 bg-brand-accent text-black font-bold uppercase tracking-widest"
          onClick={() => setMobileMenuOpen(false)}
        >
          {t.navbar.contact}
        </a>
      </div>
    </header>
  );
};

export default Navbar;