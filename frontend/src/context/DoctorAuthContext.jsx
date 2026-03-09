import React, { createContext, useState, useContext, useEffect } from 'react';
import api from '../utils/api';

const DoctorAuthContext = createContext(null);

export const DoctorAuthProvider = ({ children }) => {
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('doctorToken');
    if (token) {
      fetchMe();
    } else {
      setLoading(false);
    }
  }, []);

  const fetchMe = async () => {
    try {
      const res = await api.get('/doctor-auth/me');
      setDoctor(res.data);
    } catch (err) {
      localStorage.removeItem('doctorToken');
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    const res = await api.post('/doctor-auth/login', { email, password });
    localStorage.setItem('doctorToken', res.data.token);
    setDoctor(res.data.doctor);
    return res.data;
  };

  const register = async (data) => {
    return await api.post('/doctor-auth/register', data);
  };

  const logout = () => {
    localStorage.removeItem('doctorToken');
    setDoctor(null);
  };

  return (
    <DoctorAuthContext.Provider value={{ doctor, login, register, logout, loading }}>
      {children}
    </DoctorAuthContext.Provider>
  );
};

export const useDoctorAuth = () => useContext(DoctorAuthContext);
