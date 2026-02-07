import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import resumeRoutes from './routes/resume.js';

dotenv.config();

if (!process.env.GEMINI_API_KEY) {
  console.error('⚠️  WARNING: GEMINI_API_KEY is not set!');
  console.error('Create backend/.env with: GEMINI_API_KEY=your_api_key');
}

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/resume', resumeRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Resume Analyzer API is running' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
