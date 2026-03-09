import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';

export default function Contact() {
  const { t } = useTranslation();

  return (
    <div className="bg-brand-bg py-32">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-24">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-brand-accent uppercase tracking-[0.4em] text-xs font-bold mb-6 block"
          >
            Contact
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl font-serif text-brand-primary mb-8"
          >
            Parlons de <span className="italic text-brand-accent">votre projet</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-brand-primary/50 text-xl max-w-2xl mx-auto font-light leading-relaxed"
          >
            Notre équipe est à votre disposition pour répondre à toutes vos questions et vous accompagner dans votre pratique quotidienne.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-24">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-12">
            <div className="glass-card p-10">
              <h3 className="text-3xl font-serif mb-10 italic">Coordonnées</h3>
              
              <div className="space-y-10">
                <div className="flex items-start gap-6 group">
                  <div className="w-12 h-12 rounded-2xl bg-brand-primary/5 flex items-center justify-center text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-all duration-500">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-brand-primary/40 mb-2">Téléphone</p>
                    <p className="text-brand-primary font-medium">0528.77.49.77</p>
                    <p className="text-brand-primary font-medium">0671.93.00.79</p>
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="w-12 h-12 rounded-2xl bg-brand-primary/5 flex items-center justify-center text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-all duration-500">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-brand-primary/40 mb-2">Email</p>
                    <p className="text-brand-primary font-medium">contact@samir-farissi.ma</p>
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="w-12 h-12 rounded-2xl bg-brand-primary/5 flex items-center justify-center text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-all duration-500">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-brand-primary/40 mb-2">Adresse</p>
                    <p className="text-brand-primary font-medium">Rue Al Massira Al Khadra N°104, Guelmim, Maroc</p>
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="w-12 h-12 rounded-2xl bg-brand-primary/5 flex items-center justify-center text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-all duration-500">
                    <Clock size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-brand-primary/40 mb-2">Horaires</p>
                    <p className="text-brand-primary font-medium">Lun - Ven: 09:00 - 18:00</p>
                    <p className="text-brand-primary font-medium">Sam: 09:00 - 13:00</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="glass-card p-12">
              <h3 className="text-3xl font-serif mb-10 italic">Envoyez-nous un message</h3>
              <form className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-brand-primary/40 ml-1">Nom complet</label>
                  <input type="text" className="w-full px-6 py-4 rounded-2xl border border-brand-primary/5 bg-white/50 focus:bg-white focus:ring-4 focus:ring-brand-primary/5 focus:border-brand-primary/20 outline-none transition-all" placeholder="Votre nom" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-brand-primary/40 ml-1">Email</label>
                  <input type="email" className="w-full px-6 py-4 rounded-2xl border border-brand-primary/5 bg-white/50 focus:bg-white focus:ring-4 focus:ring-brand-primary/5 focus:border-brand-primary/20 outline-none transition-all" placeholder="votre@email.com" />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-brand-primary/40 ml-1">Sujet</label>
                  <input type="text" className="w-full px-6 py-4 rounded-2xl border border-brand-primary/5 bg-white/50 focus:bg-white focus:ring-4 focus:ring-brand-primary/5 focus:border-brand-primary/20 outline-none transition-all" placeholder="Sujet de votre message" />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-brand-primary/40 ml-1">Message</label>
                  <textarea rows={5} className="w-full px-6 py-4 rounded-2xl border border-brand-primary/5 bg-white/50 focus:bg-white focus:ring-4 focus:ring-brand-primary/5 focus:border-brand-primary/20 outline-none transition-all" placeholder="Comment pouvons-nous vous aider ?"></textarea>
                </div>
                <button type="submit" className="md:col-span-2 btn-primary !py-4 shadow-xl shadow-brand-primary/10 flex items-center justify-center gap-3">
                  <Send size={18} />
                  <span>Envoyer le message</span>
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="mt-16 rounded-3xl overflow-hidden shadow-xl h-[450px] border-8 border-white">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3489.123456789!2d-10.0666!3d28.9833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDU5JzAwLjAiTiAxMMKwMDQnMDAuMCJX!5e0!3m2!1sfr!2sma!4v1620000000000!5m2!1sfr!2sma" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </div>
  );
}
