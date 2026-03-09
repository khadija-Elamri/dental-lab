import jwt from 'jsonwebtoken';
import { Doctor } from '../models/index.js';

const doctorAuthMiddleware = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ message: 'No authentication token, access denied' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    if (decoded.role !== 'doctor') {
      return res.status(403).json({ message: 'Access denied, doctor only' });
    }

    const doctor = await Doctor.findByPk(decoded.id);
    if (!doctor) {
      return res.status(401).json({ message: 'Doctor not found' });
    }

    if (!doctor.isApproved) {
      return res.status(403).json({ message: 'Account pending approval by laboratory' });
    }

    req.user = doctor;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};

export default doctorAuthMiddleware;
