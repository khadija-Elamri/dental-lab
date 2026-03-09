import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import api from '../../utils/api';
import { motion, AnimatePresence } from 'motion/react';
import { User, Phone, Mail, Building, CheckCircle, XCircle, Trash2, Plus, Edit, X, MapPin, History } from 'lucide-react';

export default function Doctors() {
  const { t } = useTranslation();
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [doctorOrders, setDoctorOrders] = useState([]);
  const [editingDoctor, setEditingDoctor] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    clinicName: '',
    address: ''
  });

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const res = await api.get('/doctors');
      setDoctors(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchDoctorOrders = async (id) => {
    try {
      const res = await api.get(`/doctors/${id}/orders`);
      setDoctorOrders(res.data);
      setIsHistoryOpen(true);
    } catch (err) {
      alert('Erreur lors de la récupération de l\'historique');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingDoctor) {
        await api.put(`/doctors/${editingDoctor.id}`, formData);
      } else {
        await api.post('/doctors', formData);
      }
      setIsModalOpen(false);
      setEditingDoctor(null);
      setFormData({ name: '', email: '', phone: '', clinicName: '', address: '' });
      fetchDoctors();
    } catch (err) {
      alert('Erreur lors de l\'enregistrement');
    }
  };

  const handleEdit = (doc) => {
    setEditingDoctor(doc);
    setFormData({
      name: doc.name,
      email: doc.email,
      phone: doc.phone || '',
      clinicName: doc.clinicName || '',
      address: doc.address || ''
    });
    setIsModalOpen(true);
  };

  const handleApprove = async (id) => {
    try {
      await api.put(`/doctors/${id}/approve`);
      fetchDoctors();
    } catch (err) {
      alert('Erreur lors de l\'approbation');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Supprimer ce médecin ?')) return;
    try {
      await api.delete(`/doctors/${id}`);
      fetchDoctors();
    } catch (err) {
      alert('Erreur lors de la suppression');
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-[#1e3a5f]">Gestion des Médecins</h1>
          <p className="text-gray-500">Gérez vos partenaires et approuvez les nouvelles inscriptions</p>
        </div>
        <button 
          onClick={() => {
            setEditingDoctor(null);
            setFormData({ name: '', email: '', phone: '', clinicName: '', address: '' });
            setIsModalOpen(true);
          }}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus size={20} />
          <span>Ajouter un Médecin</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full text-center py-10">Chargement...</div>
        ) : doctors.map((doc) => (
          <motion.div 
            key={doc.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-all"
          >
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-[#1e3a5f]/5 rounded-full flex items-center justify-center text-[#1e3a5f]">
                  <User size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">{doc.name}</h3>
                  <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                    doc.isApproved ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {doc.isApproved ? 'Approuvé' : 'En attente'}
                  </span>
                </div>
              </div>
              <div className="flex space-x-2">
                <button 
                  onClick={() => fetchDoctorOrders(doc.id)}
                  className="text-gray-300 hover:text-brand-accent transition-colors"
                  title="Historique des commandes"
                >
                  <History size={18} />
                </button>
                <button onClick={() => handleEdit(doc)} className="text-gray-300 hover:text-[#1e3a5f] transition-colors">
                  <Edit size={18} />
                </button>
                <button onClick={() => handleDelete(doc.id)} className="text-gray-300 hover:text-red-500 transition-colors">
                  <Trash2 size={18} />
                </button>
              </div>
            </div>

            <div className="space-y-3 text-sm text-gray-600 mb-8">
              <div className="flex items-center space-x-2">
                <Building size={16} className="text-gray-400" />
                <span>{doc.clinicName || 'Non spécifié'}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone size={16} className="text-gray-400" />
                <span>{doc.phone || 'Non spécifié'}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail size={16} className="text-gray-400" />
                <span>{doc.email}</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin size={16} className="text-gray-400" />
                <span>{doc.address || 'Non spécifié'}</span>
              </div>
            </div>

            {!doc.isApproved && (
              <div className="flex gap-3">
                <button 
                  onClick={() => handleApprove(doc.id)}
                  className="flex-1 bg-green-500 text-white py-2 rounded-xl font-bold flex items-center justify-center space-x-2 hover:bg-green-600 transition-all"
                >
                  <CheckCircle size={18} />
                  <span>Approuver</span>
                </button>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Add/Edit Modal */}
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
                  {editingDoctor ? 'Modifier le Médecin' : 'Ajouter un Médecin'}
                </h2>
                <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Nom Complet</label>
                  <input 
                    required
                    type="text" 
                    className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#1e3a5f] outline-none transition-all"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Email</label>
                    <input 
                      required
                      type="email" 
                      className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#1e3a5f] outline-none transition-all"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Téléphone</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#1e3a5f] outline-none transition-all"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Nom de la Clinique</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#1e3a5f] outline-none transition-all"
                    value={formData.clinicName}
                    onChange={(e) => setFormData({...formData, clinicName: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Adresse</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#1e3a5f] outline-none transition-all"
                    value={formData.address}
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                  />
                </div>

                <button type="submit" className="w-full btn-primary !py-4">
                  {editingDoctor ? 'Mettre à jour' : 'Enregistrer le Médecin'}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* History Modal */}
      <AnimatePresence>
        {isHistoryOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-3xl p-8 max-w-4xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
            >
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-[#1e3a5f]">Historique des Commandes</h2>
                <button onClick={() => setIsHistoryOpen(false)} className="text-gray-400 hover:text-gray-600">
                  <X size={24} />
                </button>
              </div>

              <div className="overflow-y-auto flex-1 pr-2">
                {doctorOrders.length === 0 ? (
                  <p className="text-center py-10 text-gray-500">Aucune commande trouvée pour ce médecin.</p>
                ) : (
                  <table className="w-full text-left">
                    <thead className="bg-gray-50 text-gray-500 text-xs uppercase sticky top-0">
                      <tr>
                        <th className="px-4 py-3 font-semibold">Patient</th>
                        <th className="px-4 py-3 font-semibold">Type</th>
                        <th className="px-4 py-3 font-semibold">Date</th>
                        <th className="px-4 py-3 font-semibold">Prix</th>
                        <th className="px-4 py-3 font-semibold">Statut</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {doctorOrders.map((order) => (
                        <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-4 py-3 font-medium text-gray-800">{order.patientName}</td>
                          <td className="px-4 py-3 text-gray-600">{order.workType}</td>
                          <td className="px-4 py-3 text-gray-600">
                            {order.deliveryDate ? new Date(order.deliveryDate).toLocaleDateString() : '-'}
                          </td>
                          <td className="px-4 py-3 font-bold text-[#1e3a5f]">{order.price} DH</td>
                          <td className="px-4 py-3">
                            <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${
                              order.status === 'En cours' ? 'bg-yellow-100 text-yellow-700' :
                              order.status === 'Prêt' ? 'bg-green-100 text-green-700' :
                              'bg-blue-100 text-blue-700'
                            }`}>
                              {order.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
