import React, { useState } from 'react';
import { X, User, Lock, Mail, Shield, CheckCircle, AlertCircle, LogOut, LayoutDashboard } from 'lucide-react';
import { loginUser, registerUser, logoutUser } from '../lib/supabase';

export default function AuthModal({ 
  isOpen, 
  onClose, 
  currentUser, 
  userRole, 
  onAuthSuccess, 
  onOpenAdmin 
}) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setLoading(true);

    try {
      if (isLogin) {
        const result = await loginUser(email, password);
        setSuccessMsg(
          result.role === 'admin' 
            ? 'Welcome Administrator! Admin Panel unlocked.' 
            : 'Successfully signed in!'
        );
        onAuthSuccess(result.user, result.role);
        setTimeout(() => {
          onClose();
          if (result.role === 'admin') {
            onOpenAdmin();
          }
        }, 1200);
      } else {
        const result = await registerUser(email, password);
        setSuccessMsg('Account created successfully! Check your email to confirm or sign in.');
        onAuthSuccess(result.user, result.role);
        setTimeout(() => {
          onClose();
        }, 1500);
      }
    } catch (err) {
      setErrorMsg(err.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await logoutUser();
    onAuthSuccess(null, 'user');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
      <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl border border-[#D9D1C1]">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-[#E8E2D5] bg-[#FAF8F5]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#FAF2E6] text-[#B77A43] flex items-center justify-center font-bold">
              <User className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-[#202522]">
                {currentUser ? 'My Account' : (isLogin ? 'Sign In' : 'Create Account')}
              </h3>
              <p className="text-[11px] text-[#7A7265]">
                {currentUser ? 'TimberPlanStudio Member Profile' : 'Access your plans and account'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-600 flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* If user is already logged in */}
        {currentUser ? (
          <div className="p-6 space-y-5 text-xs text-[#292721]">
            <div className="p-4 bg-[#FAF8F5] rounded-xl border border-[#E8E2D5] space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#7A7265]">Signed in as:</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                  userRole === 'admin' 
                    ? 'bg-amber-100 text-amber-900 border border-amber-300' 
                    : 'bg-neutral-100 text-neutral-700'
                }`}>
                  {userRole === 'admin' ? '⭐ Administrator' : 'Customer'}
                </span>
              </div>
              <p className="font-extrabold text-sm text-[#202522]">{currentUser.email}</p>
            </div>

            {userRole === 'admin' && (
              <div className="p-4 bg-[#FAF2E6] rounded-xl border border-[#EADBCA] space-y-2">
                <p className="font-bold text-xs text-[#73522C] flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-[#B77A43]" />
                  <span>Administrator Privileges Verified</span>
                </p>
                <p className="text-[11px] text-[#8A673E]">
                  Your role is confirmed as admin. You have full access to add plans, categories, and manage store links.
                </p>
                <button
                  onClick={() => {
                    onClose();
                    onOpenAdmin();
                  }}
                  className="w-full py-2.5 bg-[#B77A43] hover:bg-[#9E6330] text-white font-bold rounded-lg flex items-center justify-center gap-2 mt-2 transition-all shadow-sm"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span>Open Admin Dashboard</span>
                </button>
              </div>
            )}

            <button
              onClick={handleLogout}
              className="w-full py-2.5 bg-neutral-100 hover:bg-red-50 hover:text-red-700 text-neutral-700 font-bold rounded-lg flex items-center justify-center gap-2 transition-colors border border-neutral-200"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        ) : (
          /* Login / Register Form */
          <div className="p-6 space-y-5">
            
            {/* Tabs */}
            <div className="flex border-b border-[#E8E2D5] text-xs font-bold">
              <button
                type="button"
                onClick={() => { setIsLogin(true); setErrorMsg(''); setSuccessMsg(''); }}
                className={`flex-1 pb-3 text-center transition-colors ${
                  isLogin ? 'border-b-2 border-[#B77A43] text-[#B77A43]' : 'text-neutral-400 hover:text-neutral-700'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => { setIsLogin(false); setErrorMsg(''); setSuccessMsg(''); }}
                className={`flex-1 pb-3 text-center transition-colors ${
                  !isLogin ? 'border-b-2 border-[#B77A43] text-[#B77A43]' : 'text-neutral-400 hover:text-neutral-700'
                }`}
              >
                Create Account
              </button>
            </div>

            {errorMsg && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-xs flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                <span>{errorMsg}</span>
              </div>
            )}

            {successMsg && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg text-xs flex items-start gap-2">
                <CheckCircle className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
                <span>{successMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-[#202522] mb-1">Email Address</label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full pl-9 pr-3 py-2.5 bg-[#FAF8F5] rounded-lg border border-[#D9D1C1] focus:outline-none focus:ring-1 focus:ring-[#B77A43] text-[#292721]"
                  />
                  <Mail className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#202522] mb-1">Password</label>
                <div className="relative">
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-3 py-2.5 bg-[#FAF8F5] rounded-lg border border-[#D9D1C1] focus:outline-none focus:ring-1 focus:ring-[#B77A43] text-[#292721]"
                  />
                  <Lock className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-[#B77A43] hover:bg-[#9E6330] text-white font-bold rounded-lg shadow-sm transition-all flex items-center justify-center gap-2 active:scale-95 disabled:opacity-60"
              >
                <span>{loading ? (isLogin ? 'Signing In...' : 'Creating Account...') : (isLogin ? 'Sign In' : 'Create Free Account')}</span>
              </button>
            </form>

            <div className="text-[11px] text-[#7A7265] text-center">
              {isLogin ? (
                <p>
                  Don't have an account?{' '}
                  <button onClick={() => setIsLogin(false)} className="text-[#B77A43] font-bold hover:underline">
                    Sign up
                  </button>
                </p>
              ) : (
                <p>
                  Already have an account?{' '}
                  <button onClick={() => setIsLogin(true)} className="text-[#B77A43] font-bold hover:underline">
                    Sign in
                  </button>
                </p>
              )}
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
