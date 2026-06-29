import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useVoice } from '../hooks/useVoice';
import api from '../services/api';
import Loader from '../components/Loader';
import Waveform from '../components/Waveform';
import InterviewAvatar from '../components/InterviewAvatar';
import ProgressBar from '../components/ProgressBar';
import { QuestionBubble, ResponseBubble } from '../components/ChatBubbles';
import { Mic, MicOff, PhoneOff, Send, AlertTriangle, HelpCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const InterviewRoom = () => {
  const { id: interviewId } = useParams();
  const navigate = useNavigate();
  
  // Voice Hook
  const {
    supported,
    isListening,
    isSpeaking,
    transcript,
    interimTranscript,
    micPermission,
    analyser,
    startListening,
    stopListening,
    speak,
    cancelSpeech
  } = useVoice();

  // Component States
  const [question, setQuestion] = useState('');
  const [status, setStatus] = useState('idle'); // idle, speaking, listening, thinking, processing
  const [questionIndex, setQuestionIndex] = useState(1);
  const [timer, setTimer] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  // Refs for tracking timer and scroll
  const timerIntervalRef = useRef(null);
  const scrollRef = useRef(null);
  const transcriptRef = useRef(null);

  // Initialize Interview Room
  useEffect(() => {
    const fetchSession = async () => {
      try {
        const res = await api.get(`/interview/${interviewId}`);
        if (res.data.success) {
          const session = res.data.data;
          
          if (session.status === 'completed') {
            navigate(`/feedback/${interviewId}`);
            return;
          }

          // Load current question
          const currentQ = session.questions[session.questions.length - 1];
          setQuestion(currentQ);
          setQuestionIndex(session.questions.length);

          // Populate visual dialog history
          const dialogue = [];
          for (let i = 0; i < session.questions.length; i++) {
            dialogue.push({ role: 'assistant', text: session.questions[i] });
            if (session.answers[i]) {
              dialogue.push({ role: 'user', text: session.answers[i] });
            }
          }
          setHistory(dialogue);
          
          // Set initial status to speaking
          setStatus('speaking');
          setLoading(false);

          // TTS read-out greeting
          setTimeout(() => {
            speak(currentQ, () => {
              setStatus('listening');
              if (!isMuted) {
                startListening();
              }
            });
          }, 800);
        }
      } catch (err) {
        console.error('Fetch Session Error:', err);
        setErrorMsg('Failed to join the interview session. Please return to the dashboard.');
        setLoading(false);
      }
    };

    fetchSession();

    // Start session duration timer
    timerIntervalRef.current = setInterval(() => {
      setTimer(prev => prev + 1);
    }, 1000);

    return () => {
      clearInterval(timerIntervalRef.current);
      cancelSpeech();
    };
  }, [interviewId]);

  // Synchronize scrolling of dialogues
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history, interimTranscript, transcript]);

  // Sync isListening changes back to UI status
  useEffect(() => {
    if (isListening) {
      setStatus('listening');
    } else if (!isSpeaking && status === 'listening') {
      setStatus('idle');
    }
  }, [isListening, isSpeaking]);

  // Formats seconds into MM:SS
  const formatTime = (totalSec) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Toggle local mute state
  const handleToggleMute = () => {
    if (isMuted) {
      setIsMuted(false);
      if (status === 'listening' || status === 'idle') {
        startListening();
      }
    } else {
      setIsMuted(true);
      stopListening();
      setStatus('idle');
    }
  };

  // Submit response message
  const handleSendAnswer = async () => {
    const finalAnswer = transcript.trim();
    if (!finalAnswer) return;

    // Stop capturing
    stopListening();
    setStatus('thinking');

    // Add candidate reply to visual flow
    setHistory(prev => [...prev, { role: 'user', text: finalAnswer }]);

    try {
      const res = await api.post('/interview/message', {
        interviewId,
        answer: finalAnswer
      });

      if (res.data.success) {
        if (res.data.isEnded) {
          setStatus('processing');
          // Call manual end to finalize time record
          await api.post('/interview/end', { interviewId, duration: timer });
          navigate(`/feedback/${interviewId}`);
        } else {
          // Update to next question
          const nextQ = res.data.question;
          setQuestion(nextQ);
          setQuestionIndex(prev => prev + 1);
          setHistory(prev => [...prev, { role: 'assistant', text: nextQ }]);
          setStatus('speaking');
          
          // AI Speak next question
          speak(nextQ, () => {
            setStatus('listening');
            if (!isMuted) {
              startListening();
            }
          });
        }
      }
    } catch (err) {
      console.error(err);
      setErrorMsg('Failed to deliver response. Reconnecting...');
      setStatus('idle');
    }
  };

  // Terminate interview manually
  const handleEndInterview = async () => {
    if (window.confirm("Are you sure you want to end this interview session? You will receive feedback based on answered questions.")) {
      stopListening();
      cancelSpeech();
      setStatus('processing');
      try {
        await api.post('/interview/end', { interviewId, duration: timer });
        navigate(`/feedback/${interviewId}`);
      } catch (err) {
        console.error(err);
        navigate('/dashboard');
      }
    }
  };

  if (loading) {
    return <Loader message="Setting up interview environment..." />;
  }

  if (status === 'processing') {
    return <Loader message="Generating analytics and grading scores..." />;
  }

  return (
    <div className="min-height-screen bg-darkBg text-gray-100 flex flex-col pt-24 px-6 md:px-12 max-w-7xl mx-auto pb-8">
      
      {/* Top Banner stats */}
      <div className="flex justify-between items-center bg-white/5 border border-white/15 px-6 py-4 rounded-2xl mb-6">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
          <span className="text-xs font-semibold font-mono tracking-widest text-gray-400">SESSION LIVE</span>
        </div>
        <div className="flex items-center gap-6 text-sm font-mono font-bold text-white">
          <span className="text-gray-400">ELAPSED:</span>
          <span>{formatTime(timer)}</span>
        </div>
      </div>

      {errorMsg && (
        <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-center justify-between">
          <div className="flex items-center gap-3">
            <AlertTriangle className="h-5 w-5" />
            <span>{errorMsg}</span>
          </div>
          <button 
            onClick={() => setErrorMsg('')} 
            className="text-xs underline hover:text-white"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Screen Grid: Left = Recruiter Avatar & Waveform, Right = Dialog Logs */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 flex-1">
        
        {/* Left Side: Avatar & Controls */}
        <div className="lg:col-span-2 flex flex-col justify-between glass-panel p-8 rounded-3xl min-h-[350px] lg:min-h-0">
          
          {/* Avatar Area */}
          <div className="flex-1 flex flex-col justify-center items-center">
            <InterviewAvatar status={status} />
          </div>

          {/* Audio Visualizer & Waveform */}
          <div className="mt-8 flex flex-col gap-5">
            <div className="text-center text-xs text-gray-400 font-mono tracking-wider">
              {status === 'listening' ? 'SPEAK NOW' : status === 'speaking' ? 'INTERVIEWER SPEAKING' : 'PREPARING'}
            </div>
            
            <Waveform analyser={analyser} isActive={status === 'listening'} />

            {/* Microphonic control panel keys */}
            <div className="flex justify-center items-center gap-4">
              {/* Mute Button */}
              <button
                onClick={handleToggleMute}
                className={`p-4 rounded-2xl border transition-all duration-300 ${
                  isMuted 
                    ? 'bg-red-500/15 border-red-500/40 text-red-400' 
                    : 'bg-white/5 border-white/10 hover:bg-white/10 text-gray-300'
                }`}
                title={isMuted ? "Unmute Microphone" : "Mute Microphone"}
              >
                {isMuted ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
              </button>

              {/* Submit Answer Button */}
              <button
                onClick={handleSendAnswer}
                disabled={!transcript.trim() || status !== 'listening'}
                className="flex-1 flex items-center justify-center gap-2 p-4 rounded-2xl bg-accentCyan hover:glow-cyan text-darkBg font-bold transition-all duration-300 disabled:opacity-35 disabled:pointer-events-none"
              >
                Send Response
                <Send className="h-4 w-4" />
              </button>

              {/* End Session Button */}
              <button
                onClick={handleEndInterview}
                className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20 hover:bg-red-500 hover:text-white text-red-400 transition-all duration-300"
                title="End Interview Session"
              >
                <PhoneOff className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Dialogue transcript log (hyper-focused view) */}
        <div className="lg:col-span-3 glass-panel p-6 rounded-3xl flex flex-col justify-between max-h-[550px] lg:max-h-none h-full">
          <div className="border-b border-white/5 pb-3 mb-4 flex justify-between items-center text-xs font-mono text-gray-400">
            <span>SESSION TRANSCRIPT</span>
            <span className="flex items-center gap-1">
              <HelpCircle className="h-3.5 w-3.5" />
              Auto-Scroll Enabled
            </span>
          </div>

          {/* Dialogue Bubbles container */}
          <div 
            ref={scrollRef} 
            className="flex-1 overflow-y-auto pr-2 flex flex-col gap-6 auto-scroll-bottom"
          >
            {history.length === 0 ? (
              <div className="flex-1 flex items-center justify-center text-center text-gray-500 text-sm italic">
                Initializing interview speech modules...
              </div>
            ) : (
              history.map((msg, idx) => (
                msg.role === 'assistant' 
                  ? <QuestionBubble key={idx} text={msg.text} />
                  : <ResponseBubble key={idx} text={msg.text} />
              ))
            )}

            {/* Render Interim Speech text */}
            {status === 'listening' && (interimTranscript || transcript) && (
              <ResponseBubble 
                text={interimTranscript || transcript} 
                isInterim={true} 
              />
            )}
          </div>

          {/* bottom stats progress bar */}
          <div className="border-t border-white/5 pt-4 mt-4">
            <ProgressBar current={questionIndex} total={8} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default InterviewRoom;
