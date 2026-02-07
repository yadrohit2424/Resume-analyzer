export default function SummaryTab({ currentSummary, improvedSummary }) {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Improved Professional Summary</h2>
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border-l-4 border-blue-500 rounded-lg p-8">
          <p className="text-gray-800 text-lg leading-relaxed whitespace-pre-wrap">
            {improvedSummary || 'No summary provided.'}
          </p>
        </div>
      </div>

      {currentSummary && (
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Original Summary</h2>
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-8">
            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{currentSummary}</p>
          </div>
        </div>
      )}
    </div>
  );
}
