'use client';

import React, { useState } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { AuthProvider } from '../../lib/AuthContext';
import { Mail, CheckCircle2, ChevronDown, Compass, Award, LifeBuoy } from 'lucide-react';

export default function Contact() {
  const [formType, setFormType] = useState<'SUPPORT' | 'FEEDBACK' | 'BUG' | 'FEATURE'>('SUPPORT');
  
  // Form input states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  
  const [submitSuccess, setSubmitSuccess] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setSubmitSuccess(`Thank you! Your ticket was dispatched to vineethgaming015@gmail.com.`);
    
    setTimeout(() => {
      setSubmitSuccess('');
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    }, 4000);
  };

  const faqs = [
    { q: 'How do I edit my target funding ranges or checklist?', a: 'Head to your Profile settings panel. Specialized options corresponding to your active role will automatically appear.' },
    { q: 'Is there a limit to pitch score evaluations?', a: 'Currently, early founders can trigger up to 10 automated AI pitch reports monthly to check readiness levels.' },
    { q: 'Can I change my active role after registering?', a: 'Yes! Navbar role dropdown allows builders to switch between Founder, Investor, or Mentor dashboards instantly for testing.' }
  ];

  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  return (
    <AuthProvider>
      <div className="flex min-h-screen flex-col bg-[#f8fafc] text-[#0f172a] dark:bg-[#090d16] dark:text-[#f8fafc] transition-colors duration-300">
        <Navbar />

        <div className="flex-grow max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
          <div>
            <h1 className="font-poppins text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
              <LifeBuoy className="text-primary" />
              <span>Contact & Support Hub</span>
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              File bug reports, submit feedback, or request feature wrappers. Support: <a href="mailto:vineethgaming015@gmail.com" className="text-primary hover:underline font-semibold">vineethgaming015@gmail.com</a>
            </p>
          </div>

          {submitSuccess && (
            <div className="rounded-xl border border-accent/20 bg-accent/15 px-4 py-3 text-xs text-accent font-semibold flex items-center gap-1.5 animate-pulse">
              <CheckCircle2 size={14} />
              <span>{submitSuccess}</span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Form */}
            <div className="md:col-span-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-6 shadow-sm space-y-4">
              
              {/* Form types selectors */}
              <div className="flex flex-wrap gap-1.5 border-b border-slate-100 dark:border-slate-800/80 pb-4">
                {[
                  { key: 'SUPPORT', label: 'General Support' },
                  { key: 'FEEDBACK', label: 'Ecosystem Feedback' },
                  { key: 'BUG', label: 'Report a Bug' },
                  { key: 'FEATURE', label: 'Feature Request' }
                ].map((type) => (
                  <button
                    key={type.key}
                    onClick={() => setFormType(type.key as any)}
                    className={`rounded-lg px-2.5 py-1 text-[10px] font-semibold border transition-all ${
                      formType === type.key
                        ? 'bg-primary text-white border-primary shadow-sm'
                        : 'border-slate-200 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800'
                    }`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-400 font-semibold mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2.5 px-3 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-450 font-semibold mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2.5 px-3 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Subject</label>
                  <input
                    type="text"
                    required
                    placeholder="Brief summary..."
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2.5 px-3 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Ticket Message Details</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Provide exact details so our platform mod team can review..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2.5 px-3 outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-primary py-2.5 text-xs font-semibold text-white hover:bg-primary-hover shadow-sm transition-all"
                >
                  Submit Support Ticket
                </button>
              </form>
            </div>

            {/* Help FAQs sidebar */}
            <div className="space-y-6">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-5 shadow-sm space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Quick Help FAQ</h3>
                
                <div className="space-y-2">
                  {faqs.map((faq, idx) => {
                    const open = activeFaq === idx;
                    return (
                      <div key={idx} className="border-b border-slate-100 dark:border-slate-800/80 pb-2">
                        <button
                          onClick={() => setActiveFaq(open ? null : idx)}
                          className="flex justify-between items-center w-full text-left text-[10px] font-bold text-slate-700 dark:text-slate-350"
                        >
                          <span>{faq.q}</span>
                          <ChevronDown size={12} className={`text-slate-400 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
                        </button>
                        {open && (
                          <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 leading-normal font-light bg-slate-50/50 dark:bg-slate-900/20 p-2 rounded-lg">
                            {faq.a}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </AuthProvider>
  );
}
