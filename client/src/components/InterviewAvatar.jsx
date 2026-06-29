import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Radio, Brain, User } from 'lucide-react';

const InterviewAvatar = ({ status = 'idle' }) => {
  // status: 'speaking', 'listening', 'thinking', 'idle'

  const getStatusColors = () => {
    switch (status) {
      case 'speaking':
        return {
          glow: 'rgba(0, 112, 243, 0.4)',
          border: 'border-accentBlue',
          iconColor: 'text-accentBlue',
          bg: 'bg-accentBlue/10',
        };
      case 'listening':
        return {
          glow: 'rgba(0, 223, 216, 0.5)',
          border: 'border-accentCyan',
          iconColor: 'text-accentCyan',
          bg: 'bg-accentCyan/10',
        };
      case 'thinking':
        return {
          glow: 'rgba(120, 0, 243, 0.4)',
          border: 'border-purple-500',
          iconColor: 'text-purple-400',
          bg: 'bg-purple-500/10',
        };
      default:
        return {
          glow: 'rgba(255, 255, 255, 0.1)',
          border: 'border-white/20',
          iconColor: 'text-gray-400',
          bg: 'bg-white/5',
        };
    }
  };

  const colors = getStatusColors();

  return (
    <div className="relative flex flex-col items-center justify-center">
      {/* Outer Pulse Rings for voice activity */}
      {status === 'listening' && (
        <>
          <motion.div
            className="absolute w-44 h-44 rounded-full bg-accentCyan/10 pointer-events-none"
            animate={{ scale: [1, 1.4, 1], opacity: [0.4, 0, 0.4] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute w-52 h-52 rounded-full bg-accentCyan/5 pointer-events-none"
            animate={{ scale: [1, 1.6, 1], opacity: [0.3, 0, 0.3] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut", delay: 0.5 }}
          />
        </>
      )}

      {status === 'speaking' && (
        <>
          <motion.div
            className="absolute w-44 h-44 rounded-full bg-accentBlue/10 pointer-events-none"
            animate={{ scale: [1, 1.35, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeOut" }}
          />
          <motion.div
            className="absolute w-56 h-56 rounded-full bg-accentBlue/5 pointer-events-none"
            animate={{ scale: [1, 1.55, 1], opacity: [0.3, 0, 0.3] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeOut", delay: 0.3 }}
          />
        </>
      )}

      {status === 'thinking' && (
        <motion.div
          className="absolute w-44 h-44 rounded-full border-t-2 border-purple-500 pointer-events-none"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
        />
      )}

      {/* Main Avatar Body */}
      <motion.div
        className={`relative w-36 h-36 rounded-full flex items-center justify-center ${colors.bg} border-2 ${colors.border} transition-all duration-500`}
        style={{
          boxShadow: `0 0 35px ${colors.glow}`,
        }}
        animate={status === 'speaking' ? {
          scale: [1, 1.03, 0.98, 1.02, 1],
        } : status === 'listening' ? {
          scale: [1, 1.05, 1],
        } : {}}
        transition={status === 'speaking' ? {
          repeat: Infinity,
          duration: 1.2,
        } : status === 'listening' ? {
          repeat: Infinity,
          duration: 2.2,
        } : {}}
      >
        <div className="relative">
          {status === 'speaking' && (
            <Bot className={`h-16 w-16 ${colors.iconColor}`} />
          )}
          {status === 'listening' && (
            <Radio className={`h-16 w-16 ${colors.iconColor} animate-pulse`} />
          )}
          {status === 'thinking' && (
            <Brain className={`h-16 w-16 ${colors.iconColor}`} />
          )}
          {status === 'idle' && (
            <Bot className={`h-16 w-16 ${colors.iconColor}`} />
          )}
        </div>
      </motion.div>

      {/* Status Label Pill */}
      <motion.div
        className="mt-6"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <span className={`text-xs tracking-widest font-mono uppercase px-3 py-1 rounded-full border ${
          status === 'speaking' ? 'bg-accentBlue/10 border-accentBlue/20 text-accentBlue' :
          status === 'listening' ? 'bg-accentCyan/10 border-accentCyan/20 text-accentCyan' :
          status === 'thinking' ? 'bg-purple-500/10 border-purple-500/20 text-purple-400' :
          'bg-white/5 border-white/10 text-gray-400'
        }`}>
          {status === 'speaking' && 'Speaking...'}
          {status === 'listening' && 'Listening...'}
          {status === 'thinking' && 'Thinking...'}
          {status === 'idle' && 'AI Recruiter'}
        </span>
      </motion.div>
    </div>
  );
};

export default InterviewAvatar;
