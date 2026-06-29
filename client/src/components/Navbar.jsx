import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mic, LogOut, LayoutDashboard, Sparkles } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isInterviewRoom = location.pathname.includes('/interview/');

  // Don't show regular navbar inside the interview room to keep candidates hyper-focused
  if (isInterviewRoom) {
    return (
      <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex justify-between items-center bg-transparent border-b border-white/5 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <Mic className="h-5 w-5 text-accentCyan animate-pulse" />
          <span className="font-semibold tracking-wider bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">MR INTERASSISST</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs px-2.5 py-1 rounded-full border border-white/10 bg-white/5 text-gray-400 uppercase tracking-widest font-mono">
            Secure Session
          </span>
        </div>
      </header>
    );
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-panel px-6 py-4 mx-auto max-w-7xl mt-4 rounded-2xl flex justify-between items-center transition-all duration-300">
      <Link to="/" className="flex items-center gap-2 group">
        <div className="relative">
          <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-accentBlue to-accentCyan opacity-70 blur-sm group-hover:opacity-100 transition duration-300"></div>
          <div className="relative bg-darkBg p-1.5 rounded-full border border-white/10">
            <Mic className="h-4 w-4 text-accentCyan" />
          </div>
        </div>
        <span className="font-bold text-lg bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent tracking-wide">
          Mr Interassisst
        </span>
      </Link>

      <div className="flex items-center gap-6">
        {user ? (
          <>
            <Link 
              to="/dashboard" 
              className={`flex items-center gap-1.5 text-sm font-medium hover:text-accentCyan transition-colors duration-200 ${
                location.pathname === '/dashboard' ? 'text-accentCyan' : 'text-gray-300'
              }`}
            >
              <LayoutDashboard className="h-4 w-4" />
              Dashboard
            </Link>
            <div className="h-4 w-[1px] bg-white/10"></div>
            <div className="flex items-center gap-3">
              <div className="flex flex-col text-right hidden sm:flex">
                <span className="text-xs font-semibold text-gray-200">{user.name}</span>
                <span className="text-[10px] text-gray-400 font-mono">{user.targetRole}</span>
              </div>
              <button 
                onClick={handleLogout}
                className="flex items-center justify-center p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-red-500/10 hover:border-red-500/30 text-gray-400 hover:text-red-400 transition-all duration-200"
                title="Sign Out"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </>
        ) : (
          <>
            <Link to="/login" className="text-sm font-semibold text-gray-300 hover:text-white transition-colors duration-200">
              Sign In
            </Link>
            <Link 
              to="/register" 
              className="relative group overflow-hidden px-4 py-2 rounded-xl text-sm font-semibold text-white bg-accentBlue transition-all duration-300 hover:glow-blue"
            >
              <span className="relative z-10 flex items-center gap-1">
                Get Started
                <Sparkles className="h-3.5 w-3.5" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-accentBlue to-accentCyan opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
