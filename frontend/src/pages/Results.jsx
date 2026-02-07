import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ATSScore from '../components/ATSScore';
import GrammarTab from '../components/GrammarTab';
import SkillsTab from '../components/SkillsTab';
import SuggestionsTab from '../components/SuggestionsTab';
import SummaryTab from '../components/SummaryTab';

export default function Results() {
  const [analysis, setAnalysis] = useState(null);
  const [activeTab, setActiveTab] = useState('grammar');
  const navigate = useNavigate();

  useEffect(() => {
    const stored = sessionStorage.getItem('analysisResults');
    if (stored) setAnalysis(JSON.parse(stored));
    else navigate('/');
  }, [navigate]);

  if (!analysis) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  const tabs = [
    { id: 'grammar', label: 'Grammar & Readability' },
    { id: 'skills', label: 'Skills & Keywords' },
    { id: 'suggestions', label: 'Suggestions' },
    { id: 'summary', label: 'Summary' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-12">
        <div className="mb-12 text-center">
          <button onClick={() => navigate('/')} className="text-gray-600 hover:text-gray-900 mb-6">
            Back to Upload
          </button>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Resume Analysis Results</h1>
        </div>

        <div className="mb-12">
          <ATSScore score={analysis.atsScore} />
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="border-b border-gray-200 flex overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-4 font-semibold text-sm whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'text-gray-900 border-b-2 border-gray-900'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="p-8">
              {activeTab === 'grammar' && <GrammarTab issues={analysis.grammarIssues} />}
              {activeTab === 'skills' && (
                <SkillsTab skillGaps={analysis.skillGaps} missingKeywords={analysis.missingKeywords} />
              )}
              {activeTab === 'suggestions' && (
                <SuggestionsTab
                  strengths={analysis.strengths}
                  improvements={analysis.improvements}
                  roleSuggestions={analysis.roleSuggestions}
                  overallFeedback={analysis.overallFeedback}
                />
              )}
              {activeTab === 'summary' && (
                <SummaryTab currentSummary={analysis.currentSummary} improvedSummary={analysis.improvedSummary} />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
