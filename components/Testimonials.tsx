import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'framer-motion';

const Testimonials: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="py-24 bg-brand-surface border-t border-white/5 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            <span className="text-brand-accent font-bold uppercase tracking-widest text-xs mb-6 block">{t.testimonials.tag}</span>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-8 leading-tight">
              {t.testimonials.title}
            </h2>
            <div className="flex gap-2 mb-8">
              {[1, 2, 3, 4, 5].map((star) => (
                <span key={star} className="material-symbols-outlined text-brand-accent text-sm">star</span>
              ))}
            </div>
            <p className="text-xl text-brand-text font-light italic leading-relaxed mb-6">
              {t.testimonials.mainQuote}
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/10 rounded-full overflow-hidden">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200" alt="Client" className="w-full h-full object-cover" />
              </div>
              <div>
                <p className="text-white font-bold uppercase text-sm">Sarah Jenkins</p>
                <p className="text-brand-muted text-xs uppercase tracking-wider">Collector</p>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {t.testimonials.reviews.map((review, index) => (
              <motion.div
                key={index}
                className={`bg-brand-dark p-8 border border-white/5 hover:border-brand-accent/30 transition-colors ${index % 2 !== 0 ? 'mt-8 md:mt-12' : ''}`}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <p className="text-brand-muted text-sm mb-6 leading-relaxed">
                  {review.text}
                </p>
                <p className="text-white font-bold text-xs uppercase">{review.author}</p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Testimonials;