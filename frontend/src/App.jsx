// import React, { useEffect } from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
// import { useTranslation } from 'react-i18next';
// import { AuthProvider, useAuth } from './context/AuthContext';
// import { DoctorAuthProvider, useDoctorAuth } from './context/DoctorAuthContext';
// import Navbar from './components/Navbar';
// import Home from './pages/Home';
// import Services from './pages/Services';
// import Gallery from './pages/Gallery';
// import Contact from './pages/Contact';
// import Login from './pages/Login';
// import DoctorPortal from './pages/doctor/DoctorPortal';
// import DoctorLogin from './pages/doctor/DoctorLogin';
// import DoctorRegister from './pages/doctor/DoctorRegister';
// import DoctorDashboard from './pages/doctor/DoctorDashboard';
// import DoctorOrders from './pages/doctor/DoctorOrders';
// import CreateOrder from './pages/doctor/CreateOrder';
// import Dashboard from './pages/dashboard/Dashboard';
// import Orders from './pages/dashboard/Orders';
// import Doctors from './pages/dashboard/Doctors';
// import Invoices from './pages/dashboard/Invoices';
// import Statistics from './pages/dashboard/Statistics';
// import './i18n'; // Initialize i18n

// /**
//  * Protected Route Component
//  * Handles authentication and role-based access control
//  */
// const ProtectedRoute = ({ children, role }) => {
//   const { user, loading: adminLoading } = useAuth();
//   const { doctor, loading: doctorLoading } = useDoctorAuth();

//   // Show loading state
//   if (adminLoading || doctorLoading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="text-center">
//           <div className="w-16 h-16 border-4 border-[#c9a84c] border-t-transparent rounded-full animate-spin mx-auto"></div>
//           <p className="mt-4 text-gray-600">Chargement...</p>
//         </div>
//       </div>
//     );
//   }

//   // Check authentication based on role
//   if (role === 'admin' && !user) return <Navigate to="/login" />;
//   if (role === 'doctor' && !doctor) return <Navigate to="/doctor/login" />;

//   return children;
// };

// // Role-specific route components (للاستخدام في التوجيه المبسط)
// export const AdminRoute = ({ children }) => (
//   <ProtectedRoute role="admin">{children}</ProtectedRoute>
// );

// export const DoctorRoute = ({ children }) => (
//   <ProtectedRoute role="doctor">{children}</ProtectedRoute>
// );

// /**
//  * Footer Component
//  * Reusable footer for all pages
//  */
// const Footer = () => {
//   const { t } = useTranslation();
  
//   return (
//     <footer className="bg-[#1e3a5f] text-white py-24 border-t border-white/5">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-16">
//         {/* Brand Section */}
//         <div className="md:col-span-2">
//           <h3 className="text-3xl font-serif text-[#c9a84c] mb-6 italic">
//             Samir Farissi Lab
//           </h3>
//           <p className="text-white/50 text-lg font-light leading-relaxed max-w-md">
//             Laboratoire de prothèse dentaire de référence à Guelmim. 
//             Nous redéfinissons l'excellence par l'innovation numérique 
//             et la passion du détail.
//           </p>
//         </div>

//         {/* Contact Information */}
//         <div>
//           <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-[#c9a84c] mb-8">
//             {t('contact')}
//           </h4>
//           <div className="space-y-4 text-white/60 font-light">
//             <p>Rue Al Massira Al Khadra N°104, Guelmim</p>
//             <p>Tél: 0528.77.49.77</p>
//             <p>GSM: 0671.93.00.79</p>
//           </div>
//         </div>

//         {/* Navigation Links */}
//         <div>
//           <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-[#c9a84c] mb-8">
//             {t('navigation')}
//           </h4>
//           <div className="flex flex-col space-y-4 text-white/60 font-light">
//             <Link to="/services" className="hover:text-[#c9a84c] transition-colors">
//               {t('services')}
//             </Link>
//             <Link to="/gallery" className="hover:text-[#c9a84c] transition-colors">
//               {t('gallery')}
//             </Link>
//             <Link to="/doctor" className="hover:text-[#c9a84c] transition-colors">
//               {t('doctor_portal')}
//             </Link>
//             <Link to="/contact" className="hover:text-[#c9a84c] transition-colors">
//               {t('contact')}
//             </Link>
//           </div>
//         </div>
//       </div>

//       {/* Copyright Section */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
//         <span className="text-white/30 text-[10px] uppercase tracking-widest">
//           © {new Date().getFullYear()} Laboratoire Samir Farissi. Tous droits réservés.
//         </span>
//         <div className="flex gap-8">
//           <a 
//             href="#" 
//             className="text-white/30 hover:text-[#c9a84c] transition-colors text-[10px] uppercase tracking-widest"
//           >
//             Mentions Légales
//           </a>
//           <a 
//             href="#" 
//             className="text-white/30 hover:text-[#c9a84c] transition-colors text-[10px] uppercase tracking-widest"
//           >
//             Confidentialité
//           </a>
//         </div>
//       </div>
//     </footer>
//   );
// };

// /**
//  * Main App Component
//  * Sets up routing, authentication providers, and i18n
//  */
// function App() {
//   const { i18n } = useTranslation();

//   // Update document direction and language for RTL support
//   useEffect(() => {
//     document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
//     document.documentElement.lang = i18n.language;
    
//     // Add RTL-specific class to body for additional styling if needed
//     if (i18n.language === 'ar') {
//       document.body.classList.add('rtl');
//     } else {
//       document.body.classList.remove('rtl');
//     }
//   }, [i18n.language]);

//   return (
//     <AuthProvider>
//       <DoctorAuthProvider>
//         <Router>
//           <div className="min-h-screen bg-[#f8f9fa] flex flex-col">
//             <Navbar />
            
//             {/* Main Content */}
//             <main className="flex-grow">
//               <Routes>
//                 {/* ===== PUBLIC ROUTES ===== */}
//                 <Route path="/" element={<Home />} />
//                 <Route path="/services" element={<Services />} />
//                 <Route path="/gallery" element={<Gallery />} />
//                 <Route path="/contact" element={<Contact />} />
//                 <Route path="/login" element={<Login />} />
                
//                 {/* Doctor Portal Routes (Public) */}
//                 <Route path="/doctor" element={<DoctorPortal />} />
//                 <Route path="/doctor/login" element={<DoctorLogin />} />
//                 <Route path="/doctor/register" element={<DoctorRegister />} />

//                 {/* ===== PROTECTED DOCTOR ROUTES ===== */}
//                 <Route 
//                   path="/doctor/dashboard" 
//                   element={
//                     <ProtectedRoute role="doctor">
//                       <DoctorDashboard />
//                     </ProtectedRoute>
//                   } 
//                 />
//                 <Route 
//                   path="/doctor/orders" 
//                   element={
//                     <ProtectedRoute role="doctor">
//                       <DoctorOrders />
//                     </ProtectedRoute>
//                   } 
//                 />
//                 <Route 
//                   path="/doctor/new-order" 
//                   element={
//                     <ProtectedRoute role="doctor">
//                       <CreateOrder />
//                     </ProtectedRoute>
//                   } 
//                 />

//                 {/* ===== PROTECTED ADMIN/EMPLOYEE ROUTES ===== */}
//                 <Route 
//                   path="/dashboard" 
//                   element={
//                     <ProtectedRoute role="admin">
//                       <Dashboard />
//                     </ProtectedRoute>
//                   } 
//                 />
//                 <Route 
//                   path="/dashboard/orders" 
//                   element={
//                     <ProtectedRoute role="admin">
//                       <Orders />
//                     </ProtectedRoute>
//                   } 
//                 />
//                 <Route 
//                   path="/dashboard/doctors" 
//                   element={
//                     <ProtectedRoute role="admin">
//                       <Doctors />
//                     </ProtectedRoute>
//                   } 
//                 />
//                 <Route 
//                   path="/dashboard/invoices" 
//                   element={
//                     <ProtectedRoute role="admin">
//                       <Invoices />
//                     </ProtectedRoute>
//                   } 
//                 />
//                 <Route 
//                   path="/dashboard/statistics" 
//                   element={
//                     <ProtectedRoute role="admin">
//                       <Statistics />
//                     </ProtectedRoute>
//                   } 
//                 />

//                 {/* ===== CATCH-ALL REDIRECT ===== */}
//                 <Route path="*" element={<Navigate to="/" replace />} />
//               </Routes>
//             </main>

//             {/* Footer */}
//             <Footer />
//           </div>
//         </Router>
//       </DoctorAuthProvider>
//     </AuthProvider>
//   );
// }

// export default App;
import React from 'react'

function App() {
  return (
    <div style={{ 
      backgroundColor: '#1e3a5f', 
      color: 'white',
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      fontSize: '24px'
    }}>
      <div style={{ textAlign: 'center' }}>
        <h1 style={{ color: '#c9a84c' }}>Samir Farissi Dental Lab</h1>
        <p>✅ التطبيق يعمل بشكل صحيح!</p>
      </div>
    </div>
  )
}

export default App