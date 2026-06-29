import React from 'react';
import { motion } from 'framer-motion';

const ScoreCard = ({ title, score, details, delay = 0 }) => {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const getColorClass = (val) => {
    if (val >= 85) return { stroke: '#00dfd8', text: 'text-accentCyan', glow: 'shadow-[0_0_20px_rgba(0,223,216,0.15)]' };
    if (val >= 70) return { stroke: '#0070f3', text: 'text-accentBlue', glow: 'shadow-[0_0_20px_rgba(0,112,243,0.15)]' };
    return { stroke: '#a855f7', text: 'text-purple-400', glow: 'shadow-[0_0_20px_rgba(168,85,247,0.15)]' };
  };

  const colors = getColorClass(score);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className={`glass-card p-6 rounded-2xl flex items-center gap-6 ${colors.glow}`}
    >
      {/* Circle Gauge SVG */}
      <div className="relative flex items-center justify-center w-24 h-24 flex-shrink-0">
        <svg className="w-full h-full transform -rotate-95" viewBox="0 0 100 100">
          {/* Background circle */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="transparent"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="8"
          />
          {/* Animated score circle */}
          <motion.circle
            cx="50"
            cy="50"
            r={radius}
            fill="transparent"
            stroke={colors.stroke}
            strokeWidth="8"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.2, delay: delay + 0.2, ease: "easeOut" }}
            strokeLinecap="round"
          />
        </svg>
        <span className="absolute text-xl font-bold font-mono tracking-tighter text-white">{score}%</span>
      </div>

      {/* Details text */}
      <div className="flex-1 flex flex-col gap-1">
        <h4 className="text-sm font-semibold tracking-wider uppercase font-mono text-gray-400">{title}</h4>
        <p className="text-gray-300 text-sm leading-relaxed">{details}</p>
      </div>
    </motion.div>
  );
};

export default ScoreCard;
