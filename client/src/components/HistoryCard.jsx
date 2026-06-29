import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, Award, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const HistoryCard = ({ interview, index }) => {
  const { _id, date, duration, targetRole, overallScore } = interview;

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatDuration = (sec) => {
    if (!sec) return 'Ended early';
    const m = Math.floor(sec / 60);
    const s = Math.round(sec % 60);
    return `${m}m ${s}s`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <Link 
        to={`/feedback/${_id}`}
        className="glass-card p-5 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-accentCyan/30 group block"
      >
        <div className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-wider px-2 py-0.5 rounded bg-white/5 border border-white/5 font-mono text-gray-400 self-start">
            {targetRole}
          </span>
          <div className="flex items-center gap-4 text-xs text-gray-400 font-mono mt-1">
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5 text-gray-500" />
              {formatDate(date)}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-gray-500" />
              {formatDuration(duration)}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-5 w-full sm:w-auto justify-between sm:justify-end border-t border-white/5 sm:border-none pt-3 sm:pt-0">
          <div className="flex items-center gap-2">
            <Award className={`h-5 w-5 ${overallScore >= 80 ? 'text-accentCyan' : 'text-accentBlue'}`} />
            <div>
              <span className="text-xs text-gray-400 block font-mono">SCORE</span>
              <span className="text-lg font-bold text-white tracking-tighter">{overallScore}%</span>
            </div>
          </div>
          <ChevronRight className="h-5 w-5 text-gray-500 group-hover:text-white group-hover:translate-x-0.5 transition-all duration-200" />
        </div>
      </Link>
    </motion.div>
  );
};

export default HistoryCard;
