export default function GrammarTab({ issues }) {
  if (!issues?.length) {
    return (
      <div className="text-center py-12">
        <p className="text-5xl mb-4">✅</p>
        <p className="text-xl font-semibold text-gray-900 mb-2">Great job!</p>
        <p className="text-gray-600">No grammar issues found.</p>
      </div>
    );
  }

  const getColor = (s) => {
    if (s === 'high') return 'bg-red-50 border-red-200';
    if (s === 'medium') return 'bg-yellow-50 border-yellow-200';
    return 'bg-blue-50 border-blue-200';
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Grammar & Readability ({issues.length})</h2>
      {issues.map((issue, i) => (
        <div key={i} className={`border-l-4 rounded-lg p-6 ${getColor(issue.severity)}`}>
          <p className="font-semibold mb-2">Issue:</p>
          <p className="text-gray-900 mb-4">{issue.issue}</p>
          <p className="font-semibold mb-2">Suggestion:</p>
          <p className="text-gray-900">{issue.suggestion}</p>
        </div>
      ))}
    </div>
  );
}
