'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { AuthProvider } from '../lib/AuthContext';
import { ArrowRight, Play, Rocket, ShieldCheck, Zap, Heart, CheckCircle2, ChevronDown, Award } from 'lucide-react';

export default function Home() {
  return (
    <AuthProvider>
      <div className="flex min-h-screen flex-col bg-[#f8fafc] text-[#0f172a] dark:bg-[#090d16] dark:text-[#f8fafc] transition-colors duration-300">
        <Navbar />

        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 lg:py-28">
          {/* Accent Glow Backdrops */}
          <div className="absolute top-1/4 left-1/2 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/20 blur-3xl dark:bg-primary/10" />
          <div className="absolute top-1/3 left-1/4 -z-10 h-64 w-64 rounded-full bg-secondary/20 blur-3xl dark:bg-secondary/10" />

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            {/* Tagline pill */}
            <div className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary dark:bg-secondary/10 dark:text-secondary mb-8 border border-primary/20 dark:border-secondary/20 animate-pulse">
              <Rocket size={12} />
              <span>Version 1.0 Launching Globally</span>
            </div>

            {/* Main Heading */}
            <h1 className="font-poppins text-5xl font-extrabold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl leading-none">
              <span className="block text-slate-900 dark:text-white">Connect. Build.</span>
              <span className="block bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent pb-3">
                Fund. Grow.
              </span>
            </h1>

            {/* Subheading */}
            <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg md:text-xl text-slate-500 dark:text-slate-400 leading-relaxed font-light">
              Start X connects passionate startup founders with entrepreneurs, investors, and mentors to transform ideas into successful businesses. Find backing, schedule advisory chats, and scale your network.
            </p>

            {/* Actions */}
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link
                href="/auth?mode=signup"
                className="flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-white shadow-lg hover:bg-primary-hover shadow-primary/20 hover:scale-[1.03] transition-all"
              >
                <span>Join Start X Now</span>
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/discover"
                className="flex items-center gap-2 rounded-xl bg-white border border-slate-200 px-6 py-3.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:bg-slate-900/60 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800 transition-all hover:scale-[1.03]"
              >
                <Zap size={14} className="text-secondary" />
                <span>Explore Startups</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Statistics Ticker */}
        <section className="border-y border-slate-200/80 bg-white/60 dark:border-slate-800/80 dark:bg-[#0b101d]/60 backdrop-blur-sm py-12 transition-colors duration-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <p className="text-3xl font-extrabold text-slate-900 dark:text-white font-poppins">1,240+</p>
                <p className="mt-1 text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Active Startups</p>
              </div>
              <div>
                <p className="text-3xl font-extrabold text-slate-900 dark:text-white font-poppins">380+</p>
                <p className="mt-1 text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Verified Investors</p>
              </div>
              <div>
                <p className="text-3xl font-extrabold text-slate-900 dark:text-white font-poppins">540+</p>
                <p className="mt-1 text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Expert Mentors</p>
              </div>
              <div>
                <p className="text-3xl font-extrabold text-slate-900 dark:text-white font-poppins">$48.6M</p>
                <p className="mt-1 text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Funding Secured</p>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-poppins text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                How it Works
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm text-slate-500 dark:text-slate-400">
                Start X streamlines your growth lifecycle in four simple, highly integrated steps.
              </p>
            </div>

            <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-4">
              {/* Step 1 */}
              <div className="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-6 hover-card">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary dark:bg-primary/20">
                  <span className="font-bold font-poppins">1</span>
                </div>
                <h3 className="mt-4 font-poppins font-semibold text-base">Setup Profile</h3>
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Register as a founder, investor, or mentor. Pitch your business model or outline check size preferences.
                </p>
              </div>

              {/* Step 2 */}
              <div className="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-6 hover-card">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/10 text-secondary dark:bg-secondary/20">
                  <span className="font-bold font-poppins">2</span>
                </div>
                <h3 className="mt-4 font-poppins font-semibold text-base">AI Evaluation</h3>
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Get structural feedback, pitch readiness scores, and smart recommendations matched automatically.
                </p>
              </div>

              {/* Step 3 */}
              <div className="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-6 hover-card">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent dark:bg-accent/20">
                  <span className="font-bold font-poppins">3</span>
                </div>
                <h3 className="mt-4 font-poppins font-semibold text-base">Schedule & Connect</h3>
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Book calendar slots directly via the integrated scheduler. Chat in real-time and review SAFE term sheets.
                </p>
              </div>

              {/* Step 4 */}
              <div className="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-6 hover-card">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500 dark:bg-amber-500/20">
                  <span className="font-bold font-poppins">4</span>
                </div>
                <h3 className="mt-4 font-poppins font-semibold text-base">Fund & Scale</h3>
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Execute equity shares transfers, complete funding milestones, and access global accelerator circles.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="bg-slate-50 dark:bg-[#0b101c] py-20 lg:py-24 border-y border-slate-100 dark:border-slate-800/40 transition-colors duration-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-poppins text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                Loved by Global Builders
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm text-slate-500 dark:text-slate-400">
                See how startup founders, angel investors, and accelerators scale using Start X.
              </p>
            </div>

            <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
              {/* Card 1 */}
              <div className="rounded-2xl bg-white dark:bg-[#0f172a] p-8 border border-slate-100 dark:border-slate-800/80 hover-card">
                <p className="text-xs text-slate-500 dark:text-slate-400 italic leading-relaxed">
                  "Start X helped us close our $500K Seed funding. We matched with Sofia Martinez within 2 weeks of listing our EEG neuro-automation profile. The platform scheduling tool works beautifully."
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-xs">SC</div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">Sarah Chen</h4>
                    <p className="text-[10px] text-slate-400">CEO, NeuroFlow</p>
                  </div>
                </div>
              </div>

              {/* Card 2 */}
              <div className="rounded-2xl bg-white dark:bg-[#0f172a] p-8 border border-slate-100 dark:border-slate-800/80 hover-card">
                <p className="text-xs text-slate-500 dark:text-slate-400 italic leading-relaxed">
                  "As an angel investor, filtering through noise is extremely exhausting. Start X’s advanced filters and AI readiness evaluation saves me hours of initial review weekly. Recommended startups align with my target tickets."
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-secondary/20 flex items-center justify-center font-bold text-xs">SM</div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">Sofia Martinez</h4>
                    <p className="text-[10px] text-slate-400">Angel Investor & Advisor</p>
                  </div>
                </div>
              </div>

              {/* Card 3 */}
              <div className="rounded-2xl bg-white dark:bg-[#0f172a] p-8 border border-slate-100 dark:border-slate-800/80 hover-card">
                <p className="text-xs text-slate-500 dark:text-slate-400 italic leading-relaxed">
                  "Scaling a SaaS requires avoiding initial legal and regulatory validation roadblocks. The SAFE contract templates, pitch presentation checklist guides, and direct mentoring availability gave us quick validation."
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-accent/20 flex items-center justify-center font-bold text-xs">MV</div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">Marcus Vance</h4>
                    <p className="text-[10px] text-slate-400">Founder, PayBlock</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Accordion */}
        <FAQSection />

        <Footer />
      </div>
    </AuthProvider>
  );
}

// Client FAQ Component
function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const faqs = [
    { q: 'Is Start X free for founders and early-stage companies?', a: 'Yes! Start X is currently free to join and explore. Founders can list startup profiles, share deck materials, access legal SAFE agreements, and request advice at zero cost.' },
    { q: 'How does the AI Readiness Score evaluation calculate metrics?', a: 'Our AI model evaluates your listed problem statement, solution coverage, competitor mapping, and current funding traction status. It generates customized improvements to help you optimize investor pitches.' },
    { q: 'How are meetings scheduled and hosted on Start X?', a: 'Start X has a built-in calendar scheduler. When an investor or mentor requests a session, the other party receives an email and in-app alert. Upon acceptance, a mock workspace meeting video URL is automatically registered.' },
    { q: 'How is user validation and platform moderation handled?', a: 'Start X administrators verify startup registrations and profile information to maintain network quality. Founders must submit contact information and verified social handles to ensure safety.' }
  ];

  const toggle = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-20 lg:py-24 max-w-3xl mx-auto px-4 w-full">
      <div className="text-center mb-12">
        <h2 className="font-poppins text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Frequently Asked Questions
        </h2>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, i) => {
          const isOpen = activeIndex === i;
          return (
            <div
              key={i}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] overflow-hidden transition-all duration-200"
            >
              <button
                onClick={() => toggle(i)}
                className="flex w-full items-center justify-between p-5 text-left text-sm font-semibold text-slate-900 dark:text-white"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  size={16}
                  className={`text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {isOpen && (
                <div className="border-t border-slate-100 dark:border-slate-800 p-5 text-xs text-slate-500 dark:text-slate-400 leading-relaxed bg-slate-50/50 dark:bg-[#0b101c]/50">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
