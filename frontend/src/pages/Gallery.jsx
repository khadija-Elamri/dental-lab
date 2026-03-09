import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

export default function Gallery() {
  const { t } = useTranslation();
  const [filter, setFilter] = useState('All');
  const [selectedImg, setSelectedImg] = useState(null);

  const images = [
    { url: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800", category: "Couronne" },
    { url: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800", category: "Implant" },
    { url: "https://images.unsplash.com/photo-1588776814546-1ffce47267a5?auto=format&fit=crop&q=80&w=800", category: "Prothèse" },
    { url: "https://images.unsplash.com/photo-1629909608135-ca0929951786?auto=format&fit=crop&q=80&w=800", category: "Couronne" },
    { url: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800", category: "Facette" },
    { url: "https://images.unsplash.com/photo-1445527815219-ecbfec67492e?auto=format&fit=crop&q=80&w=800", category: "Implant" },
    { url: "https://images.unsplash.com/photo-1533228891704-7f7ecf01f0f2?auto=format&fit=crop&q=80&w=800", category: "Facette" },
    { url: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&q=80&w=800", category: "Prothèse" },
    { url: "https://images.unsplash.com/photo-1593115057322-e94b77572f20?auto=format&fit=crop&q=80&w=800", category: "CAD/CAM" },
    { url: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800", category: "CAD/CAM" }
  ];

  const filtered = filter === 'All' ? images : images.filter(img => img.category === filter);

  return (
    <div className="py-32 bg-brand-bg min-h-screen">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-24">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-brand-accent uppercase tracking-[0.4em] text-xs font-bold mb-6 block"
          >
            Réalisations
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl font-serif text-brand-primary mb-8"
          >
            Galerie <span className="italic text-brand-accent">d'Excellence</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-brand-primary/50 text-xl max-w-2xl mx-auto font-light leading-relaxed"
          >
            Un aperçu de notre précision et de notre engagement envers l'esthétique dentaire.
          </motion.p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-8 mb-20">
          {['All', 'Couronne', 'Prothèse', 'Implant', 'Facette', 'CAD/CAM'].map(cat => (
            <button 
              key={cat}
              onClick={() => setFilter(cat)}
              className={`relative py-2 px-4 text-sm font-bold tracking-widest uppercase transition-all duration-500 ${
                filter === cat ? 'text-brand-accent' : 'text-brand-primary/40 hover:text-brand-primary'
              }`}
            >
              {cat === 'All' ? 'Tout' : cat}
              {filter === cat && (
                <motion.div 
                  layoutId="activeFilter"
                  className="absolute -bottom-2 left-0 right-0 h-0.5 bg-brand-accent"
                />
              )}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <AnimatePresence mode='popLayout'>
            {filtered.map((img, i) => (
              <motion.div 
                key={i}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
                className="relative group cursor-pointer overflow-hidden rounded-[40px] aspect-[4/5] shadow-xl hover:shadow-2xl transition-all duration-700"
                onClick={() => setSelectedImg(img.url)}
              >
                <img 
                  src={img.url} 
                  alt={img.category} 
                  className="w-full h-full object-cover transform scale-100 group-hover:scale-110 transition-transform duration-1000 ease-out"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-primary/40 opacity-0 group-hover:opacity-100 transition-all duration-700 flex flex-col items-center justify-center backdrop-blur-sm">
                  <span className="text-white font-serif italic text-3xl mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-700">{img.category}</span>
                  <div className="w-12 h-px bg-white/50 translate-y-4 group-hover:translate-y-0 transition-transform duration-700 delay-100"></div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox */}
      {selectedImg && (
        <div className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4" onClick={() => setSelectedImg(null)}>
          <button className="absolute top-8 right-8 text-white hover:text-[#c9a84c]">
            <X size={40} />
          </button>
          <img 
            src={selectedImg} 
            className="max-w-full max-h-full rounded-lg shadow-2xl" 
            alt="Enlarged"
            referrerPolicy="no-referrer"
          />
        </div>
      )}
    </div>
  );
}
