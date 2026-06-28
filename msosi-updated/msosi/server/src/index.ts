import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { createServer } from 'http';
import { Server } from 'socket.io';
import dotenv from 'dotenv';

import authRoutes from './routes/auth';
import orderRoutes from './routes/orders';
import restaurantRoutes from './routes/restaurants';
import foodRoutes from './routes/foods';
import adminRoutes from './routes/admin';

dotenv.config();

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    methods: ['GET', 'POST'],
  },
});

// Middleware
app.use(helmet());
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
}));
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/restaurants', restaurantRoutes);
app.use('/api/foods', foodRoutes);
app.use('/api/admin', adminRoutes);

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Socket.io for real-time features
io.on('connection', (socket) => {
  console.log(`User connected: ${socket.id}`);

  // Join user's room for notifications
  socket.on('join', (userId: string) => {
    socket.join(`user:${userId}`);
    console.log(`User ${userId} joined their room`);
  });

  // Join order room for tracking
  socket.on('join-order', (orderId: string) => {
    socket.join(`order:${orderId}`);
  });

  // Chat message
  socket.on('chat-message', (data: { senderId: string; receiverId: string; orderId: string; message: string }) => {
    io.to(`user:${data.receiverId}`).emit('new-message', {
      senderId: data.senderId,
      orderId: data.orderId,
      message: data.message,
      timestamp: new Date().toISOString(),
    });
  });

  // Order status update
  socket.on('order-status-update', (data: { orderId: string; status: string; customerId: string }) => {
    io.to(`order:${data.orderId}`).emit('status-updated', {
      orderId: data.orderId,
      status: data.status,
    });
    io.to(`user:${data.customerId}`).emit('notification', {
      title: 'Order Update',
      message: `Your order status has been updated to: ${data.status}`,
      type: 'order',
    });
  });

  // Rider location update
  socket.on('rider-location', (data: { orderId: string; lat: number; lng: number }) => {
    io.to(`order:${data.orderId}`).emit('rider-location-updated', {
      lat: data.lat,
      lng: data.lng,
    });
  });

  socket.on('disconnect', () => {
    console.log(`User disconnected: ${socket.id}`);
  });
});

// Error handling
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

const PORT = process.env.PORT || 5000;
httpServer.listen(PORT, () => {
  console.log(`Msosi API server running on port ${PORT}`);
  console.log(`Socket.io server running on port ${PORT}`);
});

export { io };
