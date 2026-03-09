import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useDoctorAuth } from '../../context/DoctorAuthContext';
import { motion } from 'motion/react';
import { User, Mail, Lock, Phone, Home, MapPin, AlertCircle } from 'lucide-react';

export default function DoctorRegister() {
  const { t } = useTranslation();
  const { register } = useDoctorAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    clinicName: '',
    address: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(formData);
      alert('Inscription réussie ! Votre compte est en attente d\'approbation.');
      navigate('/doctor/login');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg py-20 px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-3xl mx-auto glass-card p-12"
      >
        <div className="text-center mb-12">
          <h1 className="text-4xl font-serif text-brand-primary mb-3 italic">Devenir Partenaire</h1>
          <p className="text-brand-primary/50 text-sm tracking-widest uppercase">Rejoignez l'excellence dentaire</p>
        </div>

        {error && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-10 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl flex items-center gap-3 text-sm"
          >
            <AlertCircle size={18} />
            <span>{error}</span>
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="md:col-span-2 space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-brand-primary/40 ml-1">Nom complet du Praticien</label>
            <div className="relative group">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-primary/20 group-focus-within:text-brand-accent transition-colors" size={18} />
              <input 
                type="text" required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full pl-12 pr-4 py-4 rounded-2xl border border-brand-primary/5 bg-white/50 focus:bg-white focus:ring-4 focus:ring-brand-primary/5 focus:border-brand-primary/20 outline-none transition-all"
                placeholder="Dr. Ahmed El Mansouri"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-brand-primary/40 ml-1">Email Professionnel</label>
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-primary/20 group-focus-within:text-brand-accent transition-colors" size={18} />
              <input 
                type="email" required
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full pl-12 pr-4 py-4 rounded-2xl border border-brand-primary/5 bg-white/50 focus:bg-white focus:ring-4 focus:ring-brand-primary/5 focus:border-brand-primary/20 outline-none transition-all"
                placeholder="dr.ahmed@clinic.ma"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-brand-primary/40 ml-1">Mot de passe</label>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-primary/20 group-focus-within:text-brand-accent transition-colors" size={18} />
              <input 
                type="password" required
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                className="w-full pl-12 pr-4 py-4 rounded-2xl border border-brand-primary/5 bg-white/50 focus:bg-white focus:ring-4 focus:ring-brand-primary/5 focus:border-brand-primary/20 outline-none transition-all"
                placeholder="••••••••"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-brand-primary/40 ml-1">Téléphone</label>
            <div className="relative group">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-primary/20 group-focus-within:text-brand-accent transition-colors" size={18} />
              <input 
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="w-full pl-12 pr-4 py-4 rounded-2xl border border-brand-primary/5 bg-white/50 focus:bg-white focus:ring-4 focus:ring-brand-primary/5 focus:border-brand-primary/20 outline-none transition-all"
                placeholder="06 00 00 00 00"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-brand-primary/40 ml-1">Nom du Cabinet</label>
            <div className="relative group">
              <Home className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-primary/20 group-focus-within:text-brand-accent transition-colors" size={18} />
              <input 
                type="text"
                value={formData.clinicName}
                onChange={(e) => setFormData({...formData, clinicName: e.target.value})}
                className="w-full pl-12 pr-4 py-4 rounded-2xl border border-brand-primary/5 bg-white/50 focus:bg-white focus:ring-4 focus:ring-brand-primary/5 focus:border-brand-primary/20 outline-none transition-all"
                placeholder="Cabinet El Mansouri"
              />
            </div>
          </div>

          <div className="md:col-span-2 space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-brand-primary/40 ml-1">Adresse du Cabinet</label>
            <div className="relative group">
              <MapPin className="absolute left-4 top-4 text-brand-primary/20 group-focus-within:text-brand-accent transition-colors" size={18} />
              <textarea 
                rows={3}
                value={formData.address}
                onChange={(e) => setFormData({...formData, address: e.target.value})}
                className="w-full pl-12 pr-4 py-4 rounded-2xl border border-brand-primary/5 bg-white/50 focus:bg-white focus:ring-4 focus:ring-brand-primary/5 focus:border-brand-primary/20 outline-none transition-all"
                placeholder="Adresse complète..."
              ></textarea>
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="md:col-span-2 btn-primary !py-4 shadow-xl shadow-brand-primary/10 disabled:opacity-50"
          >
            {loading ? 'Création du compte...' : 'Finaliser l\'inscription'}
          </button>
        </form>

        <div className="mt-12 text-center text-sm text-brand-primary/40">
          Déjà partenaire ?{' '}
          <Link to="/doctor/login" className="text-brand-accent font-bold hover:underline">
            Se connecter
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
