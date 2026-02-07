import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

dotenv.config();

let genAI = null;

const ANALYSIS_PROMPT = (resumeText, jobRole) => `
You are an expert resume analyzer. Analyze this resume and return ONLY valid JSON (no markdown, no code blocks).

Resume:
${resumeText}

Target Role: ${jobRole}

Return this exact JSON structure:
{
  "atsScore": <0-100>,
  "grammarIssues": [{"issue": "...", "suggestion": "...", "severity": "low|medium|high"}],
  "skillGaps": [{"skill": "...", "importance": "critical|high|medium|low", "reason": "..."}],
  "missingKeywords": [{"keyword": "...", "importance": "...", "suggestion": "..."}],
  "currentSummary": "<existing summary from resume or empty string>",
  "improvedSummary": "<2-3 sentence improved summary>",
  "overallFeedback": "<paragraph of feedback>",
  "roleSuggestions": ["role1", "role2", "role3"],
  "strengths": ["s1", "s2", "s3"],
  "improvements": ["i1", "i2", "i3"]
}

Be thorough and constructive. Return only the JSON object.
`;

export const analyzeWithAI = async (resumeText, jobRole) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error('GEMINI_API_KEY is not set in .env');
    }

    if (!genAI) {
      genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    }

    // Current models (2025+): gemini-pro and gemini-1.5-pro are deprecated
    const models = [
      'gemini-2.5-flash',      // stable, best price-performance
      'gemini-2.5-pro',        // powerful reasoning
      'gemini-3-flash-preview', // newer balanced model
      'gemini-3-pro-preview',   // most intelligent
      'gemini-2.0-flash',       // fallback
      'gemini-2.5-flash-lite',  // fast & cheap
    ];
    const prompt = ANALYSIS_PROMPT(resumeText, jobRole);

    let text = null;
    let lastError = null;

    for (const modelName of models) {
      try {
        const model = genAI.getGenerativeModel({ model: modelName });
        const result = await model.generateContent(prompt);
        const response = await result.response;
        text = response.text();
        console.log(`Using model: ${modelName}`);
        break;
      } catch (e) {
        lastError = e;
        continue;
      }
    }

    if (!text) {
      throw new Error(`AI failed: ${lastError?.message || 'Unknown error'}`);
    }

    let jsonText = text.trim();
    if (jsonText.includes('```json')) {
      const m = jsonText.match(/```json\s*([\s\S]*?)\s*```/);
      if (m) jsonText = m[1].trim();
    } else if (jsonText.includes('```')) {
      const m = jsonText.match(/```\s*([\s\S]*?)\s*```/);
      if (m) jsonText = m[1].trim();
    }
    if (!jsonText.startsWith('{')) {
      const m = jsonText.match(/\{[\s\S]*\}/);
      if (m) jsonText = m[0];
    }

    const analysis = JSON.parse(jsonText);

    return {
      atsScore: analysis.atsScore || 0,
      grammarIssues: analysis.grammarIssues || [],
      skillGaps: analysis.skillGaps || [],
      missingKeywords: analysis.missingKeywords || [],
      improvedSummary: analysis.improvedSummary || '',
      currentSummary: analysis.currentSummary || '',
      overallFeedback: analysis.overallFeedback || '',
      roleSuggestions: analysis.roleSuggestions || [],
      strengths: analysis.strengths || [],
      improvements: analysis.improvements || []
    };
  } catch (error) {
    console.error('AI error:', error);
    throw new Error(`AI analysis failed: ${error.message}`);
  }
};
