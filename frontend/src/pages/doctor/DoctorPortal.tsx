import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShieldCheck, Zap, Clock, Award, ArrowRight, UserPlus, LogIn } from 'lucide-react';

export default function DoctorPortal() {
  const { t } = useTranslation();

  return (
    <div className="bg-brand-bg min-h-screen">
      {/* Hero */}
      <section className="relative py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-brand-accent uppercase tracking-[0.4em] text-xs font-bold mb-6 block">
                Portail Praticien
              </span>
              <h1 className="text-6xl font-serif text-brand-primary leading-tight mb-8">
                Votre Partenaire de <br />
                <span className="italic text-brand-accent">Confiance</span>
              </h1>
              <p className="text-xl text-brand-primary/60 mb-12 font-light leading-relaxed">
                Rejoignez notre réseau de praticiens et bénéficiez d'un flux de travail numérique optimisé, d'une précision inégalée et d'un support dédié.
              </p>
              <div className="flex flex-col sm:flex-row gap-6">
                <Link to="/doctor/login" className="btn-primary flex items-center justify-center gap-3">
                  <LogIn size={20} />
                  Se connecter
                </Link>
                <Link to="/doctor/register" className="btn-secondary flex items-center justify-center gap-3">
                  <UserPlus size={20} />
                  Devenir partenaire
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative"
            >
              <div className="aspect-square rounded-[60px] overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1000" 
                  alt="Doctor Portal" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 glass-card p-8 max-w-xs">
                <p className="text-brand-primary font-serif italic text-lg mb-2">"Une précision qui change la vie de nos patients."</p>
                <p className="text-xs text-brand-primary/40 uppercase tracking-widest">- Dr. Ahmed, Guelmim</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-24">
            <h2 className="text-4xl font-serif text-brand-primary mb-6">Pourquoi nous choisir ?</h2>
            <div className="w-24 h-px bg-brand-accent mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {[
              {
                icon: <Zap size={32} />,
                title: "Flux Numérique",
                desc: "Envoyez vos empreintes numériques directement via notre portail pour un traitement immédiat."
              },
              {
                icon: <ShieldCheck size={32} />,
                title: "Qualité Certifiée",
                desc: "Traçabilité complète et matériaux de première qualité pour chaque restauration."
              },
              {
                icon: <Clock size={32} />,
                title: "Délais Respectés",
                desc: "Un système de suivi en temps réel pour une organisation parfaite de vos rendez-vous."
              }
            ].map((benefit, i) => (
              <div key={i} className="text-center group">
                <div className="w-20 h-20 rounded-3xl bg-brand-bg flex items-center justify-center text-brand-primary mx-auto mb-8 group-hover:bg-brand-primary group-hover:text-white transition-all duration-500">
                  {benefit.icon}
                </div>
                <h3 className="text-2xl font-serif mb-4">{benefit.title}</h3>
                <p className="text-brand-primary/60 font-light leading-relaxed">
                  {benefit.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-brand-primary text-white">
        <div className="max-w-7xl mx-auto px-8 text-center">
          <h2 className="text-5xl font-serif mb-10 italic">Prêt à collaborer ?</h2>
          <p className="text-white/60 text-xl max-w-2xl mx-auto mb-16 font-light">
            Inscrivez-vous dès aujourd'hui et découvrez comment nous pouvons élever ensemble le standard de vos soins dentaires.
          </p>
          <Link to="/doctor/register" className="btn-primary !bg-brand-accent !text-brand-primary !px-12 !py-5 text-lg inline-flex items-center gap-4">
            Créer mon compte praticien
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}
