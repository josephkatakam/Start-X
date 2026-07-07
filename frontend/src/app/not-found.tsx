'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Compass, AlertCircle } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-[#f8fafc] text-[#0f172a] dark:bg-[#090d16] dark:text-[#f8fafc] p-6 text-center transition-colors duration-300">
      
      {/* Background Backdrops */}
      <div className="absolute top-1/3 left-1/2 -z-10 h-64 w-64 -translate-x-1/2 rounded-full bg-primary/20 blur-3xl dark:bg-primary/10" />

      {/* Main glassmorphic wrapper */}
      <div className="max-w-md w-full rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-8 shadow-xl space-y-6">
        
        <div className="flex justify-center">
          <div className="h-16 w-16 rounded-2xl bg-red-500/10 text-red-500 flex items-center justify-center animate-bounce">
            <AlertCircle size={32} />
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="font-poppins text-4xl font-extrabold tracking-tight">404</h1>
          <h2 className="font-poppins text-base font-bold text-slate-800 dark:text-slate-100">Page / Venture Not Found</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-light">
            The resource, page, or startup profile you are searching for does not exist in the active Start X platform registry.
          </p>
        </div>

        <div className="flex flex-col gap-3 pt-2">
          <Link
            href="/dashboard"
            className="flex items-center justify-center gap-1.5 rounded-xl bg-primary py-3 text-xs font-semibold text-white hover:bg-primary-hover shadow-md hover:scale-[1.02] transition-all"
          >
            <Compass size={14} />
            <span>Go to Dashboard</span>
          </Link>
          <Link
            href="/"
            className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 py-3 text-xs font-semibold text-slate-700 dark:text-slate-350 hover:bg-slate-55 dark:hover:bg-slate-800 transition-all hover:scale-[1.02]"
          >
            <ArrowLeft size={14} />
            <span>Back to Homepage</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
