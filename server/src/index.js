
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import connectDB from './config/db.js';
import feedbackRoutes from './routes/feedbackRoute.js';
import { errorHandler } from './middleware/errorMiddleware.js';

const app = express();

// Connect DB
connectDB();

// Middlewares
app.use(cors()); // allow all origins in dev; adjust for production
app.use(express.json());
app.use(morgan('dev'));

// Routes
app.get('/', (req, res) => res.send('Student Feedback API running'));
app.use('/api/feedbacks', feedbackRoutes);

// Error handler (must be after routes)
app.use(errorHandler);

// Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
