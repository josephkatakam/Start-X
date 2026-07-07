'use client';

import React from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { AuthProvider } from '../../lib/AuthContext';
import { Users, Award, Shield, Compass, Landmark } from 'lucide-react';

export default function About() {
  const values = [
    { icon: <Users className="text-primary" size={24} />, title: 'Radical Collaboration', desc: 'Connecting early builders directly with institutional angels, seasoned mentors, and talent pools to scale fast.' },
    { icon: <Award className="text-secondary" size={24} />, title: 'High Caliber Quality', desc: 'Moderated profile reviews and verified startup listings to filter through noise and emphasize genuine proposals.' },
    { icon: <Shield className="text-accent" size={24} />, title: 'Legal Clarity & Safety', desc: 'Pre-vetted legal agreement templates and standard SAFE documents to remove contract overhead and friction.' }
  ];

  const profiles = [
    { role: 'Founders & Builders', desc: 'Create a startup pitch, upload valuation term sheets and pitch decks, and trace active funding milestones.', icon: <Compass size={32} className="text-primary" /> },
    { role: 'Investors & Angels', desc: 'Evaluate startup readiness scores, search by industry, write investment notes, and schedule meetings directly.', icon: <Landmark size={32} className="text-secondary" /> },
    { role: 'Advisors & Mentors', desc: 'Engage with target cohorts, share advisory notes, host virtual meetups, and rate pitch proposals.', icon: <Users size={32} className="text-accent" /> }
  ];

  return (
    <AuthProvider>
      <div className="flex min-h-screen flex-col bg-[#f8fafc] text-[#0f172a] dark:bg-[#090d16] dark:text-[#f8fafc] transition-colors duration-300">
        <Navbar />
        
        {/* Hero Section */}
        <section className="relative overflow-hidden py-16 lg:py-20">
          <div className="absolute top-1/4 left-1/2 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/25 blur-3xl dark:bg-primary/10" />
          <div className="mx-auto max-w-4xl px-4 text-center">
            <h1 className="font-poppins text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              About <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Start X</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed font-light">
              We believe great startup ideas are globally distributed, but access to funding, networks, and legal guides is highly centralized. Start X builds the decentralized infrastructure connecting founders directly with resources.
            </p>
          </div>
        </section>

        {/* Impact Ticker */}
        <section className="border-y border-slate-200/80 bg-white/60 dark:border-slate-800/80 dark:bg-[#0b101d]/60 backdrop-blur-sm py-10">
          <div className="mx-auto max-w-7xl px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <h3 className="text-2xl font-bold font-poppins text-slate-900 dark:text-white">$48.6M</h3>
                <p className="text-[10px] uppercase text-slate-400 mt-1 font-semibold">Volume Transacted</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold font-poppins text-slate-900 dark:text-white">1,240+</h3>
                <p className="text-[10px] uppercase text-slate-400 mt-1 font-semibold">Active Startups</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold font-poppins text-slate-900 dark:text-white">380+</h3>
                <p className="text-[10px] uppercase text-slate-400 mt-1 font-semibold">Verified Investors</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold font-poppins text-slate-900 dark:text-white">540+</h3>
                <p className="text-[10px] uppercase text-slate-400 mt-1 font-semibold">Expert Advisors</p>
              </div>
            </div>
          </div>
        </section>

        {/* Roles demographic */}
        <section className="py-16 max-w-6xl mx-auto px-4 w-full">
          <div className="text-center mb-12">
            <h2 className="font-poppins text-2xl font-bold">Bridging the Startup Lifecycle</h2>
            <p className="text-xs text-slate-500 mt-2">Start X offers tailormade features built specifically for active roles.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {profiles.map((p, idx) => (
              <div key={idx} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-6 hover-card">
                <div className="h-12 w-12 rounded-xl bg-slate-50 dark:bg-slate-800/80 flex items-center justify-center mb-4">
                  {p.icon}
                </div>
                <h3 className="font-poppins font-bold text-sm text-slate-900 dark:text-white">{p.role}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed font-light">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Core Values */}
        <section className="py-16 bg-slate-50 dark:bg-[#0b101c] border-t border-slate-100 dark:border-slate-800/40">
          <div className="max-w-5xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-poppins text-2xl font-bold">Our Core Principles</h2>
            </div>
            <div className="space-y-8">
              {values.map((v, idx) => (
                <div key={idx} className="flex gap-4 items-start rounded-2xl bg-white dark:bg-[#0f172a] p-6 border border-slate-200/50 dark:border-slate-800">
                  <div className="rounded-lg p-2.5 bg-slate-50 dark:bg-slate-800 shrink-0">
                    {v.icon}
                  </div>
                  <div>
                    <h4 className="font-poppins font-bold text-xs leading-none text-slate-955 dark:text-white">{v.title}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed font-light">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </AuthProvider>
  );
}
