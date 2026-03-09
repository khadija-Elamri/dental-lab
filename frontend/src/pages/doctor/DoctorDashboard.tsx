import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDoctorAuth } from '../../context/DoctorAuthContext';
import api from '../../utils/api';
import { motion } from 'motion/react';
import { Package, Clock, CheckCircle, Plus, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function DoctorDashboard() {
  const { t } = useTranslation();
  const { doctor } = useDoctorAuth();
  const [stats, setStats] = useState({ total: 0, pending: 0, ready: 0 });
  const [recentOrders, setRecentOrders] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const res = await api.get('/orders/doctor/my-orders');
      const orders = res.data;
      setRecentOrders(orders.slice(0, 5));
      setStats({
        total: orders.length,
        pending: orders.filter(o => o.status === 'En cours').length,
        ready: orders.filter(o => o.status === 'Prêt').length
      });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#1e3a5f]">Bonjour, Dr. {doctor?.name}</h1>
          <p className="text-gray-500">{doctor?.clinicName}</p>
        </div>
        <Link 
          to="/doctor/new-order" 
          className="bg-[#c9a84c] text-[#1e3a5f] px-6 py-3 rounded-xl font-bold flex items-center justify-center space-x-2 hover:bg-opacity-90 transition-all shadow-lg"
        >
          <Plus size={20} />
          <span>{t('doctor.new_order')}</span>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {[
          { icon: <Package className="text-blue-600" />, label: "Total Commandes", value: stats.total, color: "bg-blue-50" },
          { icon: <Clock className="text-yellow-600" />, label: "En cours", value: stats.pending, color: "bg-yellow-50" },
          { icon: <CheckCircle className="text-green-600" />, label: "Prêt pour livraison", value: stats.ready, color: "bg-green-50" }
        ].map((s, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`${s.color} p-6 rounded-2xl border border-white shadow-sm flex items-center space-x-4`}
          >
            <div className="bg-white p-3 rounded-xl shadow-sm">{s.icon}</div>
            <div>
              <p className="text-sm text-gray-500 font-medium">{s.label}</p>
              <p className="text-2xl font-bold text-gray-800">{s.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex items-center justify-between">
          <h2 className="text-xl font-bold text-[#1e3a5f]">Commandes Récentes</h2>
          <Link to="/doctor/orders" className="text-[#c9a84c] font-bold flex items-center space-x-1 hover:underline">
            <span>Voir tout</span>
            <ArrowRight size={16} />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-sm uppercase">
              <tr>
                <th className="px-6 py-4 font-semibold">Patient</th>
                <th className="px-6 py-4 font-semibold">Type</th>
                <th className="px-6 py-4 font-semibold">Date</th>
                <th className="px-6 py-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {recentOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-800">{order.patientName}</td>
                  <td className="px-6 py-4 text-gray-600">{order.workType}</td>
                  <td className="px-6 py-4 text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      order.status === 'En cours' ? 'bg-yellow-100 text-yellow-700' :
                      order.status === 'Prêt' ? 'bg-green-100 text-green-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
              {recentOrders.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-10 text-center text-gray-400">Aucune commande trouvée</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
