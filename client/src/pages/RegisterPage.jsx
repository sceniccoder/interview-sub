import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { User, Mail, Lock, BookOpen, Briefcase, UserPlus, AlertCircle } from 'lucide-react';

const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [college, setCollege] = useState('');
  const [targetRole, setTargetRole] = useState('Software Engineer');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!name || !email || !password || !college || !targetRole) {
      setError('Please fill in all fields.');
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      setLoading(false);
      return;
    }

    try {
      const res = await register({
        name,
        email,
        password,
        college,
        targetRole,
      });

      if (res.success) {
        navigate('/dashboard');
      } else {
        setError(res.message || 'Registration failed. Try using another email.');
      }
    } catch (err) {
      setError('An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-height-screen pt-32 pb-16 px-6 flex justify-center items-center">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-lg p-8 sm:p-10 rounded-3xl glass-panel glow-blue"
      >
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Create Account
          </h2>
          <p className="text-gray-400 text-sm mt-2">
            Configure your target domain to begin simulator sessions.
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-center gap-3">
            <AlertCircle className="h-5 w-5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Full Name */}
          <div className="flex flex-col gap-1.5 sm:col-span-2">
            <label className="text-xs uppercase font-mono text-gray-400 tracking-wider">Full Name</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
              <input
                type="text"
                required
                className="w-full bg-black/35 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-accentBlue focus:ring-1 focus:ring-accentBlue transition-all duration-200"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          </div>

          {/* Email */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs uppercase font-mono text-gray-400 tracking-wider">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
              <input
                type="email"
                required
                className="w-full bg-black/35 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-accentBlue focus:ring-1 focus:ring-accentBlue transition-all duration-200"
                placeholder="john@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          {/* Password */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs uppercase font-mono text-gray-400 tracking-wider">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
              <input
                type="password"
                required
                className="w-full bg-black/35 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-accentBlue focus:ring-1 focus:ring-accentBlue transition-all duration-200"
                placeholder="Min 6 chars"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          {/* College */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs uppercase font-mono text-gray-400 tracking-wider">College / University</label>
            <div className="relative">
              <BookOpen className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
              <input
                type="text"
                required
                className="w-full bg-black/35 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-accentBlue focus:ring-1 focus:ring-accentBlue transition-all duration-200"
                placeholder="University Name"
                value={college}
                onChange={(e) => setCollege(e.target.value)}
              />
            </div>
          </div>

          {/* Target Role */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs uppercase font-mono text-gray-400 tracking-wider">Target Position</label>
            <div className="relative">
              <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
              <select
                className="w-full bg-black/35 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-sm text-white focus:outline-none focus:border-accentBlue focus:ring-1 focus:ring-accentBlue appearance-none transition-all duration-200"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
              >
                <option value="Software Engineer" className="bg-darkBg">Software Engineer</option>
                <option value="Frontend Developer" className="bg-darkBg">Frontend Developer</option>
                <option value="Backend Developer" className="bg-darkBg">Backend Developer</option>
                <option value="Product Manager" className="bg-darkBg">Product Manager</option>
                <option value="Data Scientist" className="bg-darkBg">Data Scientist</option>
              </select>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 mt-4 px-6 py-3.5 rounded-xl bg-accentBlue text-white font-semibold hover:glow-blue disabled:opacity-50 disabled:pointer-events-none transition-all duration-300 sm:col-span-2"
          >
            {loading ? 'Creating Account...' : 'Create Account'}
            {!loading && <UserPlus className="h-4 w-4" />}
          </button>
        </form>

        <p className="text-xs text-center text-gray-400 mt-8">
          Already have an account?{' '}
          <Link to="/login" className="text-accentCyan hover:underline">
            Sign in
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default RegisterPage;
