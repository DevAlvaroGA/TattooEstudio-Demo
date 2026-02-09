import React, { useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { motion, useScroll, useTransform } from 'framer-motion';

const Contact: React.FC = () => {
  const { t } = useLanguage();
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logic would be here
  };

  return (
    <section id="contact" className="py-32 bg-brand-surface relative overflow-hidden">
      <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-brand-accent/5 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-20">

        {/* Info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-brand-accent font-bold uppercase tracking-widest text-xs mb-6 block">{t.contact.tag}</span>
          <h2 className="font-display font-black text-5xl md:text-7xl text-white mb-12 leading-[0.9]">
            {t.contact.title}
          </h2>

          <div className="space-y-12">
            <div>
              <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-4">Los Angeles</h4>
              <p className="text-brand-muted text-lg font-light">1234 Sunset Blvd,<br />Silver Lake, CA 90026</p>
            </div>
            <div>
              <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-4">Contact</h4>
              <p className="text-brand-muted text-lg font-light">info@obsidian-needle.com<br />+1 (323) 555-0199</p>
            </div>
            <div className="flex gap-4">
              {['instagram', 'facebook', 'mail'].map((icon) => (
                <a key={icon} href="#" className="w-12 h-12 border border-white/20 flex items-center justify-center text-white hover:bg-brand-accent hover:border-brand-accent hover:text-black transition-all duration-300">
                  <span className="material-symbols-outlined text-xl">{icon}</span>
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Form */}
        <div className="bg-brand-dark p-8 md:p-12 border border-white/5 relative z-10 group hover:border-brand-accent/30 transition-colors">
          <form ref={formRef} className="space-y-8" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-xs text-brand-muted uppercase tracking-widest font-bold">{t.contact.form.name}</label>
                <input type="text" className="w-full bg-transparent border-b border-white/20 py-2 text-white outline-none focus:border-brand-accent transition-colors" />
              </div>
              <div className="space-y-2">
                <label className="text-xs text-brand-muted uppercase tracking-widest font-bold">{t.contact.form.email}</label>
                <input type="email" className="w-full bg-transparent border-b border-white/20 py-2 text-white outline-none focus:border-brand-accent transition-colors" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs text-brand-muted uppercase tracking-widest font-bold">{t.contact.form.idea}</label>
              <textarea rows={4} className="w-full bg-transparent border-b border-white/20 py-2 text-white outline-none focus:border-brand-accent transition-colors resize-none"></textarea>
            </div>

            <button type="submit" className="w-full py-4 bg-white text-black font-bold uppercase tracking-widest hover:bg-brand-accent transition-colors mt-4">
              {t.contact.form.send}
            </button>
          </form>
        </div>

      </div>
    </section>
  );
};

export default Contact;