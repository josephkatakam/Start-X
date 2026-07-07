'use client';

import React, { useState } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { AuthProvider } from '../../lib/AuthContext';
import { MOCK_INVESTORS } from '../../lib/api';
import { Search, Filter, Mail, Calendar, MessageSquare, Landmark } from 'lucide-react';

export default function Investors() {
  const [investors, setInvestors] = useState(MOCK_INVESTORS);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStage, setSelectedStage] = useState('ALL');
  
  // Meeting scheduling modal states
  const [bookingInvestor, setBookingInvestor] = useState<any>(null);
  const [meetingTitle, setMeetingTitle] = useState('');
  const [meetingDate, setMeetingDate] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState('');

  const filtered = investors.filter((i) => {
    const matchesSearch = i.fullName.toLowerCase().includes(searchTerm.toLowerCase()) || 
      i.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStage = selectedStage === 'ALL' || i.stage === selectedStage;
    return matchesSearch && matchesStage;
  });

  const handleBookSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!meetingTitle || !meetingDate) return;

    setBookingSuccess(`Meeting request for "${meetingTitle}" sent successfully to ${bookingInvestor.fullName}.`);
    setTimeout(() => {
      setBookingSuccess('');
      setBookingInvestor(null);
      setMeetingTitle('');
      setMeetingDate('');
    }, 3000);
  };

  return (
    <AuthProvider>
      <div className="flex min-h-screen flex-col bg-[#f8fafc] text-[#0f172a] dark:bg-[#090d16] dark:text-[#f8fafc] transition-colors duration-300">
        <Navbar />

        <div className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="font-poppins text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
              <Landmark className="text-primary" />
              <span>Investor Directory</span>
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Connect with angel syndicates, venture capitalists, and incubator managers filtering by target tickets.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Filters Sidebar */}
            <div>
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-5 space-y-4 text-xs">
                <h3 className="font-bold uppercase tracking-wider text-slate-400">Search & Filters</h3>
                
                <div className="relative">
                  <Search className="absolute left-3 top-2.5 text-slate-400" size={14} />
                  <input
                    type="text"
                    placeholder="Search by name, company..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2 pl-9 pr-3 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-semibold mb-1.5">Investment Stage</label>
                  <div className="flex flex-wrap gap-1.5">
                    {['ALL', 'PRE_SEED', 'SEED', 'SERIES_A'].map((stage) => (
                      <button
                        key={stage}
                        onClick={() => setSelectedStage(stage)}
                        className={`rounded-lg px-2.5 py-1 text-[10px] font-semibold border transition-all ${
                          selectedStage === stage
                            ? 'bg-primary text-white border-primary shadow-sm'
                            : 'border-slate-200 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800'
                        }`}
                      >
                        {stage}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* List */}
            <div className="lg:col-span-3 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filtered.map((inv) => (
                  <div key={inv.id} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-5 shadow-sm hover-card flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <div>
                          <h3 className="font-poppins text-sm font-bold text-slate-900 dark:text-white">{inv.fullName}</h3>
                          <p className="text-[10px] text-slate-400 mt-0.5">{inv.title} at {inv.company}</p>
                        </div>
                        <span className="rounded bg-primary/10 text-primary dark:bg-primary/20 px-2 py-0.5 text-[8px] font-bold uppercase">
                          {inv.stage}
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-400 mt-2">Location: {inv.location}</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-3 font-light leading-relaxed">{inv.bio}</p>
                      
                      <div className="mt-4 flex flex-wrap gap-1">
                        {inv.industries.map((ind, idx) => (
                          <span key={idx} className="rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[8px] font-semibold text-slate-500 uppercase">
                            {ind}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 border-t border-slate-100 dark:border-slate-800/80 pt-4 flex items-center justify-between">
                      <span className="text-[10px] text-slate-500 font-semibold">
                        Ticket: ${inv.minTicket.toLocaleString()} - ${inv.maxTicket.toLocaleString()}
                      </span>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setBookingInvestor(inv)}
                          className="rounded-lg p-2 bg-primary/10 text-primary dark:bg-primary/25 hover:bg-primary/20 hover:scale-[1.03] transition-all"
                          title="Schedule Meeting"
                        >
                          <Calendar size={12} />
                        </button>
                        <a
                          href={`/messages?contact=${inv.fullName}`}
                          className="rounded-lg p-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 hover:scale-[1.03] transition-all text-slate-600 dark:text-slate-300"
                          title="Chat"
                        >
                          <MessageSquare size={12} />
                        </a>
                      </div>
                    </div>
                  </div>
                ))}

                {filtered.length === 0 && (
                  <div className="md:col-span-2 text-center py-12 text-slate-500 text-xs font-semibold">
                    No investors matched your filters.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Booking Modal */}
        {bookingInvestor && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
            <div className="w-full max-w-md bg-white dark:bg-[#0f172a] rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-2xl space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-poppins text-sm font-bold">Request Session with {bookingInvestor.fullName}</h3>
                <button onClick={() => setBookingInvestor(null)} className="text-xs text-slate-400 hover:text-slate-800">Close</button>
              </div>

              {bookingSuccess && (
                <div className="rounded-xl border border-accent/20 bg-accent/15 px-4 py-3 text-[10px] text-accent font-semibold">
                  {bookingSuccess}
                </div>
              )}

              <form onSubmit={handleBookSession} className="space-y-4 text-xs">
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Session Topic / Title</label>
                  <input
                    type="text"
                    required
                    placeholder="NeuroFlow Seed Pitch review"
                    value={meetingTitle}
                    onChange={(e) => setMeetingTitle(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2.5 px-3 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Target Date & Time</label>
                  <input
                    type="datetime-local"
                    required
                    value={meetingDate}
                    onChange={(e) => setMeetingDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2.5 px-3 outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-primary py-2.5 text-xs font-semibold text-white hover:bg-primary-hover shadow-sm transition-all"
                >
                  Send Advisory Proposal
                </button>
              </form>
            </div>
          </div>
        )}

        <Footer />
      </div>
    </AuthProvider>
  );
}
