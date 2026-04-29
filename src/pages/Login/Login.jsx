import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ChevronRight, AlertCircle } from 'lucide-react';
import WmsLogo from '../../components/WmsLogo';
import { useUser } from '../../context/UserContext';
import warehouseBg from '../../assets/images/Gemini_Generated_Image_nb8ofonb8ofonb8o.png';

const Login = () => {
  const navigate = useNavigate();
  const { login, currentUser } = useUser();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // If already logged in, redirect to dashboard
  useEffect(() => {
    if (currentUser) {
      navigate('/dashboard');
    }
  }, [currentUser, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Artificial delay for premium feel
    setTimeout(async () => {
      const result = await login(email, password);

      if (result.success) {
        navigate('/dashboard');
      } else {
        setError(result.message);
        setIsLoading(false);
      }
    }, 800);
  };

  return (
    <div className="h-screen flex bg-white font-sans overflow-hidden">

      {/* Left side: Form Area - 45% width */}
      <div className="w-full lg:w-[45%] flex flex-col px-8 sm:px-16 md:px-24 xl:px-32 relative bg-white">

        {/* Logo area */}
        <div className="pt-12 flex items-center">
          <WmsLogo size={38} className="mr-3" />
          <span className="text-xl font-bold text-slate-900 tracking-tight">Warehouse Management System</span>
        </div>

        {/* Main Content container - vertically centered */}
        <div className="flex-1 flex flex-col justify-center max-w-[420px] w-full mx-auto mt-[-5vh]">
          {/* Welcome Text */}
          <div className="mb-10">
            <h1 className="text-[36px] font-black text-[#0f172a] tracking-tight leading-tight mb-3">
              Welcome Back
            </h1>
            <p className="text-[#64748b] text-[16px] font-medium leading-relaxed">
              Please enter your details to sign in.
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-8 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-start animate-in shake duration-300">
              <AlertCircle className="w-5 h-5 text-red-500 mr-3 shrink-0 mt-0.5" />
              <p className="text-red-600 text-sm font-bold leading-tight">{error}</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-7">
            <div className="space-y-2.5">
              <label className="block text-[11px] font-bold text-[#94a3b8] uppercase tracking-[0.15em] ml-1">
                Email Address
              </label>
              <div className="relative flex items-center">
                <Mail className="absolute left-4 w-5 h-5 text-[#cbd5e1]" strokeWidth={1.5} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#f8fafc] border border-slate-100 rounded-[18px] py-4.5 pl-12 pr-4 text-[15px] font-medium text-slate-900 placeholder:text-slate-300 focus:outline-none focus:ring-4 focus:ring-indigo-500/5 focus:border-[#5046e5] transition-all"
                  placeholder="name@company.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between px-1">
                <label className="block text-[11px] font-bold text-[#94a3b8] uppercase tracking-[0.15em]">
                  Password
                </label>
                <Link to="/forgot-password" size="sm" className="text-[12px] font-bold text-[#5046e5] hover:text-[#4338ca] transition-colors">
                  Forgot?
                </Link>
              </div>
              <div className="relative flex items-center">
                <Lock className="absolute left-4 w-5 h-5 text-[#cbd5e1]" strokeWidth={1.5} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#f8fafc] border border-slate-100 rounded-[18px] py-4.5 pl-12 pr-12 text-[15px] font-medium text-slate-900 placeholder:text-slate-300 focus:outline-none focus:ring-4 focus:ring-indigo-500/5 focus:border-[#5046e5] transition-all"
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 text-slate-300 hover:text-[#5046e5] transition-colors p-1"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="group relative w-full flex items-center justify-center py-4.5 bg-[#0f172a] text-white rounded-[18px] font-bold text-[16px] hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/10 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>
                    Sign In to System
                    <ChevronRight className="ml-2 w-5 h-5 opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Right side: Illustration Area - 55% width */}
      <div className="hidden lg:flex lg:w-[55%] bg-white relative border-l border-slate-100 items-center justify-center p-6">
        <img
          src={warehouseBg}
          alt="Warehouse Management Illustration"
          className="w-full h-auto max-w-[92%] object-contain animate-in fade-in slide-in-from-right-8 duration-1000"
        />
      </div>
    </div>
  );
};

export default Login;
