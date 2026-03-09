import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import api from '../../utils/api';
import { motion } from 'motion/react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend 
} from 'recharts';
import { ShoppingBag, Users, Clock, DollarSign, TrendingUp } from 'lucide-react';

export default function Statistics() {
  const { t } = useTranslation();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await api.get('/statistics');
      setData(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="p-10 text-center">Chargement des statistiques...</div>;

  const COLORS = ['#1e3a5f', '#c9a84c', '#22c55e', '#f59e0b', '#ef4444'];

  return (
    <div className="p-10 max-w-7xl mx-auto">
      <div className="mb-16">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-brand-accent uppercase tracking-[0.4em] text-[10px] font-bold mb-4 block"
        >
          Analyses
        </motion.span>
        <h1 className="text-5xl font-serif text-brand-primary mb-2">Statistiques</h1>
        <p className="text-brand-primary/50 font-light">Performance et croissance du laboratoire</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
        {[
          { icon: <ShoppingBag size={20} />, label: "Total Commandes", value: data.summary.totalOrders, color: "border-l-blue-500" },
          { icon: <DollarSign size={20} />, label: "Chiffre d'Affaires", value: `${data.summary.totalRevenue} DH`, color: "border-l-brand-accent" },
          { icon: <Clock size={20} />, label: "En cours", value: data.summary.pendingOrders, color: "border-l-yellow-500" },
          { icon: <Users size={20} />, label: "Total Médecins", value: data.summary.totalDoctors, color: "border-l-purple-500" }
        ].map((s, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className={`glass-card p-8 border-l-4 ${s.color} flex flex-col justify-between h-32`}
          >
            <div className="flex justify-between items-start">
              <span className="text-brand-primary/30">{s.icon}</span>
            </div>
            <div>
              <p className="text-[10px] text-brand-primary/40 font-bold uppercase tracking-widest mb-1">{s.label}</p>
              <p className="text-2xl font-serif text-brand-primary">{s.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Monthly Orders Chart */}
        <div className="glass-card p-10">
          <h2 className="text-2xl font-serif mb-10 italic flex items-center gap-3">
            <TrendingUp size={24} className="text-brand-accent" />
            <span>Commandes par Mois</span>
          </h2>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.ordersPerMonth}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#1e3a5f', fontSize: 10, fontWeight: 500}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#1e3a5f', fontSize: 10, fontWeight: 500}} />
                <Tooltip 
                  cursor={{fill: 'rgba(30, 58, 95, 0.02)'}}
                  contentStyle={{borderRadius: '24px', border: 'none', boxShadow: '0 20px 40px rgba(0,0,0,0.05)', padding: '16px'}}
                />
                <Bar dataKey="total" fill="#1e3a5f" radius={[8, 8, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Work Type Distribution */}
        <div className="glass-card p-10">
          <h2 className="text-2xl font-serif mb-10 italic">Répartition par Type</h2>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data.byWorkType}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={110}
                  paddingAngle={8}
                  dataKey="count"
                  nameKey="workType"
                >
                  {data.byWorkType.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{borderRadius: '24px', border: 'none', boxShadow: '0 20px 40px rgba(0,0,0,0.05)', padding: '16px'}}
                />
                <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{paddingTop: '20px', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.1em'}} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
