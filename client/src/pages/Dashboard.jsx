import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useQuery, useMutation } from '@tanstack/react-query';
import api from '../services/api';
import HistoryCard from '../components/HistoryCard';
import Loader from '../components/Loader';
import { Play, Award, BarChart3, GraduationCap, Briefcase, Plus } from 'lucide-react';
import { motion } from 'framer-motion';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  // Fetch Interview History
  const { data: historyData, isLoading, isError } = useQuery({
    queryKey: ['interview-history'],
    queryFn: async () => {
      const res = await api.get('/interview/history');
      return res.data;
    },
  });

  // Mutation to start a new interview
  const startInterviewMutation = useMutation({
    mutationFn: async () => {
      const res = await api.post('/interview/start');
      return res.data;
    },
    onSuccess: (data) => {
      if (data.success) {
        navigate(`/interview/${data.interviewId}`);
      }
    },
  });

  if (isLoading) {
    return <Loader message="Loading dashboard statistics..." />;
  }

  const interviews = historyData?.data || [];
  const totalInterviews = interviews.length;

  // Compute average score
  const avgScore = totalInterviews > 0
    ? Math.round(interviews.reduce((acc, curr) => acc + curr.overallScore, 0) / totalInterviews)
    : 0;

  const handleStartNewInterview = () => {
    startInterviewMutation.mutate();
  };

  return (
    <div className="pt-28 pb-16 px-6 max-w-7xl mx-auto flex flex-col gap-10">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-6 border-b border-white/5">
        <div>
          <h1 className="text-3xl font-extrabold bg-gradient-to-r from-white via-gray-250 to-gray-400 bg-clip-text text-transparent">
            Welcome, {user?.name}
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            Review your past performance or launch a mock voice interview session.
          </p>
        </div>

        <button
          onClick={handleStartNewInterview}
          disabled={startInterviewMutation.isPending}
          className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-accentBlue text-white font-semibold hover:glow-blue disabled:opacity-50 transition-all duration-300 w-full md:w-auto justify-center"
        >
          {startInterviewMutation.isPending ? 'Preparing Room...' : 'Start New Interview'}
          {!startInterviewMutation.isPending && <Plus className="h-5 w-5" />}
        </button>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Stat 1: Avg Score */}
        <div className="glass-card p-6 rounded-2xl flex items-center gap-5 border border-white/5">
          <div className="p-3.5 bg-accentCyan/10 border border-accentCyan/20 text-accentCyan rounded-xl">
            <Award className="h-6 w-6" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-mono tracking-wider text-gray-400 block">Average Score</span>
            <span className="text-2xl font-bold text-white tracking-tighter">{totalInterviews > 0 ? `${avgScore}%` : 'N/A'}</span>
          </div>
        </div>

        {/* Stat 2: Total Sessions */}
        <div className="glass-card p-6 rounded-2xl flex items-center gap-5 border border-white/5">
          <div className="p-3.5 bg-accentBlue/10 border border-accentBlue/20 text-accentBlue rounded-xl">
            <BarChart3 className="h-6 w-6" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-mono tracking-wider text-gray-400 block">Sessions Completed</span>
            <span className="text-2xl font-bold text-white tracking-tighter">{totalInterviews}</span>
          </div>
        </div>

        {/* Stat 3: Target Role */}
        <div className="glass-card p-6 rounded-2xl flex items-center gap-5 border border-white/5">
          <div className="p-3.5 bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-xl">
            <Briefcase className="h-6 w-6" />
          </div>
          <div className="min-w-0">
            <span className="text-[10px] uppercase font-mono tracking-wider text-gray-400 block">Target Role</span>
            <span className="text-sm font-bold text-white block truncate">{user?.targetRole}</span>
          </div>
        </div>

        {/* Stat 4: College */}
        <div className="glass-card p-6 rounded-2xl flex items-center gap-5 border border-white/5">
          <div className="p-3.5 bg-amber-500/10 border border-amber-500/20 text-amber-500 rounded-xl">
            <GraduationCap className="h-6 w-6" />
          </div>
          <div className="min-w-0">
            <span className="text-[10px] uppercase font-mono tracking-wider text-gray-400 block">College</span>
            <span className="text-sm font-bold text-white block truncate">{user?.college}</span>
          </div>
        </div>
      </div>

      {/* Main Content Area: History List */}
      <div className="flex flex-col gap-4">
        <h2 className="text-xl font-bold text-white tracking-tight">Interview History</h2>
        
        {totalInterviews === 0 ? (
          <div className="glass-panel p-10 rounded-2xl flex flex-col items-center justify-center text-center border border-white/5">
            <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 mb-4 animate-pulse">
              <Play className="h-6 w-6 translate-x-0.5" />
            </div>
            <h3 className="text-lg font-semibold text-gray-200">No interviews logged yet</h3>
            <p className="text-gray-400 text-sm max-w-sm mt-2 leading-relaxed">
              Launch your first simulation session. Speak aloud to the AI and read your feedback scorecards.
            </p>
            <button
              onClick={handleStartNewInterview}
              disabled={startInterviewMutation.isPending}
              className="mt-6 flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accentBlue text-white text-sm font-semibold hover:glow-blue transition-all duration-300"
            >
              Start First Interview
              <ArrowRightIcon className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {interviews.map((item, idx) => (
              <HistoryCard key={item._id} interview={item} index={idx} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// Simple Arrow icon fallback since it is local to this CTA button
const ArrowRightIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
  </svg>
);

export default Dashboard;
