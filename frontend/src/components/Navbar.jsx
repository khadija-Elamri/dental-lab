import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Menu, X, Globe, LogIn, User, ChevronDown } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useDoctorAuth } from '../context/DoctorAuthContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { doctor } = useDoctorAuth();

  // Current language
  const currentLang = i18n.language;

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
    setIsUserMenuOpen(false);
  }, [location]);

  // Toggle language between AR and FR
  const toggleLanguage = () => {
    const newLang = currentLang === 'fr' ? 'ar' : 'fr';
    i18n.changeLanguage(newLang);
    localStorage.setItem('language', newLang);
    document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
  };

  // Check if link is active
  const isActive = (path) => {
    return location.pathname === path;
  };

  // Handle logout
  const handleLogout = () => {
    if (user) {
      // Logout admin/employee
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    } else if (doctor) {
      // Logout doctor
      localStorage.removeItem('doctorToken');
      localStorage.removeItem('doctor');
    }
    setIsUserMenuOpen(false);
    navigate('/');
    window.location.reload(); // Force reload to clear all states
  };

  // Navigation links configuration
  const navLinks = [
    { path: '/', key: 'home' },
    { path: '/services', key: 'services' },
    { path: '/gallery', key: 'gallery' },
    { path: '/contact', key: 'contact' },
  ];

  // Get user name for display
  const getUserName = () => {
    if (user) return user.name || 'Admin';
    if (doctor) return doctor.name || 'Dr.';
    return '';
  };

  // Get user initials for avatar
  const getUserInitials = () => {
    const name = getUserName();
    return name.charAt(0).toUpperCase();
  };

  return (
    <>
      {/* Navbar - Solid Blue (#1e3a5f) */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 bg-[#1e3a5f] text-white ${
          scrolled ? 'shadow-xl' : 'shadow-md'
        }`}
        dir={currentLang === 'ar' ? 'rtl' : 'ltr'}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo / Brand */}
            <Link
              to="/"
              className="flex items-center space-x-2 rtl:space-x-reverse group"
              onClick={() => setIsOpen(false)}
            >
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-bold tracking-tight">
                  <span className="text-white">Samir Farissi</span>
                  <span className="text-[#c9a84c]"> Dental Lab</span>
                </span>
                {/* Arabic logo for RTL */}
                {currentLang === 'ar' && (
                  <span className="text-xs text-white/60 -mt-1 font-arabic">
                    مختبر سمير فريسي لطب الأسنان
                  </span>
                )}
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8 rtl:space-x-reverse">
              {/* Navigation Links */}
              <div className="flex items-center space-x-6 rtl:space-x-reverse">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`relative text-sm font-medium transition-colors duration-200 group ${
                      isActive(link.path)
                        ? 'text-[#c9a84c]'
                        : 'text-white/90 hover:text-[#c9a84c]'
                    }`}
                  >
                    {t(link.key)}
                    {/* Active indicator */}
                    <span
                      className={`absolute -bottom-1 left-0 w-full h-0.5 bg-[#c9a84c] transform scale-x-0 transition-transform duration-200 group-hover:scale-x-100 ${
                        isActive(link.path) ? 'scale-x-100' : ''
                      }`}
                    />
                  </Link>
                ))}
              </div>

              {/* Language Switcher */}
              <button
                onClick={toggleLanguage}
                className="flex items-center space-x-2 rtl:space-x-reverse px-4 py-2 rounded-lg border-2 border-white/30 hover:border-[#c9a84c] transition-all duration-200 group"
                aria-label="Toggle language"
              >
                <Globe
                  size={18}
                  className="text-white/80 group-hover:text-[#c9a84c] transition-colors"
                />
                <span className="text-sm font-semibold text-white group-hover:text-[#c9a84c] transition-colors">
                  {currentLang === 'fr' ? 'AR' : 'FR'}
                </span>
              </button>

              {/* Authentication Section - تعديل هنا ليظهر "Connexion" دائمًا */}
              <Link
                to="/login"
                className="flex items-center space-x-2 rtl:space-x-reverse px-6 py-2.5 bg-[#c9a84c] text-[#1e3a5f] rounded-lg hover:bg-opacity-90 transition-all duration-200 transform hover:scale-105 shadow-md hover:shadow-lg font-semibold"
              >
                <LogIn size={18} />
                <span>{t('login')}</span>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-white/10 transition-colors duration-200"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <X size={24} className="text-white" />
              ) : (
                <Menu size={24} className="text-white" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu - Full Width Dropdown */}
        <div
          className={`md:hidden absolute top-full left-0 w-full bg-[#1e3a5f] shadow-xl transition-all duration-300 overflow-hidden ${
            isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="container mx-auto px-4 py-6 space-y-4">
            {/* Mobile Navigation Links */}
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-3 rounded-lg text-base font-medium transition-colors duration-200 ${
                    isActive(link.path)
                      ? 'bg-[#c9a84c] text-[#1e3a5f]'
                      : 'text-white/90 hover:bg-white/10'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {t(link.key)}
                </Link>
              ))}
            </div>

            {/* Divider */}
            <div className="border-t border-white/10 my-4"></div>

            {/* Mobile Language Switcher */}
            <div className="px-4 py-2">
              <p className="text-white/50 text-xs uppercase tracking-wider mb-3">
                {currentLang === 'fr' ? 'Langue' : 'اللغة'}
              </p>
              <div className="flex space-x-3 rtl:space-x-reverse">
                <button
                  onClick={() => {
                    i18n.changeLanguage('fr');
                    localStorage.setItem('language', 'fr');
                    document.documentElement.dir = 'ltr';
                    setIsOpen(false);
                  }}
                  className={`flex-1 px-4 py-3 rounded-lg text-center transition-colors ${
                    currentLang === 'fr'
                      ? 'bg-[#c9a84c] text-[#1e3a5f] font-bold'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  Français
                </button>
                <button
                  onClick={() => {
                    i18n.changeLanguage('ar');
                    localStorage.setItem('language', 'ar');
                    document.documentElement.dir = 'rtl';
                    setIsOpen(false);
                  }}
                  className={`flex-1 px-4 py-3 rounded-lg text-center transition-colors ${
                    currentLang === 'ar'
                      ? 'bg-[#c9a84c] text-[#1e3a5f] font-bold'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  العربية
                </button>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-white/10 my-4"></div>

            {/* Mobile Authentication - تعديل هنا ليظهر "Connexion" دائمًا */}
            <Link
              to="/login"
              className="block w-full px-4 py-3 bg-[#c9a84c] text-[#1e3a5f] font-semibold rounded-lg text-center hover:bg-opacity-90 transition-all duration-200"
              onClick={() => setIsOpen(false)}
            >
              {t('login')}
            </Link>
            
            <Link
              to="/doctor/register"
              className="block w-full px-4 py-3 border border-white/30 text-white font-semibold rounded-lg text-center hover:bg-white/10 transition-all duration-200"
              onClick={() => setIsOpen(false)}
            >
              {t('doctor_register')}
            </Link>
          </div>
        </div>
      </nav>

      {/* Spacer to prevent content from hiding under fixed navbar */}
      <div className="h-20"></div>
    </>
  );
};

export default Navbar;