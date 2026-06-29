import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import api from '../services/api';
import Loader from '../components/Loader';
import ScoreCard from '../components/ScoreCard';
import { motion } from 'framer-motion';
import { CheckCircle, AlertTriangle, ArrowLeft, Award, Sparkles, TrendingUp } from 'lucide-react';

const FeedbackPage = () => {
  const { id: interviewId } = useParams();

  // Query details for this specific interview
  const { data: sessionData, isLoading, isError } = useQuery({
    queryKey: ['interview-details', interviewId],
    queryFn: async () => {
      const res = await api.get(`/interview/${interviewId}`);
      return res.data;
    },
  });

  if (isLoading) {
    return <Loader message="Analyzing interview details..." />;
  }

  if (isError || !sessionData?.success) {
    return (
      <div className="pt-32 pb-16 px-6 max-w-md mx-auto text-center flex flex-col items-center justify-center">
        <AlertTriangle className="h-12 w-12 text-red-400 mb-4" />
        <h3 className="text-xl font-bold text-white">Analysis Retrieval Failed</h3>
        <p className="text-gray-400 mt-2 text-sm">
          Could not locate the requested interview feedback record.
        </p>
        <Link to="/dashboard" className="mt-6 px-5 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm font-semibold hover:bg-white/10 transition-colors">
          Return to Dashboard
        </Link>
      </div>
    );
  }

  const interview = sessionData.data;
  const { overallScore, feedback, targetRole } = interview;

  return (
    <div className="pt-28 pb-16 px-6 max-w-7xl mx-auto flex flex-col gap-10">
      
      {/* Back button and title header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 pb-6 border-b border-white/5">
        <div className="flex items-center gap-4">
          <Link 
            to="/dashboard"
            className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-gray-400 hover:text-white transition-all duration-200"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <h1 className="text-3xl font-extrabold bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
              Interview Evaluation Report
            </h1>
            <p className="text-gray-400 text-sm mt-1">
              Position: <span className="text-accentCyan font-mono uppercase text-xs tracking-wider">{targetRole}</span>
            </p>
          </div>
        </div>

        <Link 
          to="/dashboard"
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-sm font-semibold text-white transition-all duration-250 w-full sm:w-auto justify-center"
        >
          Return to Dashboard
        </Link>
      </div>

      {/* Hero overall score block */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="glass-panel p-8 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-8 border border-white/10 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-accentBlue/10 to-accentCyan/5 pointer-events-none" />
        
        <div className="flex flex-col gap-3 max-w-lg relative z-10 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accentCyan/10 border border-accentCyan/20 text-accentCyan text-xs font-mono tracking-widest uppercase self-center md:self-start">
            <Sparkles className="h-3.5 w-3.5" />
            Evaluation Complete
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Congratulations on completing the interview!</h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            The recruiter evaluated your speech templates, vocabulary usage, and technical depth. Check the breakdown below to refine your presentation prior to your official interviews.
          </p>
        </div>

        <div className="flex flex-col items-center gap-2 relative z-10 bg-black/30 px-8 py-6 rounded-2xl border border-white/5 min-w-[200px]">
          <span className="text-[10px] font-mono tracking-widest text-gray-500 uppercase">OVERALL GRADE</span>
          <Award className={`h-8 w-8 ${overallScore >= 80 ? 'text-accentCyan animate-pulse' : 'text-accentBlue'}`} />
          <span className="text-4xl font-extrabold text-white tracking-tighter">{overallScore}%</span>
          <span className="text-[10px] px-2 py-0.5 bg-white/5 border border-white/10 text-gray-400 rounded-full font-mono">
            {overallScore >= 85 ? 'EXCELLENT' : overallScore >= 70 ? 'COMPETENT' : 'NEEDS PRACTICE'}
          </span>
        </div>
      </motion.div>

      {/* Core Scorecards Grid (Communication, Confidence, Tech) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ScoreCard 
          title="Communication Skills" 
          score={feedback?.communication?.score || 0} 
          details={feedback?.communication?.details || ''} 
          delay={0.1}
        />
        <ScoreCard 
          title="Confidence & Delivery" 
          score={feedback?.confidence?.score || 0} 
          details={feedback?.confidence?.details || ''} 
          delay={0.2}
        />
        <ScoreCard 
          title="Technical Competence" 
          score={feedback?.technicalKnowledge?.score || 0} 
          details={feedback?.technicalKnowledge?.details || ''} 
          delay={0.3}
        />
      </div>

      {/* Strengths and Weaknesses double grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Strengths Card */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="glass-panel p-6 sm:p-8 rounded-3xl border border-green-500/10"
        >
          <div className="flex items-center gap-3 border-b border-white/5 pb-4 mb-6">
            <div className="p-2 bg-green-500/10 border border-green-500/20 text-green-400 rounded-lg">
              <CheckCircle className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-white tracking-tight">Key Strengths</h3>
          </div>

          <ul className="flex flex-col gap-4">
            {feedback?.strengths?.map((str, idx) => (
              <li key={idx} className="flex items-start gap-3 bg-white/5 p-3 rounded-xl border border-white/5 text-gray-300 text-sm">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                <span>{str}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Weaknesses Card */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="glass-panel p-6 sm:p-8 rounded-3xl border border-purple-500/10"
        >
          <div className="flex items-center gap-3 border-b border-white/5 pb-4 mb-6">
            <div className="p-2 bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-lg">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-white tracking-tight">Areas for Development</h3>
          </div>

          <ul className="flex flex-col gap-4">
            {feedback?.weaknesses?.map((weak, idx) => (
              <li key={idx} className="flex items-start gap-3 bg-white/5 p-3 rounded-xl border border-white/5 text-gray-300 text-sm">
                <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mt-2 flex-shrink-0" />
                <span>{weak}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      {/* Suggestions for improvement list block */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/5"
      >
        <div className="flex items-center gap-3 border-b border-white/5 pb-4 mb-6">
          <div className="p-2 bg-accentCyan/10 border border-accentCyan/20 text-accentCyan rounded-lg">
            <TrendingUp className="h-5 w-5" />
          </div>
          <h3 className="text-lg font-bold text-white tracking-tight">Actionable Suggestions</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {feedback?.suggestions?.map((sug, idx) => (
            <div key={idx} className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-accentCyan/20 transition-all duration-200 text-gray-300 text-sm">
              <span className="font-mono text-accentCyan font-bold mr-1">0{idx + 1}.</span>
              <span>{sug}</span>
            </div>
          ))}
        </div>
      </motion.div>

    </div>
  );
};

export default FeedbackPage;
