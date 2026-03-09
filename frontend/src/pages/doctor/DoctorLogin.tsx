import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useDoctorAuth } from '../../context/DoctorAuthContext';
import { motion } from 'motion/react';
import { Lock, Mail, AlertCircle, UserCircle } from 'lucide-react';

export default function DoctorLogin() {
  const { t } = useTranslation();
  const { login } = useDoctorAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/doctor/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-brand-bg px-4 py-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full glass-card p-10"
      >
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-brand-accent/10 rounded-full mb-6">
            <UserCircle size={40} className="text-brand-accent" />
          </div>
          <h1 className="text-4xl font-serif text-brand-primary mb-2 italic">Espace Praticien</h1>
          <p className="text-brand-primary/50 text-sm tracking-widest uppercase">Chirurgiens-Dentistes</p>
        </div>

        {error && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-8 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl flex items-center gap-3 text-sm"
          >
            <AlertCircle size={18} />
            <span>{error}</span>
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-brand-primary/40 ml-1">Email Professionnel</label>
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-primary/20 group-focus-within:text-brand-accent transition-colors" size={18} />
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-2xl border border-brand-primary/5 bg-white/50 focus:bg-white focus:ring-4 focus:ring-brand-primary/5 focus:border-brand-primary/20 outline-none transition-all"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full btn-primary !py-4 shadow-xl shadow-brand-primary/10 disabled:opacity-50"
          >
            {loading ? 'Connexion...' : 'Accéder au Portail'}
          </button>
        </form>

        <div className="mt-10 text-center text-sm text-brand-primary/40">
          Nouveau partenaire ?{' '}
          <Link to="/doctor/register" className="text-brand-accent font-bold hover:underline">
            Créer un compte
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
