import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'framer-motion';
import { Shield, Sparkles, PenTool } from 'lucide-react';

const Philosophy: React.FC = () => {
  const { t } = useLanguage();

  const stagger = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section id="philosophy" className="py-24 bg-brand-dark relative overflow-hidden">

      {/* Background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-accent/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

        {/* Visual - 3D Tilt Effect */}
        <motion.div
          className="relative perspective-1000"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="aspect-[4/5] bg-brand-surface overflow-hidden relative group rounded-sm shadow-2xl shadow-brand-accent/10"
            whileHover={{ rotateY: 5, rotateX: 5, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
          >
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
              style={{
                backgroundImage: 'url("https://images.unsplash.com/photo-1562962230-16e4623d36e6?q=80&w=2574&auto=format&fit=crop")',
              }}
            />
            {/* Overlay Text */}
            <div className="absolute bottom-0 left-0 p-8 w-full bg-gradient-to-t from-black/95 via-black/50 to-transparent">
              <p className="font-display font-bold text-6xl text-white/10 absolute -top-10 left-6 select-none">{t.philosophy.number}</p>
              <h3 className="text-2xl font-bold text-white uppercase mb-2 flex items-center gap-3">
                <Shield className="w-6 h-6 text-brand-accent" />
                {t.philosophy.imgTitle}
              </h3>
              <p className="text-sm text-brand-muted">{t.philosophy.imgDesc}</p>
            </div>
          </motion.div>
          {/* Decorative Elements */}
          <div className="absolute -bottom-6 -right-6 w-32 h-32 border-r border-b border-brand-accent/30 z-[-1]"></div>
          <div className="absolute -top-6 -left-6 w-32 h-32 border-l border-t border-white/10 z-[-1]"></div>
        </motion.div>

        {/* Text content converted to cards/grid */}
        <div className="space-y-10">
          <motion.h2
            className="font-display font-bold text-5xl md:text-6xl text-white leading-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {t.philosophy.titleStart} <br />
            <span className="text-brand-muted italic bg-gradient-to-r from-brand-accent to-white bg-clip-text text-transparent">
              {t.philosophy.titleHighlight}
            </span>
          </motion.h2>

          <motion.div
            className="space-y-6 text-lg text-brand-muted font-light leading-relaxed border-l-2 border-brand-accent/20 pl-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <p>{t.philosophy.paragraphs[0]}</p>
          </motion.div>

          {/* Cards instead of text */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <motion.div variants={item} className="p-6 bg-white/5 border border-white/10 hover:border-brand-accent/50 transition-colors group">
              <Sparkles className="w-8 h-8 text-brand-accent mb-4 group-hover:animate-pulse" />
              <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-2">{t.philosophy.stylesTitle}</h4>
              <p className="text-brand-muted text-xs leading-relaxed">{t.philosophy.stylesList}</p>
            </motion.div>

            <motion.div variants={item} className="p-6 bg-white/5 border border-white/10 hover:border-brand-accent/50 transition-colors group">
              <PenTool className="w-8 h-8 text-brand-accent mb-4 group-hover:rotate-12 transition-transform" />
              <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-2">{t.philosophy.approachTitle}</h4>
              <p className="text-brand-muted text-xs leading-relaxed">{t.philosophy.approachList}</p>
            </motion.div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Philosophy;