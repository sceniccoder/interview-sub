import React from 'react';

const ProgressBar = ({ current, total = 8 }) => {
  const percentage = Math.min(100, Math.round((current / total) * 100));

  return (
    <div className="w-full flex flex-col gap-1.5">
      <div className="flex justify-between items-center text-xs font-mono text-gray-400">
        <span>INTERVIEW PROGRESS</span>
        <span>{current} / {total} QUESTIONS</span>
      </div>
      <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/5">
        <div 
          className="h-full bg-gradient-to-r from-accentBlue to-accentCyan rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
