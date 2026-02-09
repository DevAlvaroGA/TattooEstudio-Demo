import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="relative h-screen min-h-[700px] w-full flex items-center overflow-hidden">
      {/* Background Image */}
      <motion.div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-60"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?q=80&w=2574&auto=format&fit=crop")',
        }}
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 20, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-brand-dark via-brand-dark/50 to-transparent"></div>
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-brand-dark/80 via-transparent to-transparent"></div>

      {/* Content */}
      <div className="relative z-20 max-w-[1400px] mx-auto px-6 md:px-12 w-full pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-2 mb-6"
        >
          <span className="flex items-center gap-3 text-brand-accent uppercase tracking-[0.3em] text-xs font-bold">
            <span className="w-8 h-[2px] bg-brand-accent"></span>
            {t.hero.subtitle}
          </span>
        </motion.div>

        <motion.h1
          className="font-display font-black text-6xl md:text-8xl lg:text-[7rem] leading-[0.9] text-white uppercase max-w-4xl mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {t.hero.titleStart} <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-600">{t.hero.titleHighlight}</span> <br />
          {t.hero.titleEnd} <span className="text-brand-accent relative inline-block">
            {t.hero.titleEndHighlight}
            <motion.span
              className="absolute bottom-2 left-0 w-full h-2 bg-brand-accent/20 -z-10"
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ delay: 1, duration: 0.8 }}
            />
          </span>
        </motion.h1>

        <motion.p
          className="max-w-xl text-brand-muted text-lg md:text-xl font-light leading-relaxed mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {t.hero.desc}
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <a
            href="#contact"
            className="group relative px-8 py-4 bg-brand-accent text-black font-bold uppercase tracking-widest overflow-hidden hover:scale-105 transition-transform duration-300"
          >
            <span className="relative z-10 flex items-center gap-2">
              {t.hero.ctaProject}
              <span className="material-symbols-outlined text-lg transition-transform group-hover:translate-x-1">arrow_forward</span>
            </span>
            <div className="absolute inset-0 bg-white transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100 z-0"></div>
          </a>

          <a
            href="#portfolio"
            className="px-8 py-4 border border-white/20 text-white font-bold uppercase tracking-widest hover:bg-white/10 transition-all hover:border-brand-accent flex items-center justify-center gap-2"
          >
            {t.hero.ctaGallery}
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 hidden md:block"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <span className="material-symbols-outlined text-white/50 text-4xl">keyboard_double_arrow_down</span>
      </motion.div>
    </section>
  );
};

export default Hero;