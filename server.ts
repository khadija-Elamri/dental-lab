import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import sequelize from './backend/config/database.js';
import { apiLimiter } from './backend/middleware/securityMiddleware.js';
import bcrypt from 'bcryptjs';

// Routes
import authRoutes from './backend/config/routes/auth.js';
import doctorAuthRoutes from './backend/config/routes/doctor-auth.js';
import orderRoutes from './backend/config/routes/orders.js';
import doctorRoutes from './backend/config/routes/doctors.js';
import invoiceRoutes from './backend/config/routes/invoices.js';
import statsRoutes from './backend/config/routes/statistics.js';

// Models
import { User } from './backend/models/index.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Security Middlewares
  app.use(helmet({
    contentSecurityPolicy: false, // Disable for Vite dev
  }));
  app.use(cors({
    origin: '*', // In production, restrict to CLIENT_URL
    credentials: true
  }));
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Static files for uploads
  app.use('/uploads', express.static(path.join(__dirname, 'server/uploads')));

  // API Routes
  app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
  // app.use('/api/', apiLimiter);
  app.use('/api/auth', authRoutes);
  app.use('/api/doctor-auth', doctorAuthRoutes);
  app.use('/api/orders', orderRoutes);
  app.use('/api/doctors', doctorRoutes);
  app.use('/api/invoices', invoiceRoutes);
  app.use('/api/statistics', statsRoutes);

  // Database Sync
  try {
    await sequelize.sync({ alter: true });
    console.log('[DB] Database connected and synced.');
    
    // Seed Admin if not exists
    const adminExists = await User.findOne({ where: { email: 'admin@samir-farissi.ma' } });
    if (!adminExists) {
      const hashedPassword = await bcrypt.hash('Admin123!', 12);
      await User.create({ email: 'admin@samir-farissi.ma', password: hashedPassword });
      console.log('Default admin created.');
    }

    // Seed Doctors and Orders if empty
    const { Doctor, Order, Invoice } = await import('./backend/models/index.js');
    const doctorsCount = await Doctor.count();
    if (doctorsCount === 0) {
      const doc1 = await Doctor.create({
        name: 'Dr. Ahmed Alami',
        email: 'ahmed.alami@gmail.com',
        phone: '0661234567',
        clinicName: 'Clinique Alami',
        address: 'Guelmim, Centre',
        password: await bcrypt.hash('Doctor123!', 12),
        isApproved: true
      });
      const doc2 = await Doctor.create({
        name: 'Dr. Sarah Mansouri',
        email: 'sarah.mansouri@gmail.com',
        phone: '0667654321',
        clinicName: 'Cabinet Mansouri',
        address: 'Guelmim, Hay Salam',
        password: await bcrypt.hash('Doctor123!', 12),
        isApproved: true
      });

      // Seed Orders
      const order1 = await Order.create({
        patientName: 'Mohammed Benani',
        doctorId: (doc1 as any).id,
        workType: 'Couronne',
        price: 800,
        status: 'Livré',
        deliveryDate: new Date(),
        source: 'lab'
      });
      await Invoice.create({ orderId: (order1 as any).id, doctorId: (doc1 as any).id, amount: 800, paid: true, paymentDate: new Date() });

      const order2 = await Order.create({
        patientName: 'Fatima Zohra',
        doctorId: (doc1 as any).id,
        workType: 'Bridge',
        price: 2400,
        status: 'Prêt',
        deliveryDate: new Date(),
        source: 'lab'
      });
      await Invoice.create({ orderId: (order2 as any).id, doctorId: (doc1 as any).id, amount: 2400, paid: false });

      const order3 = await Order.create({
        patientName: 'Yassine Kabbaj',
        doctorId: (doc2 as any).id,
        workType: 'Facette',
        price: 1500,
        status: 'En cours',
        deliveryDate: new Date(),
        source: 'lab'
      });
      await Invoice.create({ orderId: (order3 as any).id, doctorId: (doc2 as any).id, amount: 1500, paid: false });

      console.log('Seed data created.');
    }
  } catch (error) {
    console.error('Database sync error:', error);
  }

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    console.log('[VITE] Initializing Vite middleware...');
    try {
      const vite = await createViteServer({
        server: { middlewareMode: true },
        appType: 'spa',
      });
      app.use(vite.middlewares);
      console.log('[VITE] Middleware ready.');
    } catch (viteError) {
      console.error('[VITE] Error initializing Vite:', viteError);
    }
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'dist/index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[SERVER] Ready on port ${PORT}`);
    console.log(`[SERVER] Environment: ${process.env.NODE_ENV || 'development'}`);
  });
}

console.log('[SERVER] Starting server initialization...');
startServer().catch(err => {
  console.error('[SERVER] Fatal startup error:', err);
});
