import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import taskRoutes from './routes/taskRoutes.js';
import kycRoutes from './routes/kycRoutes.js';
import emailRoutes from './routes/emailRoutes.js';
import './services/reminderService.js';
import './services/summaryService.js';
import adminRoutes from './routes/adminRoutes.js';

dotenv.config();
connectDB();

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.send('To-Do List API is running');
});

app.use('/api/auth', authRoutes);     
app.use('/api/tasks', taskRoutes);    
app.use('/api/kyc', kycRoutes);       
app.use('/api/email', emailRoutes);   
app.use('/api/admin', adminRoutes);   

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});
const PORT = process.env.PORT || 5001;
app.listen(PORT, '0.0.0.0', () => { 
  console.log(`Server running on port ${PORT}`);
});