import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import api from '../../utils/api';
import { motion } from 'motion/react';
import { DollarSign, Search, Filter, CheckCircle, XCircle, FileText } from 'lucide-react';

export default function Invoices() {
  const { t } = useTranslation();
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    fetchInvoices();
  }, []);

  const fetchInvoices = async () => {
    try {
      const res = await api.get('/invoices');
      setInvoices(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleTogglePaid = async (id) => {
    try {
      await api.put(`/invoices/${id}`);
      fetchInvoices();
    } catch (err) {
      alert('Erreur lors de la mise à jour');
    }
  };

  const filteredInvoices = invoices.filter(inv => {
    if (filter === 'Paid') return inv.paid;
    if (filter === 'Unpaid') return !inv.paid;
    return true;
  });

  const totalRevenue = invoices.reduce((acc, inv) => acc + parseFloat(inv.amount), 0);
  const totalPaid = invoices.filter(inv => inv.paid).reduce((acc, inv) => acc + parseFloat(inv.amount), 0);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div>
          <h1 className="text-4xl font-serif text-brand-primary mb-2">Facturation</h1>
          <p className="text-brand-primary/50 font-light">Suivi des paiements et revenus du laboratoire</p>
        </div>
        <div className="flex gap-6">
          <div className="glass-card px-8 py-4 border-l-4 border-l-green-500">
            <p className="text-[10px] text-brand-primary/40 font-bold uppercase tracking-widest mb-1">Payé</p>
            <p className="text-2xl font-serif text-green-600">{totalPaid} DH</p>
          </div>
          <div className="glass-card px-8 py-4 border-l-4 border-l-brand-accent">
            <p className="text-[10px] text-brand-primary/40 font-bold uppercase tracking-widest mb-1">Total</p>
            <p className="text-2xl font-serif text-brand-primary">{totalRevenue} DH</p>
          </div>
        </div>
      </div>

      <div className="flex gap-8 mb-12 border-b border-brand-primary/5">
        {['All', 'Paid', 'Unpaid'].map(f => (
          <button 
            key={f}
            onClick={() => setFilter(f)}
            className={`pb-4 px-2 text-sm font-bold tracking-widest uppercase transition-all relative ${
              filter === f ? 'text-brand-accent' : 'text-brand-primary/40 hover:text-brand-primary'
            }`}
          >
            {f === 'All' ? 'Toutes' : f === 'Paid' ? 'Payées' : 'Impayées'}
            {filter === f && (
              <motion.div layoutId="activeInvFilter" className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-accent" />
            )}
          </button>
        ))}
      </div>

      <div className="glass-card overflow-hidden !p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-brand-primary/5 text-brand-primary/40 text-[10px] uppercase tracking-widest">
              <tr>
                <th className="px-8 py-6 font-bold">Référence</th>
                <th className="px-8 py-6 font-bold">Médecin</th>
                <th className="px-8 py-6 font-bold">Patient</th>
                <th className="px-8 py-6 font-bold">Montant</th>
                <th className="px-8 py-6 font-bold">Date de Paiement</th>
                <th className="px-8 py-6 font-bold">Statut</th>
                <th className="px-8 py-6 font-bold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-primary/5">
              {loading ? (
                <tr><td colSpan={7} className="px-8 py-20 text-center font-serif italic text-brand-primary/40">Chargement des factures...</td></tr>
              ) : filteredInvoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-brand-primary/[0.02] transition-colors group">
                  <td className="px-8 py-6 font-mono text-[10px] text-brand-primary/30">#INV-{inv.id}</td>
                  <td className="px-8 py-6">
                    <p className="font-serif text-lg text-brand-primary">{inv.Doctor?.name}</p>
                  </td>
                  <td className="px-8 py-6 text-brand-primary/60 font-light">{inv.Order?.patientName}</td>
                  <td className="px-8 py-6 font-serif text-xl text-brand-primary">{inv.amount} DH</td>
                  <td className="px-8 py-6 text-brand-primary/40 text-xs">
                    {inv.paymentDate ? new Date(inv.paymentDate).toLocaleDateString() : '-'}
                  </td>
                  <td className="px-8 py-6">
                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                      inv.paid ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {inv.paid ? 'Payé' : 'Impayé'}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center space-x-4">
                      <button 
                        onClick={() => handleTogglePaid(inv.id)}
                        className={`p-2 rounded-xl transition-all duration-500 ${
                          inv.paid ? 'text-red-400 hover:bg-red-50' : 'text-green-400 hover:bg-green-50'
                        }`}
                        title={inv.paid ? 'Marquer comme impayé' : 'Marquer comme payé'}
                      >
                        {inv.paid ? <XCircle size={22} /> : <CheckCircle size={22} />}
                      </button>
                      <button className="text-brand-primary/20 hover:text-brand-accent transition-colors">
                        <FileText size={22} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
