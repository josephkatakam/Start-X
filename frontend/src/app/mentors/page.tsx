'use client';

import React, { useState } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { AuthProvider } from '../../lib/AuthContext';
import { MOCK_MENTORS } from '../../lib/api';
import { Search, Compass, Calendar, MessageSquare, Star, Award } from 'lucide-react';

export default function Mentors() {
  const [mentors, setMentors] = useState(MOCK_MENTORS);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedExpertise, setSelectedExpertise] = useState('ALL');

  // Booking states
  const [bookingMentor, setBookingMentor] = useState<any>(null);
  const [sessionTitle, setSessionTitle] = useState('');
  const [sessionDate, setSessionDate] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState('');

  // Rating feedback states
  const [ratingMentor, setRatingMentor] = useState<any>(null);
  const [ratingVal, setRatingVal] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState('');

  const filtered = mentors.filter((m) => {
    const matchesSearch = m.fullName.toLowerCase().includes(searchTerm.toLowerCase()) || 
      m.expertise.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesExpertise = selectedExpertise === 'ALL' || m.expertise.includes(selectedExpertise);
    return matchesSearch && matchesExpertise;
  });

  const handleBookSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sessionTitle || !sessionDate) return;

    setBookingSuccess(`Advisory session "${sessionTitle}" successfully requested for ${sessionDate}.`);
    setTimeout(() => {
      setBookingSuccess('');
      setBookingMentor(null);
      setSessionTitle('');
      setSessionDate('');
    }, 3000);
  };

  const handleRateMentor = (e: React.FormEvent) => {
    e.preventDefault();
    setReviewSuccess(`Thank you! Your ${ratingVal}-star rating and feedback was submitted.`);
    setTimeout(() => {
      setReviewSuccess('');
      setRatingMentor(null);
      setReviewText('');
    }, 2500);
  };

  return (
    <AuthProvider>
      <div className="flex min-h-screen flex-col bg-[#f8fafc] text-[#0f172a] dark:bg-[#090d16] dark:text-[#f8fafc] transition-colors duration-300">
        <Navbar />

        <div className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="font-poppins text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
              <Compass className="text-secondary" />
              <span>Advisors & Mentors</span>
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Connect with experienced startup builders, technical architects, and sales directors.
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
                    placeholder="Search by expertise, name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2 pl-9 pr-3 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-semibold mb-1.5">Expertise Focus</label>
                  <div className="flex flex-wrap gap-1.5">
                    {['ALL', 'Biotech', 'SaaS', 'FinTech', 'Sales'].map((exp) => (
                      <button
                        key={exp}
                        onClick={() => setSelectedExpertise(exp)}
                        className={`rounded-lg px-2.5 py-1 text-[10px] font-semibold border transition-all ${
                          selectedExpertise === exp
                            ? 'bg-secondary text-white border-secondary shadow-sm'
                            : 'border-slate-200 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800'
                        }`}
                      >
                        {exp}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Grid */}
            <div className="lg:col-span-3 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filtered.map((mentor) => (
                  <div key={mentor.id} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-5 shadow-sm hover-card flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <div>
                          <h3 className="font-poppins text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                            <span>{mentor.fullName}</span>
                            <span className="flex items-center gap-0.5 text-amber-500 text-[10px] font-semibold">
                              <Star size={10} className="fill-amber-500" />
                              <span>4.9</span>
                            </span>
                          </h3>
                          <p className="text-[10px] text-slate-400 mt-0.5">{mentor.title} at {mentor.company}</p>
                        </div>
                      </div>
                      <p className="text-[9px] text-slate-400 mt-2">Expertise: {mentor.expertise}</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-3 font-light leading-relaxed">{mentor.bio}</p>
                      
                      <div className="mt-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-850 p-3 text-[9px] text-slate-400">
                        <span className="font-bold text-slate-500 block mb-1">Availability:</span>
                        {mentor.availability}
                      </div>
                    </div>

                    <div className="mt-5 border-t border-slate-100 dark:border-slate-800/80 pt-4 flex items-center justify-between">
                      <button
                        onClick={() => setRatingMentor(mentor)}
                        className="text-[10px] text-slate-400 hover:text-amber-500 font-semibold transition-colors"
                      >
                        Write Review
                      </button>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setBookingMentor(mentor)}
                          className="rounded-lg p-2 bg-primary/10 text-primary dark:bg-primary/25 hover:bg-primary/20 hover:scale-[1.03] transition-all"
                          title="Book Call"
                        >
                          <Calendar size={12} />
                        </button>
                        <a
                          href={`/messages?contact=${mentor.fullName}`}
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
                    No advisors found matching selected filters.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Schedule Session Modal */}
        {bookingMentor && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
            <div className="w-full max-w-md bg-white dark:bg-[#0f172a] rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-2xl space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-poppins text-sm font-bold font-poppins">Request Session with {bookingMentor.fullName}</h3>
                <button onClick={() => setBookingMentor(null)} className="text-xs text-slate-400 hover:text-slate-800">Close</button>
              </div>

              {bookingSuccess && (
                <div className="rounded-xl border border-accent/20 bg-accent/15 px-4 py-3 text-[10px] text-accent font-semibold animate-pulse">
                  {bookingSuccess}
                </div>
              )}

              <form onSubmit={handleBookSession} className="space-y-4 text-xs">
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Session Topic / Description</label>
                  <input
                    type="text"
                    required
                    placeholder="BioVinci target binding affinity calculations review"
                    value={sessionTitle}
                    onChange={(e) => setSessionTitle(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2.5 px-3 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Target Date & Time</label>
                  <input
                    type="datetime-local"
                    required
                    value={sessionDate}
                    onChange={(e) => setSessionDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2.5 px-3 outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-primary py-2.5 text-xs font-semibold text-white hover:bg-primary-hover shadow-sm"
                >
                  Book Advisory Session
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Rating/Feedback Modal */}
        {ratingMentor && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
            <div className="w-full max-w-md bg-white dark:bg-[#0f172a] rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-2xl space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-poppins text-sm font-bold font-poppins">Write Review for {ratingMentor.fullName}</h3>
                <button onClick={() => setRatingMentor(null)} className="text-xs text-slate-400 hover:text-slate-800">Close</button>
              </div>

              {reviewSuccess && (
                <div className="rounded-xl border border-accent/20 bg-accent/15 px-4 py-3 text-[10px] text-accent font-semibold">
                  {reviewSuccess}
                </div>
              )}

              <form onSubmit={handleRateMentor} className="space-y-4 text-xs">
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Rating Stars</label>
                  <select
                    value={ratingVal}
                    onChange={(e) => setRatingVal(parseInt(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] py-2 px-3 outline-none"
                  >
                    <option value="5">⭐⭐⭐⭐⭐ (5/5)</option>
                    <option value="4">⭐⭐⭐⭐ (4/5)</option>
                    <option value="3">⭐⭐⭐ (3/5)</option>
                    <option value="2">⭐⭐ (2/5)</option>
                    <option value="1">⭐ (1/5)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Constructive Feedback / Comments</label>
                  <textarea
                    rows={3}
                    placeholder="Excellent advice on structuring our FDA pipeline."
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2 px-3 outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-primary py-2.5 text-xs font-semibold text-white hover:bg-primary-hover shadow-sm"
                >
                  Submit Mentor Rating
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
