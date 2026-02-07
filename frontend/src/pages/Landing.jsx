import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FileUpload from '../components/FileUpload';
import axios from 'axios';

export default function Landing() {
  const [file, setFile] = useState(null);
  const [jobRole, setJobRole] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleAnalyze = async () => {
    if (!file) {
      setError('Please upload a resume');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('resume', file);
      formData.append('jobRole', jobRole);

      const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';
      const { data } = await axios.post(`${baseUrl}/api/resume/analyze`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      sessionStorage.setItem('analysisResults', JSON.stringify(data.analysis));
      navigate('/results');
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data?.error || err.message || 'Analysis failed';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-gray-900 mb-6 tracking-tight">
            Analyze Your Resume
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-2xl mx-auto">
            Get AI-powered feedback on your resume. Improve ATS score, fix grammar, and find missing keywords.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border border-gray-100">
            <div className="mb-8">
              <label className="block text-sm font-semibold text-gray-700 mb-3">Target Job Role (Optional)</label>
              <input
                type="text"
                value={jobRole}
                onChange={(e) => setJobRole(e.target.value)}
                placeholder="e.g., Frontend Developer, Data Scientist"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
              />
            </div>

            <FileUpload file={file} setFile={setFile} />

            {error && (
              <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                {error}
              </div>
            )}

            <button
              onClick={handleAnalyze}
              disabled={!file || loading}
              className="w-full mt-8 px-8 py-4 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 disabled:bg-gray-400 disabled:cursor-not-allowed text-lg transition-all"
            >
              {loading ? 'Analyzing...' : 'Analyze My Resume'}
            </button>
          </div>
        </div>

        <div className="max-w-5xl mx-auto mt-24 grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-semibold mb-2">ATS Score</h3>
            <p className="text-gray-600">Get your ATS compatibility score</p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-4">✨</div>
            <h3 className="text-xl font-semibold mb-2">Smart Suggestions</h3>
            <p className="text-gray-600">AI-powered grammar & content fixes</p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-xl font-semibold mb-2">Role Matching</h3>
            <p className="text-gray-600">Missing skills & keywords for your role</p>
          </div>
        </div>
      </div>
    </div>
  );
}
