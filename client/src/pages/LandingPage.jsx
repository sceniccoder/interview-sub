import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mic, ArrowRight, Shield, Award, MessageSquare, Zap, ChevronDown, CheckCircle } from 'lucide-react';
import InterviewAvatar from '../components/InterviewAvatar';

const LandingPage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="pt-28 pb-16 px-6 max-w-7xl mx-auto flex flex-col items-center"
    >
      {/* Hero Section */}
      <div className="flex flex-col items-center text-center max-w-3xl mb-12 sm:mb-20">
        {/* Centered AI Avatar (pulsing) */}
        <motion.div variants={itemVariants} className="mb-8">
          <InterviewAvatar status="listening" />
        </motion.div>

        <motion.h1 
          variants={itemVariants}
          className="text-4xl sm:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent mb-6"
        >
          Ace Your Interviews <br className="hidden sm:inline" /> with AI
        </motion.h1>

        <motion.p 
          variants={itemVariants}
          className="text-base sm:text-xl text-gray-400 leading-relaxed mb-10 max-w-2xl"
        >
          Practice realistic voice interviews with an intelligent AI interviewer. Get real-time transcription, dynamic follow-ups, and a professional grading report instantly.
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Link 
            to="/register" 
            className="flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-accentBlue text-white font-semibold transition-all duration-300 hover:glow-blue group"
          >
            Start Interview
            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
          <a 
            href="#features" 
            className="flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-white/5 border border-white/10 text-gray-300 font-semibold hover:bg-white/10 transition-all duration-300"
          >
            Learn More
            <ChevronDown className="h-4 w-4" />
          </a>
        </motion.div>
      </div>

      {/* Features Grid */}
      <section id="features" className="w-full pt-16 border-t border-white/5 scroll-mt-24">
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-4xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Smart Features for Realistic Practice
          </h2>
          <p className="text-gray-400 mt-3 text-sm sm:text-base">
            Everything you need to master your technical and behavioral rounds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="glass-card p-8 rounded-2xl flex flex-col gap-4">
            <div className="p-3 bg-accentBlue/10 border border-accentBlue/20 text-accentBlue rounded-xl self-start">
              <Mic className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-semibold text-white">Natural Voice Interface</h3>
            <p className="text-gray-400 leading-relaxed text-sm">
              Speak naturally. Our tool leverages standard web-speech recognition to convert your responses to text, keeping your hands free.
            </p>
          </div>

          {/* Card 2 */}
          <div className="glass-card p-8 rounded-2xl flex flex-col gap-4">
            <div className="p-3 bg-accentCyan/10 border border-accentCyan/20 text-accentCyan rounded-xl self-start">
              <MessageSquare className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-semibold text-white">Dynamic AI Recruiter</h3>
            <p className="text-gray-400 leading-relaxed text-sm">
              The AI dynamically follows up on your comments rather than reading fixed templates, simulating a real conversational recruiter.
            </p>
          </div>

          {/* Card 3 */}
          <div className="glass-card p-8 rounded-2xl flex flex-col gap-4">
            <div className="p-3 bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-xl self-start">
              <Award className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-semibold text-white">Instant Feedback Report</h3>
            <p className="text-gray-400 leading-relaxed text-sm">
              Receive structured breakdowns across communication, confidence, and technical competence, including strengths and weaknesses.
            </p>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="w-full pt-24">
        <div className="glass-panel p-8 sm:p-12 rounded-3xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-2xl sm:text-4xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent mb-6">
              How Mr Interassisst Works
            </h2>
            <div className="flex flex-col gap-6">
              <div className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-accentBlue/20 border border-accentBlue/40 text-accentBlue flex items-center justify-center font-mono font-bold text-sm">1</span>
                <div>
                  <h4 className="text-white font-semibold mb-1">Set Your Target Role</h4>
                  <p className="text-gray-400 text-sm">Register with your target position (e.g. Frontend developer, Software Engineer) to customize questions.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-accentCyan/20 border border-accentCyan/40 text-accentCyan flex items-center justify-center font-mono font-bold text-sm">2</span>
                <div>
                  <h4 className="text-white font-semibold mb-1">Conduct Voice Rounds</h4>
                  <p className="text-gray-400 text-sm">Open the dark-themed interview room, check your mic, and answer the recruiter's prompt aloud.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-500/20 border border-purple-500/40 text-purple-400 flex items-center justify-center font-mono font-bold text-sm">3</span>
                <div>
                  <h4 className="text-white font-semibold mb-1">Read Feedback & Scorecard</h4>
                  <p className="text-gray-400 text-sm">Read the structured scorecards, highlighting suggestions to improve before your actual interviews.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-black/40 p-6 flex flex-col gap-4">
            <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-green-500 animate-ping" />
            <div className="flex items-center gap-2 border-b border-white/5 pb-3">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
              <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
              <span className="text-[10px] text-gray-500 font-mono ml-2">SIMULATED INTERVIEW STATE</span>
            </div>
            <div className="flex flex-col gap-3 font-mono text-[11px] sm:text-xs text-gray-400">
              <div className="text-accentBlue">&gt; Initializing GPT system templates...</div>
              <div className="text-accentCyan">&gt; Waiting for candidate voice stream...</div>
              <div className="text-white border border-white/5 bg-white/5 p-3 rounded-lg leading-relaxed">
                "Hello. Welcome to today's interview. Let's begin. Tell me about yourself."
              </div>
              <div className="text-amber-400">&gt; Candidate is responding: "I am a Full Stack Developer..."</div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="w-full pt-24">
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-4xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Why Choose Mr Interassisst?
          </h2>
          <p className="text-gray-400 mt-3 text-sm sm:text-base">
            Engineered to replicate real placement cell and industry screening protocols.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            "Eliminate speech hesitation",
            "Perfect technical vocabularies",
            "Simulated time constraints",
            "Track longitudinal score improvements",
            "Analyze communication delivery",
            "Prepare for standard HR scenarios",
            "Tailored tech-stack questions",
            "Completely private & self-paced"
          ].map((benefit, i) => (
            <div key={i} className="glass-card p-5 rounded-xl flex items-center gap-3 border border-white/5">
              <CheckCircle className="h-5 w-5 text-accentCyan flex-shrink-0" />
              <span className="text-xs sm:text-sm text-gray-300 font-medium">{benefit}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full mt-28 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-gray-500">
        <span>© {new Date().getFullYear()} Mr Interassisst. All rights reserved.</span>
        <div className="flex gap-4">
          <Link to="/login" className="hover:text-gray-300 transition-colors">Client login</Link>
          <span>•</span>
          <Link to="/register" className="hover:text-gray-300 transition-colors">Start Simulator</Link>
        </div>
      </footer>
    </motion.div>
  );
};

export default LandingPage;
