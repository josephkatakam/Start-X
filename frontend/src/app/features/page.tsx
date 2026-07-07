'use client';

import React, { useState } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { AuthProvider } from '../../lib/AuthContext';
import { Compass, Landmark, Users, Briefcase, Zap, Cpu, Calendar, ShieldAlert } from 'lucide-react';

export default function Features() {
  const [activeTab, setActiveTab] = useState<'FOUNDER' | 'INVESTOR' | 'MENTOR' | 'ENTREPRENEUR'>('FOUNDER');

  const tabOptions = [
    { key: 'FOUNDER', label: 'For Founders', icon: <Briefcase size={16} /> },
    { key: 'INVESTOR', label: 'For Investors', icon: <Landmark size={16} /> },
    { key: 'MENTOR', label: 'For Mentors', icon: <Users size={16} /> },
    { key: 'ENTREPRENEUR', label: 'For Entrepreneurs', icon: <Compass size={16} /> }
  ];

  const featuresList = {
    FOUNDER: [
      { icon: <Cpu className="text-primary" />, title: 'AI Pitch Score Card', desc: 'Retrieve instant funding readiness suggestions and risk assessments for your business proposal.' },
      { icon: <Calendar className="text-secondary" />, title: 'Integrated Scheduler', desc: 'Sync availability slots directly onto the calendar to schedule chat calls with VCs and mentors.' },
      { icon: <Zap className="text-accent" />, title: 'Funding Milestones Tracker', desc: 'Track funding target progress dynamically and display finished proof-of-concept timelines.' }
    ],
    INVESTOR: [
      { icon: <Cpu className="text-primary" />, title: 'AI Recommendations Engine', desc: 'Automatically match with early pitches according to check size and sector focus.' },
      { icon: <Landmark className="text-secondary" />, title: 'Portfolio Management', desc: 'Write confidential investment logs and track capitalization tables across verified startups.' },
      { icon: <Calendar className="text-accent" />, title: 'Direct Calendly Schedulers', desc: 'Book direct face-to-face meetings and join video chat wrappers instantly.' }
    ],
    MENTOR: [
      { icon: <Users className="text-primary" />, title: 'Cohort Advisories', desc: 'Accept sessions requested by founders, trace project checklists, and share mentoring notes.' },
      { icon: <Zap className="text-secondary" />, title: 'Resource Upload Hub', desc: 'Publish business planning samples, legal checklists, and deck architectures for founders.' },
      { icon: <ShieldAlert className="text-accent" />, title: 'Founders Review System', desc: 'Submit constructive scores for startup milestones and provide validation checklists.' }
    ],
    ENTREPRENEUR: [
      { icon: <Briefcase className="text-primary" />, title: 'Founders Talent Networks', desc: 'Discover pre-revenue teams hiring early co-founders, CTOs, or marketing advisors.' },
      { icon: <Users className="text-secondary" />, title: 'Team Collaboration Hubs', desc: 'Collaborate on open hackathons, pitch challenges, or early project repositories.' },
      { icon: <Zap className="text-accent" />, title: 'Shared Opportunities Feed', desc: 'Exchange regional accelerator insights, partner codes, and developer networks.' }
    ]
  };

  return (
    <AuthProvider>
      <div className="flex min-h-screen flex-col bg-[#f8fafc] text-[#0f172a] dark:bg-[#090d16] dark:text-[#f8fafc] transition-colors duration-300">
        <Navbar />
        
        {/* Header */}
        <section className="relative overflow-hidden py-16 lg:py-20 text-center">
          <div className="absolute top-1/4 left-1/2 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-secondary/25 blur-3xl dark:bg-secondary/10" />
          <div className="mx-auto max-w-4xl px-4">
            <h1 className="font-poppins text-4xl font-extrabold tracking-tight sm:text-5xl">
              Platform <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Capabilities</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Start X offers a robust and secure tool suite engineered to facilitate early fundraising and acceleration.
            </p>
          </div>
        </section>

        {/* Dynamic Tabs */}
        <section className="flex-grow max-w-5xl w-full mx-auto px-4 pb-20 space-y-8">
          <div className="flex flex-wrap justify-center border-b border-slate-200 dark:border-slate-800 gap-2 sm:gap-6 text-sm font-semibold">
            {tabOptions.map((opt) => {
              const active = activeTab === opt.key;
              return (
                <button
                  key={opt.key}
                  onClick={() => setActiveTab(opt.key as any)}
                  className={`pb-3 flex items-center gap-1.5 border-b-2 transition-all ${
                    active
                      ? 'border-primary text-primary dark:border-secondary dark:text-secondary'
                      : 'border-transparent text-slate-400 hover:text-slate-700'
                  }`}
                >
                  {opt.icon}
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuresList[activeTab].map((f, idx) => (
              <div key={idx} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-6 shadow-sm hover-card space-y-4">
                <div className="h-10 w-10 rounded-xl bg-slate-50 dark:bg-slate-800/80 flex items-center justify-center">
                  {f.icon}
                </div>
                <h3 className="font-poppins font-bold text-sm text-slate-900 dark:text-white">{f.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-light">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <Footer />
      </div>
    </AuthProvider>
  );
}
