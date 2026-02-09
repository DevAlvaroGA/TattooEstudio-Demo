import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'framer-motion';

const ArtistCard: React.FC<{ name: string; speciality: string; image: string; bookText: string }> = ({ name, speciality, image, bookText }) => (
  <motion.div
    className="group relative flex flex-col"
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
  >
    <div className="relative aspect-[3/4] overflow-hidden bg-brand-surface mb-6 grayscale hover:grayscale-0 transition-all duration-500 rounded-sm">
      <img src={image} alt={name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
        <button className="w-full py-3 bg-brand-accent text-black font-bold uppercase tracking-widest text-xs hover:bg-white transition-colors">
          {bookText}
        </button>
      </div>
    </div>
    <h3 className="text-2xl font-display font-bold text-white uppercase mb-1">{name}</h3>
    <p className="text-brand-muted text-sm tracking-wide">{speciality}</p>
  </motion.div>
);

const Artists: React.FC = () => {
  const { t } = useLanguage();

  const artistImages = [
    "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1596245195341-b33a7f275fdb?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=800"
  ];

  const artistNames = ["Dante V.", "Elena K.", "Marcus T."];

  return (
    <section id="artists" className="py-24 bg-brand-surface border-y border-white/5 relative">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="mb-16 max-w-2xl px-4 md:px-0">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="font-display font-bold text-4xl text-white mb-6 uppercase"
          >
            {t.artists.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-brand-muted font-light leading-relaxed"
          >
            {t.artists.desc}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {artistNames.map((name, idx) => (
            <ArtistCard
              key={idx}
              name={name}
              speciality={t.artists.roles[idx]}
              image={artistImages[idx]}
              bookText={t.artists.book}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Artists;