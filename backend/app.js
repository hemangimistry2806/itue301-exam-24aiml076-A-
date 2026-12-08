import express from 'express';
import authRoutes from './routes/authRoutes.js';
import hubRoutes from './routes/hubRoutes.js';
import parcelRoutes from './routes/parcelRoutes.js';
import requestLogger from './middleware/requestLogger.js';

const app = express();

app.use(requestLogger);
app.use(express.json());
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/hubs', hubRoutes);
app.use('/api/v1/parcels', parcelRoutes);

app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found.' });
});

app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  if (error?.type === 'entity.parse.failed') {
    return res.status(400).json({ success: false, message: 'Invalid JSON request body.' });
  }
  if (error?.code === 11000) {
    return res.status(409).json({ success: false, message: 'A record with these details already exists.' });
  }
  if (error?.name === 'ValidationError' || error?.name === 'CastError') {
    return res.status(400).json({ success: false, message: 'Invalid request data.' });
  }
  console.error(error?.message || 'Unhandled server error');
  return res.status(500).json({ success: false, message: 'Internal server error.' });
});

export default app;
