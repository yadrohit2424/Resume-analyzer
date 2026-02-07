import { extractTextFromFile } from '../services/fileExtractor.js';
import { analyzeWithAI } from '../services/aiService.js';

export const analyzeResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const { jobRole } = req.body;
    const extractedText = await extractTextFromFile(req.file);

    if (!extractedText || !extractedText.trim()) {
      return res.status(400).json({ error: 'Could not extract text from file' });
    }

    const analysis = await analyzeWithAI(extractedText, jobRole || 'General');

    res.json({ success: true, analysis });
  } catch (error) {
    console.error('Error analyzing resume:', error);
    res.status(500).json({
      error: 'Failed to analyze resume',
      message: error.message
    });
  }
};
