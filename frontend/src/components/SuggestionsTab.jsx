export default function SuggestionsTab({ strengths, improvements, roleSuggestions, overallFeedback }) {
  return (
    <div className="space-y-8">
      {overallFeedback && (
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Overall Feedback</h2>
          <div className="bg-blue-50 border-l-4 border-blue-500 rounded-lg p-6">
            <p className="text-gray-800 leading-relaxed">{overallFeedback}</p>
          </div>
        </div>
      )}

      {strengths?.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Strengths</h2>
          <div className="space-y-3">
            {strengths.map((s, i) => (
              <div key={i} className="flex gap-3 bg-green-50 border border-green-200 rounded-lg p-4">
                <span className="text-green-600">✓</span>
                <p className="text-gray-800">{s}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {improvements?.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Improvements</h2>
          <div className="space-y-3">
            {improvements.map((imp, i) => (
              <div key={i} className="flex gap-3 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <span className="text-yellow-600">→</span>
                <p className="text-gray-800">{imp}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {roleSuggestions?.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Suggested Roles</h2>
          <div className="flex flex-wrap gap-3">
            {roleSuggestions.map((r, i) => (
              <span key={i} className="px-4 py-2 bg-gray-900 text-white rounded-lg font-semibold">
                {r}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
