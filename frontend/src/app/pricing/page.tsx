'use client';

import React from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { AuthProvider } from '../../lib/AuthContext';
import { Check, ShieldCheck, Zap, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function Pricing() {
  const freeFeatures = [
    'Unlimited Startup Profile Listings',
    'Real-time Messaging & File Sharing',
    'Integrated Calendar Scheduling & Google Sync',
    '10 monthly AI Pitch Score evaluations',
    'Full access to legal SAFE templates & guides',
    'RSVP to global hackathons and pitch webinars',
    'Access to community forums & ecosystem Q&A'
  ];

  return (
    <AuthProvider>
      <div className="flex min-h-screen flex-col bg-[#f8fafc] text-[#0f172a] dark:bg-[#090d16] dark:text-[#f8fafc] transition-colors duration-300">
        <Navbar />

        <div className="flex-grow max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
          {/* Header */}
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-1 bg-primary/10 text-primary dark:bg-secondary/10 dark:text-secondary rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider">
              <Sparkles size={12} className="animate-pulse" />
              <span>Platform Launch Promotion</span>
            </div>
            <h1 className="font-poppins text-4xl font-extrabold tracking-tight sm:text-5xl">
              Simple, Transparent <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Pricing</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Start X connects early-stage founders with investors, mentors, and resources. Our platform pricing is built to scale with your venture.
            </p>
          </div>

          {/* Pricing Card Wrapper */}
          <div className="flex justify-center">
            <div className="max-w-md w-full rounded-3xl border border-primary/30 dark:border-secondary/30 bg-gradient-to-b from-white to-slate-50/50 dark:from-[#0f172a] dark:to-[#0a1122] p-8 shadow-xl relative hover-card overflow-hidden">
              {/* Corner accent glow */}
              <div className="absolute -top-12 -right-12 h-24 w-24 rounded-full bg-secondary/20 blur-xl" />
              
              <div className="space-y-4">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h3 className="font-poppins font-bold text-lg text-slate-900 dark:text-white">Start X Ecosystem</h3>
                    <p className="text-[10px] text-slate-405 mt-1 font-semibold uppercase tracking-wider text-primary dark:text-secondary">Ecosystem Tier</p>
                  </div>
                  <span className="rounded-full bg-secondary/15 text-secondary text-[8px] font-extrabold px-2 py-0.5 uppercase tracking-wider animate-pulse">Active</span>
                </div>

                <div className="flex items-baseline gap-1 py-4 border-y border-slate-100 dark:border-slate-800">
                  <span className="font-poppins text-4xl font-extrabold text-slate-950 dark:text-white">Free</span>
                  <span className="text-xs text-slate-400 font-semibold">for now</span>
                </div>

                <div className="space-y-3.5 pt-2">
                  <span className="font-bold text-[10px] uppercase text-slate-450 tracking-wider block">What is included:</span>
                  <ul className="space-y-2.5">
                    {freeFeatures.map((feat, idx) => (
                      <li key={idx} className="flex gap-2.5 items-start text-xs font-light text-slate-600 dark:text-slate-405">
                        <Check size={14} className="text-accent shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6">
                  <Link
                    href="/auth?mode=signup"
                    className="w-full text-center block rounded-xl bg-primary py-3 text-xs font-semibold text-white hover:bg-primary-hover shadow-md hover:scale-[1.02] transition-all"
                  >
                    Get Started Free
                  </Link>
                </div>

                <p className="text-[9px] text-slate-400 text-center font-light leading-normal">No credit card verification required. Upgrade paths will be configured as features scale.</p>
              </div>
            </div>
          </div>

          {/* Guarantee banner */}
          <div className="max-w-2xl mx-auto rounded-2xl bg-white dark:bg-[#0f172a]/40 border border-slate-200 dark:border-slate-800 p-4.5 flex gap-3.5 items-center text-xs text-slate-500 dark:text-slate-400 leading-normal font-light">
            <ShieldCheck size={24} className="text-accent shrink-0" />
            <p>
              **Ecosystem Guarantee:** Start X does not capture brokerage cuts or advisor placement fees. All connections and legal SAFE documents downloads are completely free.
            </p>
          </div>
        </div>

        <Footer />
      </div>
    </AuthProvider>
  );
}
