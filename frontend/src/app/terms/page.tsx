'use client';

import React from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { AuthProvider } from '../../lib/AuthContext';
import { Scale } from 'lucide-react';

export default function Terms() {
  return (
    <AuthProvider>
      <div className="flex min-h-screen flex-col bg-[#f8fafc] text-[#0f172a] dark:bg-[#090d16] dark:text-[#f8fafc] transition-colors duration-300">
        <Navbar />

        <div className="flex-grow max-w-3xl w-full mx-auto px-4 py-12 space-y-6">
          <div className="flex items-center gap-2 mb-4">
            <Scale className="text-primary" size={28} />
            <h1 className="font-poppins text-3xl font-extrabold tracking-tight">Terms & Conditions</h1>
          </div>
          
          <p className="text-xs text-slate-400">Last updated: July 8th, 2026</p>

          <div className="space-y-6 text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-light">
            <section className="space-y-2">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">1. Platform Service</h2>
              <p>
                Start X acts solely as an interactive match directory facilitating connection vectors. We do not operate as registered broker-dealers or investment advisors. All pitch transactions and term sheets are executed privately by users.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">2. User Representations</h2>
              <p>
                Founders listing pitch decks warrant that all details, target valuations, and milestone tracker completions are precise. Investors represent that any scheduled meeting advisory proposals comply with regional investment standards.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">3. Platform Conduct & Moderation</h2>
              <p>
                Administrators reserve the right to review pitch deck listings and temporarily suspend profiles violating platform guidelines. Comments containing abusive text on forums will be moderatd instantly.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">4. Contacts & Inquiries</h2>
              <p>
                For terms inquiries or licensing questions, message our support desk at <a href="mailto:vineethgaming015@gmail.com" className="text-primary font-semibold hover:underline">vineethgaming015@gmail.com</a>.
              </p>
            </section>
          </div>
        </div>

        <Footer />
      </div>
    </AuthProvider>
  );
}
