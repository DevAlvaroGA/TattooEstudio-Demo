import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'framer-motion';

const Styles: React.FC = () => {
    const { t } = useLanguage();

    const styleItems = [
        {
            key: 'Realism',
            image: "https://imgs.search.brave.com/VQ_I9yJsxVRD3KUTZ4PTL_dNQuCuYCJFQzazysZ7cbM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMud2l4c3RhdGlj/LmNvbS9tZWRpYS9m/NzMyNTBfZDU3N2Iw/NTQyNDM3NDJhYjk1/ZGI0ZmVmNmJkNzYz/OTN-bXYyLndlYnAv/djEvZmlsbC93XzQ4/MCxoXzY0MCxmcF8w/LjU0XzAuNDgscV85/MCxlbmNfYXZpZixx/dWFsaXR5X2F1dG8v/ZjczMjUwX2Q1Nzdi/MDU0MjQzNzQyYWI5/NWRiNGZlZjZiZDc2/Mzkzfm12Mi53ZWJw",
            border: "border-brand-accent/20"
        },
        {
            key: 'Neo-Tradicional',
            image: "https://imgs.search.brave.com/XJw9BYuhJqASHA_Q9NkHTKaM8cx0CEZfKoNVTvhhGgQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/ZXNhcG1hZHJpZC5j/b20vc3RvcmFnZS8y/MDI1LzA4L25lby10/cmFpZGljaW9uYWwt/dGF0dWFqZS0yLTEw/MjR4ODE2LmpwZw",
            border: "border-brand-accent/20"
        },
        {
            key: 'Geometric',
            image: "https://imgs.search.brave.com/ambt2gu79XiJBt7jgWvOiQ2OYEJZ9U91TOYeXmfG-e8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzUxLzZh/L2QzLzUxNmFkM2Vj/NmZlODc4MGRiNTNi/ZWJmZmM5YmVkYTc2/LmpwZw",
            border: "border-brand-accent/20"
        },
        {
            key: 'Line Art',
            image: "https://imgs.search.brave.com/pv0YilruFS0PO4-ezXDe6vnrGJCy68t4Vd9aEWcp2S4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/Ym9yZWRwYW5kYS5j/b20vYmxvZy93cC1j/b250ZW50L3VwbG9h/ZHMvMjAyMy8wMS82/M2Q4ZGQ2ZjAxZDRm/X3NpbmdsZS1saW5l/LXRhdHRvb3MtcGFy/dC0yLmpwZw",
            border: "border-brand-accent/20"
        },
    ];

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariant = {
        hidden: { opacity: 0, scale: 0.9 },
        show: { opacity: 1, scale: 1 }
    };

    return (
        <section id="styles" className="py-24 bg-brand-dark relative">
            <div className="absolute inset-0 bg-neutral-900/50 pointer-events-none -z-10"></div>

            <div className="max-w-[1400px] mx-auto px-6 md:px-12">
                <motion.div
                    className="mb-16 text-center"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h4 className="text-brand-accent font-bold uppercase tracking-[0.2em] text-xs mb-4">{t.styles.subtitle}</h4>
                    <h2 className="font-display font-black text-4xl md:text-5xl text-white uppercase">{t.styles.title}</h2>
                </motion.div>

                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    {styleItems.map((style, index) => (
                        <motion.div
                            key={style.key}
                            variants={itemVariant}
                            className={`group relative aspect-[3/4] overflow-hidden rounded-sm border ${style.border} bg-brand-surface cursor-pointer`}
                        >
                            {/* Image */}
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                style={{ backgroundImage: `url("${style.image}")` }}
                            />

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                            {/* Text */}
                            <div className="absolute bottom-0 left-0 p-6 w-full">
                                <h3 className="text-xl font-bold text-white uppercase mb-2 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                                    {t.styles.items[index].name}
                                </h3>
                                <p className="text-xs text-brand-muted opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-75">
                                    {t.styles.items[index].desc}
                                </p>
                            </div>

                            {/* Hover Border Glow */}
                            <div className="absolute inset-0 border-2 border-transparent group-hover:border-brand-accent/50 transition-colors pointer-events-none rounded-sm"></div>
                        </motion.div>
                    ))}
                </motion.div>

                <motion.div
                    className="mt-12 flex justify-center"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                >
                    <a href="#portfolio" className="px-8 py-3 bg-white/5 border border-white/10 text-white font-bold uppercase text-xs tracking-widest hover:bg-brand-accent hover:text-black hover:border-brand-accent transition-all duration-300">
                        {t.styles.button}
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default Styles;
