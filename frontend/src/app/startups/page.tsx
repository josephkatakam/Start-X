'use client';

import React from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { AuthProvider } from '../../lib/AuthContext';
import { MOCK_STARTUPS } from '../../lib/api';
import Link from 'next/link';
import { Zap, ThumbsUp, ArrowRight, Award } from 'lucide-react';

export default function Startups() {
  return (
    <AuthProvider>
      <div className="flex min-h-screen flex-col bg-[#f8fafc] text-[#0f172a] dark:bg-[#090d16] dark:text-[#f8fafc] transition-colors duration-300">
        <Navbar />
        
        {/* Hero Section */}
        <section className="relative overflow-hidden py-16 lg:py-20">
          <div className="absolute top-1/4 left-1/2 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/20 blur-3xl dark:bg-primary/10" />
          <div className="mx-auto max-w-4xl px-4 text-center space-y-4">
            <h1 className="font-poppins text-4xl font-extrabold tracking-tight sm:text-5xl">
              Startup <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Directory</span>
            </h1>
            <p className="mx-auto mt-2 max-w-2xl text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Browse early-stage pitches, active pre-seed rounds, and leaderboard statistics.
            </p>
            <div className="pt-2">
              <Link
                href="/discover"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-xs font-semibold text-white hover:bg-primary-hover shadow-md hover:scale-[1.03] transition-all"
              >
                <span>Launch Full Search & AI Filters</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>

        {/* Featured Startups Grid */}
        <section className="flex-grow max-w-6xl w-full mx-auto px-4 pb-20 space-y-12">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Award className="text-secondary" />
              <h2 className="font-poppins text-xl font-bold">Trending Startup Pitch Decks</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {MOCK_STARTUPS.map((s) => (
                <div
                  key={s.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-5 shadow-sm hover-card flex flex-col justify-between"
                >
                  <div>
                    <div className="flex justify-between items-start gap-2">
                      <h3 className="font-poppins text-xs font-bold text-slate-900 dark:text-white truncate">
                        {s.name}
                      </h3>
                      <span className="rounded bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 text-[8px] font-bold text-slate-600 dark:text-slate-400 uppercase">
                        {s.stage}
                      </span>
                    </div>
                    <p className="text-[9px] text-slate-400 mt-1">{s.industry} • {s.location}</p>
                    <p className="text-xs text-slate-500 mt-3 line-clamp-3 leading-relaxed font-light">
                      {s.problemStatement}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-slate-100 dark:border-slate-800/80 pt-4 flex items-center justify-between text-[10px]">
                    <div className="flex items-center gap-1.5 text-slate-400">
                      <ThumbsUp size={12} />
                      <span>{s.likesCount} Likes</span>
                    </div>
                    <span className="font-bold text-slate-800 dark:text-slate-200">
                      ${s.fundingRequired.toLocaleString()} Target
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Stats Ticker */}
          <div className="rounded-3xl bg-slate-50 dark:bg-[#0b101c] border border-slate-100 dark:border-slate-800 p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            <div>
              <p className="text-2xl font-bold font-poppins text-slate-950 dark:text-white">$48.6M</p>
              <p className="text-[10px] text-slate-400 mt-0.5 uppercase font-semibold">Total Secured</p>
            </div>
            <div>
              <p className="text-2xl font-bold font-poppins text-slate-955 dark:text-white">12.4K</p>
              <p className="text-[10px] text-slate-400 mt-0.5 uppercase font-semibold">Like Submissions</p>
            </div>
            <div>
              <p className="text-2xl font-bold font-poppins text-slate-955 dark:text-white">99.4%</p>
              <p className="text-[10px] text-slate-400 mt-0.5 uppercase font-semibold">AI Pitch Evaluations</p>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </AuthProvider>
  );
}
