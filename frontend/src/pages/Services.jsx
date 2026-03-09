import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { Layers, Activity, Grid, Link as LinkIcon, Sparkles, Microscope } from 'lucide-react';

export default function Services() {
  const { t } = useTranslation();

  const services = [
    { icon: <Layers size={40} />, title: "Couronnes & Bridges", desc: "Zircone, Céramo-métallique, E-max. Précision numérique pour une esthétique parfaite." },
    { icon: <Activity size={40} />, title: "Prothèse Amovible", desc: "Partielle ou complète, résine ou stellite. Confort et fonctionnalité optimisés." },
    { icon: <Grid size={40} />, title: "Facettes Esthétiques", desc: "Transformez le sourire de vos patients avec nos facettes ultra-fines en céramique." },
    { icon: <LinkIcon size={40} />, title: "Implantologie", desc: "Solutions complètes sur implants, piliers personnalisés et barres de rétention." },
    { icon: <Sparkles size={40} />, title: "Blanchiment", desc: "Gouttières de blanchiment sur mesure pour un résultat professionnel à domicile." },
    { icon: <Microscope size={40} />, title: "CAO/FAO (CAD/CAM)", desc: "Flux de travail 100% numérique pour une précision au micron près." }
  ];

  return (
    <div className="bg-brand-bg py-32">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-32">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-brand-accent uppercase tracking-[0.4em] text-xs font-bold mb-6 block"
          >
            Notre Savoir-Faire
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl font-serif text-brand-primary mb-8"
          >
            Solutions <span className="italic text-brand-accent">Prothétiques</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-brand-primary/50 text-xl max-w-2xl mx-auto font-light leading-relaxed"
          >
            Une gamme complète de solutions alliant innovation technologique et précision artisanale pour des résultats d'exception.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {services.map((s, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-12 group hover:bg-brand-primary hover:text-white transition-all duration-700"
            >
              <div className="text-brand-accent mb-10 group-hover:text-white transition-colors duration-500">
                {s.icon}
              </div>
              <h3 className="text-3xl font-serif mb-6 group-hover:italic transition-all duration-500">{s.title}</h3>
              <p className="text-brand-primary/60 group-hover:text-white/70 leading-relaxed font-light transition-colors duration-500">
                {s.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
