import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import api from '../../utils/api';
import { motion } from 'motion/react';
import { User, ClipboardList, Palette, Calendar, FileText, Upload, AlertCircle, CheckCircle } from 'lucide-react';

export default function CreateOrder() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    patientName: '',
    workType: 'Couronne',
    shadeColor: '',
    deliveryDate: '',
    notes: ''
  });
  const [files, setFiles] = useState([]);

  const handleFileChange = (e) => {
    setFiles(Array.from(e.target.files));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    const data = new FormData();
    Object.keys(formData).forEach(key => data.append(key, formData[key]));
    files.forEach(file => data.append('images', file));

    try {
      await api.post('/orders/doctor/new-order', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setSuccess(true);
      setTimeout(() => navigate('/doctor/orders'), 2000);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create order');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} className="text-green-600" />
          </div>
          <h2 className="text-3xl font-bold text-[#1e3a5f] mb-2">Commande Envoyée !</h2>
          <p className="text-gray-500">Redirection vers vos commandes...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#1e3a5f]">{t('doctor.new_order')}</h1>
        <p className="text-gray-500">Remplissez les détails du cas clinique</p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 flex items-center space-x-2">
          <AlertCircle size={20} />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Nom du Patient</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input 
                type="text" required
                value={formData.patientName}
                onChange={(e) => setFormData({...formData, patientName: e.target.value})}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#c9a84c] outline-none"
                placeholder="Ex: Jean Dupont"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Type de Travail</label>
            <div className="relative">
              <ClipboardList className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <select 
                value={formData.workType}
                onChange={(e) => setFormData({...formData, workType: e.target.value})}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#c9a84c] outline-none appearance-none"
              >
                <option value="Couronne">Couronne</option>
                <option value="Prothèse">Prothèse</option>
                <option value="Appareil">Appareil</option>
                <option value="Bridge">Bridge</option>
                <option value="Facette">Facette</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">{t('doctor.shade_color')}</label>
            <div className="relative">
              <Palette className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input 
                type="text"
                value={formData.shadeColor}
                onChange={(e) => setFormData({...formData, shadeColor: e.target.value})}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#c9a84c] outline-none"
                placeholder="Ex: A2, B1..."
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Date de livraison souhaitée</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input 
                type="date" required
                value={formData.deliveryDate}
                onChange={(e) => setFormData({...formData, deliveryDate: e.target.value})}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#c9a84c] outline-none"
              />
            </div>
          </div>
        </div>

        <div className="mb-8">
          <label className="block text-sm font-semibold text-gray-700 mb-2">Notes & Instructions</label>
          <div className="relative">
            <FileText className="absolute left-3 top-3 text-gray-400" size={20} />
            <textarea 
              rows={4}
              value={formData.notes}
              onChange={(e) => setFormData({...formData, notes: e.target.value})}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#c9a84c] outline-none"
              placeholder="Précisions sur le cas..."
            ></textarea>
          </div>
        </div>

        <div className="mb-10">
          <label className="block text-sm font-semibold text-gray-700 mb-4">{t('doctor.upload_images')}</label>
          <div className="border-2 border-dashed border-gray-200 rounded-2xl p-8 text-center hover:border-[#c9a84c] transition-colors group cursor-pointer relative">
            <input 
              type="file" multiple 
              onChange={handleFileChange}
              className="absolute inset-0 opacity-0 cursor-pointer"
            />
            <Upload size={40} className="mx-auto text-gray-300 group-hover:text-[#c9a84c] mb-4 transition-colors" />
            <p className="text-gray-500">Glissez vos fichiers ici ou <span className="text-[#c9a84c] font-bold">parcourez</span></p>
            <p className="text-xs text-gray-400 mt-2">JPG, PNG, PDF, STL (Max 10MB)</p>
            {files.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2 justify-center">
                {files.map((f, i) => (
                  <span key={i} className="bg-gray-100 px-3 py-1 rounded-full text-xs text-gray-600">{f.name}</span>
                ))}
              </div>
            )}
          </div>
        </div>

        <button 
          type="submit" 
          disabled={loading}
          className="w-full bg-[#1e3a5f] text-white py-4 rounded-xl font-bold hover:bg-opacity-90 transition-all shadow-lg disabled:opacity-50"
        >
          {loading ? 'Envoi en cours...' : 'Soumettre la commande'}
        </button>
      </form>
    </div>
  );
}
