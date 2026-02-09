import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'framer-motion';

const Portfolio: React.FC = () => {
  const { t } = useLanguage();

  const works = [
    { id: 1, img: "https://imgs.search.brave.com/ExXQIzteUyV-lujyRTrpOZ0vewHXxLYueWmzHDqQyYk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbmZl/cm5vdGF0dG9vYmFy/Y2Vsb25hLmNvbS93/cC1jb250ZW50L3Vw/bG9hZHMvMjAxOS8w/Mi90YXR1YWplcy1j/YWxhdmVyYXMtY29z/dGlsbGFzLWFjdWFy/ZWxhLnBuZw", col: "span-1", row: "span-1" },
    { id: 2, img: "https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?auto=format&fit=crop&q=80&w=800", col: "span-1", row: "span-2" },
    { id: 3, img: "https://imgs.search.brave.com/fNSd_LyPn86hLrB4E99cH_nj1yqXhMen8xWZMCHGbDA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWdw/cm94eS5kb21lc3Rp/a2Eub3JnL3Vuc2Fm/ZS93OjgyMC9wbGFp/bi9zcmM6Ly9jb250/ZW50LWl0ZW1zLzAx/NC85ODcvMDQ4L2lu/dGVyaW9yX2ltZzJf/YmxhY2t3d29yay1v/cmlnaW5hbC5qcGc_/MTcwODAzNjY5MQ", col: "span-1", row: "span-1" },
    { id: 4, img: "https://imgs.search.brave.com/c4eu2CxCoDq3lWDkMXgR3Z0T3s1Chz5P7x71mb_gmwQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/Zm90by1ncmF0aXMv/aG9tYnJlLW11c2N1/bG9zby1kaXNlbm8t/aG9tYnJvLW5lZ3Jv/LXRhdHVhZG8tZ2Vu/ZXJhZG8taWFfMTg4/NTQ0LTU0NDIwLmpw/Zz9zZW10PWFpc19o/eWJyaWQ", col: "span-2", row: "span-1" },
    { id: 5, img: "https://imgs.search.brave.com/1Sb1aWuAQ66L-St1XX-vu2Zw6n4BGA8MAB_ChwtlAcs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jb250/ZW50Lmluc3R5bGUu/ZXMvbWVkaW8vMjAy/My8wNS8wMy9pZGVh/cy10YXR1YWplcy00/MF9hMjMxNTdkMl8y/MzA1MDMxODA2Mjlf/OTc0eDk3NC5qcGc", col: "span-1", row: "span-1" },
  ];

  return (
    <section id="portfolio" className="py-24 bg-brand-dark">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <span className="text-brand-accent font-bold uppercase tracking-widest text-xs mb-4 block">{t.portfolio.subtitle}</span>
            <h2 className="font-display font-black text-4xl md:text-5xl text-white uppercase">{t.portfolio.title}</h2>
          </div>
          <a href="#" className="hidden md:flex items-center gap-2 text-white uppercase font-bold text-xs tracking-widest hover:text-brand-accent transition-colors group">
            All Projects
            <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">arrow_forward</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[300px] gap-4">
          {works.map((work) => (
            <motion.div
              key={work.id}
              className={`relative group overflow-hidden bg-brand-surface ${work.col === 'span-2' ? 'md:col-span-2' : ''} ${work.row === 'span-2' ? 'md:row-span-2' : ''}`}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <img src={work.img} alt="Tattoo Work" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="material-symbols-outlined text-white text-4xl drop-shadow-lg">visibility</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 flex justify-center md:hidden">
          <a href="#" className="flex items-center gap-2 text-white uppercase font-bold text-xs tracking-widest hover:text-brand-accent transition-colors">
            All Projects
            <span className="material-symbols-outlined">arrow_forward</span>
          </a>
        </div>

      </div>
    </section>
  );
};

export default Portfolio;