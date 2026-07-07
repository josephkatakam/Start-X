'use client';

import React from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { AuthProvider } from '../../lib/AuthContext';
import { Shield } from 'lucide-react';

export default function Privacy() {
  return (
    <AuthProvider>
      <div className="flex min-h-screen flex-col bg-[#f8fafc] text-[#0f172a] dark:bg-[#090d16] dark:text-[#f8fafc] transition-colors duration-300">
        <Navbar />

        <div className="flex-grow max-w-3xl w-full mx-auto px-4 py-12 space-y-6">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="text-primary" size={28} />
            <h1 className="font-poppins text-3xl font-extrabold tracking-tight">Privacy Policy</h1>
          </div>
          
          <p className="text-xs text-slate-400">Last updated: July 8th, 2026</p>

          <div className="space-y-6 text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-light">
            <section className="space-y-2">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">1. Scope & Consent</h2>
              <p>
                Start X provides platform systems connecting startup founders, angel backers, accelerators, and advisors. By registering an account and listing pitch deck files, you consent to data collection frameworks outlined here.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">2. Data We Process</h2>
              <p>
                We capture personal details (full name, email, role preferences), profile details (location, website links, social handles), and startup pitch records (problem summaries, target check limits, and milestone statuses). If you connect calendar integrations, we process availability durations.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">3. Security Frameworks</h2>
              <p>
                We employ industry-standard encryption standards to secure session tokens. Cloudinary uploads are stored securely, and database queries undergo compliance filtering.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">4. Contacts & Inquiries</h2>
              <p>
                For GDPR data deletion inquiries, contact our data officers at <a href="mailto:vineethgaming015@gmail.com" className="text-primary font-semibold hover:underline">vineethgaming015@gmail.com</a>.
              </p>
            </section>
          </div>
        </div>

        <Footer />
      </div>
    </AuthProvider>
  );
}
