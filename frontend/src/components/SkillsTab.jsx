export default function SkillsTab({ skillGaps, missingKeywords }) {
  const getColor = (imp) => {
    if (imp === 'critical') return 'bg-red-50 border-red-200';
    if (imp === 'high') return 'bg-orange-50 border-orange-200';
    if (imp === 'medium') return 'bg-yellow-50 border-yellow-200';
    return 'bg-blue-50 border-blue-200';
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Skill Gaps ({skillGaps?.length || 0})</h2>
        {!skillGaps?.length ? (
          <p className="text-gray-600 py-8">No significant skill gaps identified.</p>
        ) : (
          skillGaps.map((gap, i) => (
            <div key={i} className={`border-l-4 rounded-lg p-6 mb-4 ${getColor(gap.importance)}`}>
              <h3 className="text-lg font-semibold text-gray-900">{gap.skill}</h3>
              <p className="text-gray-700 mt-2">{gap.reason}</p>
            </div>
          ))
        )}
      </div>

      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Missing Keywords ({missingKeywords?.length || 0})</h2>
        {!missingKeywords?.length ? (
          <p className="text-gray-600 py-8">All important keywords present.</p>
        ) : (
          missingKeywords.map((kw, i) => (
            <div key={i} className={`border-l-4 rounded-lg p-6 mb-4 ${getColor(kw.importance)}`}>
              <h3 className="text-lg font-semibold text-gray-900">{kw.keyword}</h3>
              <p className="text-gray-700 mt-2">{kw.suggestion}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
