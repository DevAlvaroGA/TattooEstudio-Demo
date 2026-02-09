import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-black py-20 border-t border-white/10 text-center md:text-left">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12">

        <div className="space-y-6">
          <a href="#" className="flex items-center justify-center md:justify-start gap-2 group">
            <div className="w-6 h-6 bg-brand-accent flex items-center justify-center rounded-sm">
              <span className="material-symbols-outlined text-black font-bold text-sm">ink_pen</span>
            </div>
            <span className="font-display font-bold text-lg tracking-tighter uppercase text-white">Obsidian</span>
          </a>
          <p className="text-brand-muted text-sm leading-relaxed">
            Premium tattoo artistry in the heart of Los Angeles. Where permanence meets perfection.
          </p>
        </div>

        <div>
          <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">{t.footer.studio}</h4>
          <ul className="space-y-4 text-brand-muted text-sm">
            <li><a href="#philosophy" className="hover:text-brand-accent transition-colors">{t.navbar.philosophy}</a></li>
            <li><a href="#artists" className="hover:text-brand-accent transition-colors">{t.navbar.artists}</a></li>
            <li><a href="#faq" className="hover:text-brand-accent transition-colors">{t.navbar.faq}</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">{t.footer.social}</h4>
          <ul className="space-y-4 text-brand-muted text-sm">
            <li><a href="#" className="hover:text-brand-accent transition-colors">Instagram</a></li>
            <li><a href="#" className="hover:text-brand-accent transition-colors">Twitter</a></li>
            <li><a href="#" className="hover:text-brand-accent transition-colors">TikTok</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">{t.footer.legal}</h4>
          <ul className="space-y-4 text-brand-muted text-sm">
            <li><a href="#" className="hover:text-brand-accent transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-brand-accent transition-colors">Terms of Service</a></li>
          </ul>
        </div>

      </div>
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 mt-20 pt-8 border-t border-white/5 text-center text-brand-muted text-xs">
        {t.footer.copyright}
      </div>
    </footer>
  );
};

export default Footer;