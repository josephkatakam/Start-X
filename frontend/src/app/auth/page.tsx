'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth, UserRole } from '../../lib/AuthContext';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { Mail, Lock, User, Briefcase, Chrome, Github, ShieldAlert } from 'lucide-react';

function AuthForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, login, register, socialLogin } = useAuth();

  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState<UserRole>('FOUNDER');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Sync mode parameter from URL query
  useEffect(() => {
    const mode = searchParams.get('mode');
    if (mode === 'signup') {
      setIsLogin(false);
    } else {
      setIsLogin(true);
    }
  }, [searchParams]);

  // If user is already logged in, redirect to dashboard
  useEffect(() => {
    if (user) {
      router.push('/dashboard');
    }
  }, [user, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);

    try {
      if (isLogin) {
        await login(email, password);
      } else {
        await register(email, fullName, role);
      }
      router.push('/dashboard');
    } catch (err: any) {
      setErrorMsg(err.message || 'Authentication failed. Please verify credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSocialLogin = async (provider: 'google' | 'github') => {
    setErrorMsg('');
    try {
      await socialLogin(provider);
      router.push('/dashboard');
    } catch (err: any) {
      setErrorMsg(err.message || 'Social login failed.');
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center py-16 px-4">
      <div className="w-full max-w-md bg-white dark:bg-[#0f172a] rounded-3xl border border-slate-200 dark:border-slate-800 p-8 shadow-xl">
        <div className="text-center mb-8">
          <h1 className="font-poppins text-2xl font-bold tracking-tight">
            {isLogin ? 'Sign In to Start X' : 'Create Your Account'}
          </h1>
          <p className="text-xs text-slate-500 mt-2">
            {isLogin ? 'Access your dashboard and start scaling' : 'Join a global network of founders and mentors'}
          </p>
        </div>

        {errorMsg && (
          <div className="mb-6 flex items-start gap-2.5 rounded-xl bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/60 p-4 text-xs text-red-600 dark:text-red-400">
            <ShieldAlert size={16} className="shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <>
              {/* Full Name */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3 text-slate-400" size={16} />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Sarah Chen"
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2.5 pl-10 pr-4 text-xs focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                  />
                </div>
              </div>

              {/* Role Selection */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5">Account Role</label>
                <div className="relative">
                  <Briefcase className="absolute left-3.5 top-3 text-slate-400" size={16} />
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value as UserRole)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] py-2.5 pl-10 pr-4 text-xs focus:border-primary outline-none transition-all"
                  >
                    <option value="FOUNDER">Founder (Has a Startup)</option>
                    <option value="ENTREPRENEUR">Entrepreneur (Wants to Join)</option>
                    <option value="INVESTOR">Investor (Wants to Fund)</option>
                    <option value="MENTOR">Mentor (Wants to Guide)</option>
                    <option value="INCUBATOR">Incubator / Accelerator</option>
                  </select>
                </div>
              </div>
            </>
          )}

          {/* Email Address */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1.5">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3 text-slate-400" size={16} />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="founder1@startx.com"
                className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2.5 pl-10 pr-4 text-xs focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-semibold text-slate-500">Password</label>
              {isLogin && (
                <span className="text-[10px] text-primary hover:underline cursor-pointer">Forgot Password?</span>
              )}
            </div>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3 text-slate-400" size={16} />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2.5 pl-10 pr-4 text-xs focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
              />
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-xl bg-primary py-3 text-xs font-semibold text-white shadow-md hover:bg-primary-hover shadow-primary/20 transition-all hover:scale-[1.01] mt-2 flex items-center justify-center gap-2"
          >
            {submitting ? 'Authenticating...' : isLogin ? 'Sign In' : 'Register Account'}
          </button>
        </form>

        {/* Quick Demo Assist */}
        <div className="mt-4 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl p-3 bg-slate-50/50 dark:bg-slate-900/30">
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1.5">Quick Demo Login Details</p>
          <div className="grid grid-cols-2 gap-1.5 text-[10px] text-slate-500">
            <span className="cursor-pointer hover:text-primary transition-colors" onClick={() => { setEmail('founder1@startx.com'); setPassword('password123'); setIsLogin(true); }}>⚡ Founder: founder1@startx.com</span>
            <span className="cursor-pointer hover:text-primary transition-colors" onClick={() => { setEmail('investor1@startx.com'); setPassword('password123'); setIsLogin(true); }}>⚡ Investor: investor1@startx.com</span>
            <span className="cursor-pointer hover:text-primary transition-colors" onClick={() => { setEmail('mentor1@startx.com'); setPassword('password123'); setIsLogin(true); }}>⚡ Mentor: mentor1@startx.com</span>
            <span className="cursor-pointer hover:text-primary transition-colors" onClick={() => { setEmail('admin@startx.com'); setPassword('password123'); setIsLogin(true); }}>⚡ Admin: admin@startx.com</span>
          </div>
        </div>

        {/* Separator */}
        <div className="relative flex py-4 items-center">
          <div className="flex-grow border-t border-slate-200 dark:border-slate-800" />
          <span className="flex-shrink mx-4 text-[10px] text-slate-400 uppercase tracking-widest font-bold">Or</span>
          <div className="flex-grow border-t border-slate-200 dark:border-slate-800" />
        </div>

        {/* Social Authentication */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => handleSocialLogin('google')}
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2.5 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
          >
            <Chrome size={14} className="text-red-500" />
            <span>Google</span>
          </button>
          <button
            onClick={() => handleSocialLogin('github')}
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2.5 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
          >
            <Github size={14} />
            <span>GitHub</span>
          </button>
        </div>

        {/* Form Toggle */}
        <div className="text-center mt-8 text-xs">
          <span className="text-slate-500">{isLogin ? "Don't have an account? " : 'Already registered? '}</span>
          <span
            onClick={() => setIsLogin(!isLogin)}
            className="text-primary dark:text-secondary font-semibold hover:underline cursor-pointer"
          >
            {isLogin ? 'Sign Up' : 'Sign In'}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Auth() {
  return (
    <AuthProvider>
      <div className="flex min-h-screen flex-col bg-[#f8fafc] text-[#0f172a] dark:bg-[#090d16] dark:text-[#f8fafc] transition-colors duration-300">
        <Navbar />
        <Suspense fallback={<div className="flex-grow flex items-center justify-center text-xs">Loading Auth Form...</div>}>
          <AuthForm />
        </Suspense>
        <Footer />
      </div>
    </AuthProvider>
  );
}
