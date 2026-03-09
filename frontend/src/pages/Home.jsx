import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShieldCheck, Zap, Award, Clock } from 'lucide-react';

export default function Home() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col bg-brand-bg">
      {/* Hero Section - Split Layout */}
      <section className="relative min-h-[90vh] flex flex-col lg:flex-row overflow-hidden">
        <div className="flex-1 flex flex-col justify-center px-8 lg:px-24 py-20 z-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-brand-accent uppercase tracking-[0.4em] text-xs font-bold mb-6 block">
              Excellence & Précision
            </span>
            <h1 className="text-6xl md:text-8xl font-serif text-brand-primary leading-[0.9] mb-8">
              L'Art de la <br />
              <span className="italic text-brand-accent">Prothèse</span>
            </h1>
            <p className="text-lg md:text-xl text-brand-primary/60 max-w-lg mb-12 font-light leading-relaxed">
              Le Laboratoire Samir Farissi redéfinit les standards de la prothèse dentaire à Guelmim, alliant technologies numériques et savoir-faire artisanal.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <Link to="/doctor" className="btn-primary text-center">
                Espace Praticien
              </Link>
              <Link to="/services" className="btn-secondary text-center">
                Découvrir nos services
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="flex-1 relative min-h-[50vh] lg:min-h-full">
          <motion.div 
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0"
          >
            <img 
              src="https://images.unsplash.com/photo-1629909608135-ca0929951786?auto=format&fit=crop&q=80&w=2000" 
              alt="Dental Lab" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-brand-primary/20 mix-blend-multiply"></div>
          </motion.div>
          
          {/* Floating Badge */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="absolute bottom-12 left-12 glass-card p-8 max-w-xs hidden md:block"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-brand-accent/10 flex items-center justify-center text-brand-accent">
                <Award size={24} />
              </div>
              <span className="font-serif italic text-xl">15+ Ans d'Expertise</span>
            </div>
            <p className="text-sm text-brand-primary/60">
              Une équipe dédiée à la perfection esthétique et fonctionnelle pour chaque patient.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features - Minimal Grid */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-24">
            {[
              { 
                icon: <ShieldCheck size={32} />, 
                title: "Matériaux Premium", 
                desc: "Nous utilisons exclusivement des matériaux certifiés CE, garantissant biocompatibilité et durabilité." 
              },
              { 
                icon: <Zap size={32} />, 
                title: "Flux Numérique", 
                desc: "Intégration complète de la CAO/FAO pour une précision micrométrique et des délais réduits." 
              },
              { 
                icon: <Clock size={32} />, 
                title: "Logistique Dédiée", 
                desc: "Un service de ramassage et livraison optimisé pour répondre aux urgences de votre cabinet." 
              }
            ].map((f, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="group"
              >
                <div className="w-16 h-16 rounded-2xl bg-brand-bg flex items-center justify-center text-brand-primary mb-8 group-hover:bg-brand-primary group-hover:text-white transition-all duration-500">
                  {f.icon}
                </div>
                <h3 className="text-2xl font-serif mb-4">{f.title}</h3>
                <p className="text-brand-primary/60 leading-relaxed">
                  {f.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section - Artistic Split */}
      <section className="py-32 bg-brand-bg overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 flex flex-col lg:flex-row items-center gap-24">
          <div className="flex-1 relative">
            <div className="aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1588776814546-1ffce47267a5?auto=format&fit=crop&q=80&w=1000" 
                alt="Lab Work" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-brand-accent rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
          </div>
          
          <div className="flex-1">
            <h2 className="text-5xl font-serif text-brand-primary mb-10 leading-tight">
              L'Excellence au Service <br />
              <span className="italic text-brand-accent">du Sourire</span>
            </h2>
            <div className="space-y-8 text-lg text-brand-primary/70 font-light leading-relaxed">
              <p>
                Situé à Guelmim, notre laboratoire est devenu un partenaire de confiance pour les praticiens exigeants. Nous croyons que chaque prothèse est une œuvre unique qui mérite une attention absolue.
              </p>
              <p>
                En combinant les dernières innovations technologiques avec une sensibilité artistique, nous créons des restaurations qui s'intègrent naturellement, tant sur le plan esthétique que fonctionnel.
              </p>
            </div>
            <div className="mt-12 pt-12 border-t border-brand-primary/10 flex items-center gap-8">
              <div>
                <div className="text-4xl font-serif text-brand-primary">100%</div>
                <div className="text-xs uppercase tracking-widest opacity-50">Numérique</div>
              </div>
              <div className="w-px h-12 bg-brand-primary/10"></div>
              <div>
                <div className="text-4xl font-serif text-brand-primary">24h</div>
                <div className="text-xs uppercase tracking-widest opacity-50">Support</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
