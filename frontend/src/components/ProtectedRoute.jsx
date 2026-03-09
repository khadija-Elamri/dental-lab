import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * Protected Route Component
 * Protects routes based on authentication and roles
 * 
 * @param {Object} props - Component props
 * @param {string|string[]} props.allowedRoles - Roles allowed to access the route
 * @param {React.ReactNode} props.children - Optional children to render instead of Outlet
 */
const ProtectedRoute = ({ allowedRoles, children }) => {
  const { user, loading, isAuthenticated, hasRole } = useAuth();

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#c9a84c] border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Check if user is authenticated
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Check role-based access if allowedRoles is provided
  if (allowedRoles && !hasRole(allowedRoles)) {
    // Redirect to appropriate dashboard based on role
    if (user?.role === 'admin' || user?.role === 'employee') {
      return <Navigate to="/dashboard" replace />;
    } else if (user?.role === 'doctor') {
      return <Navigate to="/doctor/dashboard" replace />;
    }
    return <Navigate to="/unauthorized" replace />;
  }

  // Render children or outlet
  return children ? children : <Outlet />;
};

// Role-specific route components
export const AdminRoute = ({ children }) => (
  <ProtectedRoute allowedRoles={['admin', 'employee']}>
    {children}
  </ProtectedRoute>
);

export const DoctorRoute = ({ children }) => (
  <ProtectedRoute allowedRoles={['doctor']}>
    {children}
  </ProtectedRoute>
);

export default ProtectedRoute;