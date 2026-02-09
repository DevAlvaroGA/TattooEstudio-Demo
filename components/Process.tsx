import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'framer-motion';

const Process: React.FC = () => {
  const { t } = useLanguage();

  const stepImages = [
    "https://images.unsplash.com/photo-1542382257-80dedb725088?q=80&w=2600&auto=format&fit=crop", // Consultation
    "https://imgs.search.brave.com/iNJxg6zcigvEVwGzyC_I5JeyXir4u42Z4lymmDKmoDU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTA2/NjYxMzI2NC9lcy9m/b3RvL21hZXN0cm8t/ZGlidWpvLXBlcnNv/bmFsaXphZG8tdGF0/dG9vLWRpc2UlQzMl/QjFvLWRlLXRhdHVh/amUuanBnP3M9NjEy/eDYxMiZ3PTAmaz0y/MCZjPU93ZWlibWot/Z2FsdDZPU1c1enpS/VnhHYnE1R3JoUUxo/VF9weUo0QmQtUGc9", // Design
    "https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?q=80&w=2787&auto=format&fit=crop", // Session
    "https://imgs.search.brave.com/uzm4MrwKm8tngLZQd49ZhXzcEwgL2wRz_6lGZ9bpGOE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbmtz/d2VldHRhdHRvby5l/cy93cC1jb250ZW50/L3VwbG9hZHMvMjAy/MC8wNi9ndWlhLWN1/cmFyLXRhdHVhamUt/cmVjaWVuLWhlY2hv/LWlua3N3ZWV0dGF0/dG9vLmpwZw"  // Healing
  ];

  return (
    <section id="process" className="py-32 bg-brand-dark relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute left-0 top-1/4 w-96 h-96 bg-brand-accent/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="mb-20 text-center">
          <span className="text-brand-accent font-bold uppercase tracking-widest text-xs mb-4 block">
            {t.process.tag}
          </span>
          <h2 className="font-display font-black text-4xl md:text-5xl text-white uppercase">
            {t.process.titleStart} <br /> {t.process.titleEnd} <span className="text-brand-muted">{t.process.titleEndHighlight}</span>
          </h2>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-brand-accent/50 to-transparent z-0"></div>

          <div className="space-y-24">
            {t.process.steps.map((step, index) => (
              <motion.div
                key={index}
                className={`relative flex flex-col md:flex-row gap-8 md:gap-24 items-center ${index % 2 === 1 ? 'md:flex-row-reverse' : ''
                  }`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                {/* Number Bubble (Center) */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-8 h-8 bg-brand-dark border border-brand-accent flex items-center justify-center rounded-full z-10 shadow-[0_0_15px_rgba(204,255,0,0.3)]">
                  <div className="w-2 h-2 bg-brand-accent rounded-full"></div>
                </div>

                {/* Content Side */}
                <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${index % 2 === 1 ? 'md:text-left' : 'md:text-right'
                  }`}>
                  <span className="text-brand-accent font-display text-5xl font-bold opacity-20 block mb-2">0{index + 1}</span>
                  <h3 className="text-2xl font-bold text-white uppercase mb-4">{step.title}</h3>
                  <p className="text-brand-muted text-sm leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                {/* Image Side */}
                <div className="w-full md:w-1/2 pl-12 md:pl-0">
                  <div className="aspect-video bg-brand-surface overflow-hidden relative group rounded-sm border border-white/5 hover:border-brand-accent/30 transition-colors">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                      style={{ backgroundImage: `url("${stepImages[index]}")` }}
                    ></div>
                    <div className="absolute inset-0 bg-black/50 group-hover:bg-transparent transition-colors duration-500"></div>
                  </div>
                </div>

              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;