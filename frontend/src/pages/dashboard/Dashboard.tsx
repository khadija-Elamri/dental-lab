import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Package, Users, FileText, BarChart3, LogOut } from 'lucide-react';

const Dashboard = () => {
  const { user, logout } = useAuth();

  const menuItems = [
    { path: '/dashboard/orders', icon: Package, label: 'Orders', color: 'bg-blue-500' },
    { path: '/dashboard/doctors', icon: Users, label: 'Doctors', color: 'bg-green-500' },
    { path: '/dashboard/invoices', icon: FileText, label: 'Invoices', color: 'bg-purple-500' },
    { path: '/dashboard/statistics', icon: BarChart3, label: 'Statistics', color: 'bg-orange-500' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-[#1e3a5f] text-white">
        <div className="container mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold">Welcome, {user?.name}!</h1>
              <p className="text-white/70">Role: {user?.role}</p>
            </div>
            <button
              onClick={logout}
              className="flex items-center gap-2 px-4 py-2 bg-red-500 rounded-lg hover:bg-red-600 transition-colors"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6"
              >
                <div className={`${item.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                  <Icon className="text-white" size={24} />
                </div>
                <h3 className="text-lg font-semibold text-gray-800">{item.label}</h3>
                <p className="text-gray-500 text-sm">Manage {item.label.toLowerCase()}</p>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;