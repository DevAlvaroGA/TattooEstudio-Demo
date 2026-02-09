import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';

const FAQItem: React.FC<{ question: string; answer: string; isOpen: boolean; onClick: () => void }> = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className="border-b border-white/10">
      <button
        className="w-full py-8 flex justify-between items-center text-left group"
        onClick={onClick}
      >
        <span className={`font-display font-bold text-lg md:text-xl uppercase transition-colors ${isOpen ? 'text-brand-accent' : 'text-white group-hover:text-brand-accent'}`}>
          {question}
        </span>
        <span className={`material-symbols-outlined text-2xl transition-transform duration-300 ${isOpen ? 'rotate-180 text-brand-accent' : 'text-white/50'}`}>
          expand_more
        </span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="text-brand-muted text-sm md:text-base leading-relaxed max-w-2xl pb-8">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { t } = useLanguage();

  return (
    <section id="faq" className="py-24 bg-brand-dark">
      <div className="max-w-[1000px] mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <span className="text-brand-accent font-bold uppercase tracking-widest text-xs mb-4 block">{t.faq.tag}</span>
          <h2 className="font-display font-black text-4xl text-white uppercase">{t.faq.title}</h2>
        </div>

        <div className="space-y-2">
          {t.faq.items.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.q}
              answer={faq.a}
              isOpen={openIndex === index}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;