import { useState, useEffect } from 'react';

export default function ATSScore({ score }) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const validScore = Math.max(0, Math.min(100, Number(score) || 0));

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = validScore / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= validScore) {
        setAnimatedScore(validScore);
        clearInterval(timer);
      } else {
        setAnimatedScore(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [validScore]);

  const bgColor = validScore >= 80 ? 'bg-green-50 border-green-200' : validScore >= 60 ? 'bg-yellow-50 border-yellow-200' : 'bg-red-50 border-red-200';
  const textColor = validScore >= 80 ? 'text-green-600' : validScore >= 60 ? 'text-yellow-600' : 'text-red-600';
  const barColor = validScore >= 80 ? 'bg-green-500' : validScore >= 60 ? 'bg-yellow-500' : 'bg-red-500';

  return (
    <div className={`max-w-md mx-auto p-12 rounded-2xl border-2 ${bgColor}`}>
      <div className="text-center">
        <p className="text-sm font-semibold text-gray-600 mb-2 uppercase">ATS Compatibility Score</p>
        <p className={`text-8xl font-bold ${textColor} mb-2`}>{animatedScore}</p>
        <p className="text-2xl font-semibold text-gray-700 mb-4">out of 100</p>
        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
          <div className={`h-full transition-all duration-1000 ${barColor}`} style={{ width: `${animatedScore}%` }} />
        </div>
      </div>
    </div>
  );
}
