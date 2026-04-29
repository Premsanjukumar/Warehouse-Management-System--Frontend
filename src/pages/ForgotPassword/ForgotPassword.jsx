import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, ArrowLeft, ChevronRight, CheckCircle2, AlertCircle, Loader2, KeyRound, Lock, Eye, EyeOff } from 'lucide-react';
import WmsLogo from '../../components/WmsLogo';
import warehouseBg from '../../assets/images/Gemini_Generated_Image_nb8ofonb8ofonb8o.png';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    setError('');

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (data.success) {
        setIsSubmitted(true);
      } else {
        setError(data.message || 'Failed to send OTP. Please try again.');
        if (data.dev_otp) console.log('Dev OTP:', data.dev_otp);
      }
    } catch (err) {
      setError('Connection error. Please ensure the backend server is running.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = async (e) => {
    e.preventDefault();
    if (!otp || !newPassword || !confirmPassword) {
      setError('Please fill in all fields.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp, newPassword }),
      });

      const data = await response.json();

      if (data.success) {
        setIsSuccess(true);
      } else {
        setError(data.message || 'Failed to reset password. Please check your OTP.');
      }
    } catch (err) {
      setError('Connection error. Please ensure the backend server is running.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-screen flex bg-white font-sans overflow-hidden">

      {/* Left side: Form Area - 45% width */}
      <div className="w-full lg:w-[45%] flex flex-col px-8 sm:px-16 md:px-24 xl:px-32 relative">

        {/* Logo area */}
        <div className="pt-12 flex items-center">
          <WmsLogo size={38} className="mr-3" />
          <span className="text-xl font-bold text-slate-900 tracking-tight">Warehouse Management System</span>
        </div>

        {/* Main Content container - vertically centered */}
        <div className="flex-1 flex flex-col justify-center max-w-[400px] w-full mx-auto mt-[-5vh]">

          {/* Back link */}
          <div className="mb-8">
            <Link
              to="/login"
              className="group flex items-center text-[14px] font-bold text-slate-400 hover:text-indigo-600 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" strokeWidth={2.5} />
              Back to Login
            </Link>
          </div>

          {!isSubmitted && !isSuccess && (
            <>
              <h1 className="text-[32px] font-extrabold text-slate-900 tracking-tight mb-2">
                Reset Password
              </h1>
              <p className="text-slate-500 mb-10 text-[15px]">
                We'll help you get back in.
              </p>

              {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-xl flex items-start animate-in shake duration-300">
                  <AlertCircle className="w-5 h-5 text-red-500 mr-3 shrink-0 mt-0.5" />
                  <p className="text-red-600 text-sm font-medium">{error}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Email Field */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Registered Email
                  </label>
                  <div className="relative flex items-center">
                    <div className="absolute left-4 text-slate-400">
                      <Mail className="w-5 h-5 stroke-[1.5]" />
                    </div>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#f8fafc] border border-slate-200 rounded-xl py-3.5 pl-12 pr-4 text-slate-700 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors text-sm"
                      placeholder="Registered Email"
                      required
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full flex items-center justify-center py-4 px-4 bg-[#0f172a] hover:bg-[#1e293b] text-white rounded-xl transition-all duration-200 group shadow-lg shadow-slate-900/20 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <>
                        <span className="font-semibold text-[15px]">Send OTP</span>
                        <ChevronRight className="w-4 h-4 ml-2 opacity-70 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </>
          )}

          {isSubmitted && !isSuccess && (
            <div className="animate-in fade-in duration-500">
              <h1 className="text-[32px] font-extrabold text-slate-900 tracking-tight mb-2">
                Verify OTP
              </h1>
              <p className="text-slate-500 mb-10 text-[15px]">
                We've sent a 6-digit code to <span className="font-bold text-slate-900">{email}</span>.
              </p>

              {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-xl flex items-start animate-in shake duration-300">
                  <AlertCircle className="w-5 h-5 text-red-500 mr-3 shrink-0 mt-0.5" />
                  <p className="text-red-600 text-sm font-medium">{error}</p>
                </div>
              )}

              <form onSubmit={handleReset} className="space-y-6">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                    6-Digit OTP
                  </label>
                  <div className="relative flex items-center">
                    <div className="absolute left-4 text-slate-400">
                      <KeyRound className="w-5 h-5 stroke-[1.5]" />
                    </div>
                    <input
                      type="text"
                      maxLength={6}
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/[^0-9]/g, ''))}
                      className="w-full bg-[#f8fafc] border border-slate-200 rounded-xl py-3.5 pl-12 pr-4 text-slate-700 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors text-sm tracking-[0.5em] font-mono"
                      placeholder="••••••"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                    New Password
                  </label>
                  <div className="relative flex items-center">
                    <div className="absolute left-4 text-slate-400">
                      <Lock className="w-5 h-5 stroke-[1.5]" />
                    </div>
                    <input
                      type={showNewPassword ? 'text' : 'password'}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full bg-[#f8fafc] border border-slate-200 rounded-xl py-3.5 pl-12 pr-12 text-slate-700 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors text-sm"
                      placeholder="Enter new password"
                      required
                      minLength={6}
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                      className="absolute right-4 text-slate-400 hover:text-indigo-600 transition-colors"
                    >
                      {showNewPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Confirm Password
                  </label>
                  <div className="relative flex items-center">
                    <div className="absolute left-4 text-slate-400">
                      <Lock className="w-5 h-5 stroke-[1.5]" />
                    </div>
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full bg-[#f8fafc] border border-slate-200 rounded-xl py-3.5 pl-12 pr-12 text-slate-700 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors text-sm"
                      placeholder="Confirm new password"
                      required
                      minLength={6}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-4 text-slate-400 hover:text-indigo-600 transition-colors"
                    >
                      {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full flex items-center justify-center py-4 px-4 bg-[#0f172a] hover:bg-[#1e293b] text-white rounded-xl transition-all duration-200 group shadow-lg shadow-slate-900/20 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <>
                        <span className="font-semibold text-[15px]">Reset Password</span>
                        <ChevronRight className="w-4 h-4 ml-2 opacity-70 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          )}

          {isSuccess && (
            <div className="animate-in fade-in zoom-in duration-500 text-center">
              <div className="w-20 h-20 bg-emerald-50 rounded-3xl flex items-center justify-center text-emerald-500 mx-auto mb-8">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h1 className="text-[32px] font-extrabold text-slate-900 tracking-tight mb-3">Password Reset!</h1>
              <p className="text-slate-500 mb-10 text-[15px] leading-relaxed">
                Your password has been successfully reset. You can now log in with your new credentials.
              </p>
              <button
                onClick={() => navigate('/login')}
                className="w-full py-4 bg-[#0f172a] text-white rounded-xl font-bold text-[15px] hover:bg-[#1e293b] transition-all shadow-lg shadow-slate-900/20"
              >
                Return to Login
              </button>
            </div>
          )}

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

export default ForgotPassword;
