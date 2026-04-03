import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import timingMiddleware from './middleware/timing.js';
import postsRouter from './routes/posts.js';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(timingMiddleware); // Add timing middleware

// Routes
app.use('/api/posts', postsRouter);

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/yourdb', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => {
  console.log('Connected to MongoDB');
}).catch((error) => {
  console.error('MongoDB connection error:', error);
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});