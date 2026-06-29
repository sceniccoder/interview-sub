import React from 'react';
import { Bot, User } from 'lucide-react';
import { motion } from 'framer-motion';

export const QuestionBubble = ({ text }) => {
  if (!text) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex gap-4 items-start w-full max-w-2xl self-start"
    >
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accentBlue/10 border border-accentBlue/20 flex items-center justify-center text-accentBlue">
        <Bot className="h-4 w-4" />
      </div>
      <div className="flex-1 px-5 py-4 rounded-2xl rounded-tl-none bg-accentBlue/5 border border-accentBlue/10 text-gray-200 shadow-sm leading-relaxed text-sm sm:text-base">
        <p className="font-semibold text-xs text-accentBlue/80 mb-1 tracking-wider uppercase font-mono">Interviewer</p>
        <p>{text}</p>
      </div>
    </motion.div>
  );
};

export const ResponseBubble = ({ text, isInterim = false }) => {
  if (!text) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex gap-4 items-start w-full max-w-2xl self-end flex-row-reverse"
    >
      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
        isInterim 
          ? 'bg-amber-500/10 border border-amber-500/20 text-amber-400 animate-pulse'
          : 'bg-accentCyan/10 border border-accentCyan/20 text-accentCyan'
      }`}>
        <User className="h-4 w-4" />
      </div>
      <div className={`flex-1 px-5 py-4 rounded-2xl rounded-tr-none text-gray-200 shadow-sm leading-relaxed text-sm sm:text-base ${
        isInterim 
          ? 'bg-amber-500/5 border border-dashed border-amber-500/20 italic'
          : 'bg-accentCyan/5 border border-accentCyan/10'
      }`}>
        <p className={`font-semibold text-xs mb-1 tracking-wider uppercase font-mono ${
          isInterim ? 'text-amber-400/80' : 'text-accentCyan/80'
        }`}>
          {isInterim ? 'Speaking...' : 'You'}
        </p>
        <p>{text}</p>
      </div>
    </motion.div>
  );
};
