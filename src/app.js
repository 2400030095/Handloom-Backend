import express from 'express';
import cors from 'cors';
import { frontendUrl } from './config/env.js';
import './config/firebaseAdmin.js';
import userRoutes from './routes/userRoutes.js';
import orderRoutes from './routes/orderRoutes.js';

const app = express();

app.use(cors({ origin: frontendUrl }));
app.use(express.json());

app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'handloom-backend' });
});

app.use('/api/users', userRoutes);
app.use('/api/orders', orderRoutes);

app.use((err, _req, res, _next) => {
    console.error(err);
    res.status(500).json({ error: err.message || 'Internal server error' });
});

export default app;
