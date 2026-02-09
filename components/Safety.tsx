import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'framer-motion';

const Safety: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="safety" className="py-24 bg-brand-dark overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 border border-white/10 rounded-lg overflow-hidden bg-[#0a0a0a]">

          <div className="lg:col-span-7 p-8 md:p-16 flex flex-col justify-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display font-bold text-3xl text-white mb-8 uppercase"
            >
              {t.safety.title}
            </motion.h2>
            <div className="space-y-8">
              {t.safety.items.map((item, index) => (
                <motion.div
                  key={index}
                  className="flex gap-6"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="w-12 h-12 shrink-0 rounded bg-white/5 flex items-center justify-center text-brand-accent">
                    <span className="material-symbols-outlined text-2xl">
                      {index === 0 ? 'medical_services' : index === 1 ? 'recycling' : 'verified'}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-lg mb-2">{item.title}</h3>
                    <p className="text-brand-muted text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[400px] group">
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
              style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?q=80&w=2574&auto=format&fit=crop")' }}
            ></div>
            <div className="absolute inset-0 bg-brand-accent/10 mix-blend-overlay"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Safety;