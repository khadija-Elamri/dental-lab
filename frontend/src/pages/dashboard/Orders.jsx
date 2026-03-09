import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import api from '../../utils/api';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, Eye, Bell, Trash2, Edit, Plus, X } from 'lucide-react';

export default function Orders() {
  const { t } = useTranslation();
  const [orders, setOrders] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingOrder, setEditingOrder] = useState(null);
  const [formData, setFormData] = useState({
    patientName: '',
    doctorId: '',
    workType: 'Couronne',
    deliveryDate: '',
    price: '',
    notes: ''
  });

  useEffect(() => {
    fetchOrders();
    fetchDoctors();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await api.get('/orders');
      setOrders(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchDoctors = async () => {
    try {
      const res = await api.get('/doctors');
      setDoctors(res.data.filter(d => d.isApproved));
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingOrder) {
        await api.put(`/orders/${editingOrder.id}`, formData);
      } else {
        await api.post('/orders', formData);
      }
      setIsModalOpen(false);
      setEditingOrder(null);
      setFormData({
        patientName: '',
        doctorId: '',
        workType: 'Couronne',
        deliveryDate: '',
        price: '',
        notes: ''
      });
      fetchOrders();
    } catch (err) {
      alert('Erreur lors de l\'enregistrement');
    }
  };

  const handleEdit = (order) => {
    setEditingOrder(order);
    setFormData({
      patientName: order.patientName,
      doctorId: order.doctorId,
      workType: order.workType,
      deliveryDate: order.deliveryDate ? order.deliveryDate.split('T')[0] : '',
      price: order.price,
      notes: order.notes || ''
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Supprimer cette commande ?')) return;
    try {
      await api.delete(`/orders/${id}`);
      fetchOrders();
    } catch (err) {
      alert('Erreur lors de la suppression');
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await api.put(`/orders/${id}`, { status });
      if (status === 'Prêt') {
        handleNotify(id, true);
      }
      fetchOrders();
    } catch (err) {
      alert('Erreur lors de la mise à jour');
    }
  };

  const handleNotify = async (id, silent = false) => {
    try {
      await api.post(`/orders/${id}/notify`);
      if (!silent) alert('Notification envoyée au médecin');
    } catch (err) {
      if (!silent) alert('Erreur lors de l\'envoi de la notification');
    }
  };

  const filteredOrders = orders.filter(o => 
    o.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    o.Doctor?.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-[#1e3a5f]">Gestion des Commandes</h1>
          <p className="text-gray-500">Toutes les commandes du laboratoire</p>
        </div>
        <button 
          onClick={() => {
            setEditingOrder(null);
            setFormData({
              patientName: '',
              doctorId: '',
              workType: 'Couronne',
              deliveryDate: '',
              price: '',
              notes: ''
            });
            setIsModalOpen(true);
          }}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus size={20} />
          <span>Nouveau الطلب</span>
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input 
            type="text"
            placeholder="Rechercher patient ou médecin..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#1e3a5f] outline-none"
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-sm uppercase">
              <tr>
                <th className="px-6 py-4 font-semibold">Patient</th>
                <th className="px-6 py-4 font-semibold">Médecin</th>
                <th className="px-6 py-4 font-semibold">Type</th>
                <th className="px-6 py-4 font-semibold">Prix</th>
                <th className="px-6 py-4 font-semibold">Statut</th>
                <th className="px-6 py-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                <tr><td colSpan={6} className="px-6 py-10 text-center">Chargement...</td></tr>
              ) : filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-800">{order.patientName}</td>
                  <td className="px-6 py-4 text-gray-600">{order.Doctor?.name || 'Inconnu'}</td>
                  <td className="px-6 py-4 text-gray-600">{order.workType}</td>
                  <td className="px-6 py-4 font-bold text-[#1e3a5f]">{order.price} DH</td>
                  <td className="px-6 py-4">
                    <select 
                      value={order.status}
                      onChange={(e) => handleStatusUpdate(order.id, e.target.value)}
                      className={`px-3 py-1 rounded-full text-xs font-bold outline-none border-none cursor-pointer ${
                        order.status === 'En cours' ? 'bg-yellow-100 text-yellow-700' :
                        order.status === 'Prêt' ? 'bg-green-100 text-green-700' :
                        'bg-blue-100 text-blue-700'
                      }`}
                    >
                      <option value="En cours">En cours</option>
                      <option value="Prêt">Prêt</option>
                      <option value="Livré">Livré</option>
                    </select>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <button 
                        onClick={() => handleNotify(order.id)}
                        className="text-gray-400 hover:text-green-600 transition-colors" 
                        title="Notifier le médecin"
                      >
                        <Bell size={18} />
                      </button>
                      <button 
                        onClick={() => handleEdit(order)}
                        className="text-gray-400 hover:text-[#1e3a5f] transition-colors"
                      >
                        <Edit size={18} />
                      </button>
                      <button 
                        onClick={() => handleDelete(order.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Order Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-3xl p-8 max-w-lg w-full shadow-2xl"
            >
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-[#1e3a5f]">
                  {editingOrder ? 'Modifier le الطلب' : 'Ajouter un nouveau الطلب'}
                </h2>
                <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Patient Name</label>
                    <input 
                      required
                      type="text" 
                      className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#1e3a5f] outline-none transition-all"
                      value={formData.patientName}
                      onChange={(e) => setFormData({...formData, patientName: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Doctor</label>
                    <select 
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#1e3a5f] outline-none transition-all"
                      value={formData.doctorId}
                      onChange={(e) => setFormData({...formData, doctorId: e.target.value})}
                    >
                      <option value="">Choisir un médecin</option>
                      {doctors.map(doc => (
                        <option key={doc.id} value={doc.id}>{doc.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Work Type</label>
                    <select 
                      className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#1e3a5f] outline-none transition-all"
                      value={formData.workType}
                      onChange={(e) => setFormData({...formData, workType: e.target.value})}
                    >
                      <option value="Couronne">Couronne</option>
                      <option value="Prothèse">Prothèse</option>
                      <option value="Appareil">Appareil</option>
                      <option value="Bridge">Bridge</option>
                      <option value="Facette">Facette</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Price (DH)</label>
                    <input 
                      required
                      type="number" 
                      className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#1e3a5f] outline-none transition-all"
                      value={formData.price}
                      onChange={(e) => setFormData({...formData, price: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Delivery Date</label>
                  <input 
                    required
                    type="date" 
                    className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#1e3a5f] outline-none transition-all"
                    value={formData.deliveryDate}
                    onChange={(e) => setFormData({...formData, deliveryDate: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Notes</label>
                  <textarea 
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#1e3a5f] outline-none transition-all"
                    value={formData.notes}
                    onChange={(e) => setFormData({...formData, notes: e.target.value})}
                  />
                </div>

                <button type="submit" className="w-full btn-primary !py-4">
                  {editingOrder ? 'Mettre à jour' : 'Enregistrer الطلب'}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
