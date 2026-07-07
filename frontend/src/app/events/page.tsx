'use client';

import React, { useState } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { AuthProvider } from '../../lib/AuthContext';
import { MOCK_EVENTS } from '../../lib/api';
import { Calendar, Clock, MapPin, Search, CheckSquare, Compass, ShieldCheck } from 'lucide-react';

export default function Events() {
  const [events, setEvents] = useState(MOCK_EVENTS);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('ALL');
  
  // RSVP trackers
  const [rsvpedList, setRsvpedList] = useState<string[]>([]);

  const filtered = events.filter((e) => {
    const matchesSearch = e.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
      e.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === 'ALL' || e.type === selectedType;
    return matchesSearch && matchesType;
  });

  const handleRSVP = (eventId: string) => {
    if (rsvpedList.includes(eventId)) {
      setRsvpedList(rsvpedList.filter(id => id !== eventId));
    } else {
      setRsvpedList([...rsvpedList, eventId]);
    }
  };

  return (
    <AuthProvider>
      <div className="flex min-h-screen flex-col bg-[#f8fafc] text-[#0f172a] dark:bg-[#090d16] dark:text-[#f8fafc] transition-colors duration-300">
        <Navbar />

        <div className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="font-poppins text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
              <Calendar className="text-primary" />
              <span>Ecosystem Events</span>
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Participate in global pitch competitions, developer hackathons, and cohort sales webinars.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Filters */}
            <div>
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-5 space-y-4 text-xs">
                <h3 className="font-bold uppercase tracking-wider text-slate-400">Search & Filters</h3>
                
                <div className="relative">
                  <Search className="absolute left-3 top-2.5 text-slate-400" size={14} />
                  <input
                    type="text"
                    placeholder="Search events..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2 pl-9 pr-3 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-semibold mb-1.5">Event Type</label>
                  <div className="flex flex-wrap gap-1.5">
                    {['ALL', 'PITCH_DAY', 'HACKATHON', 'WEBINAR'].map((t) => (
                      <button
                        key={t}
                        onClick={() => setSelectedType(t)}
                        className={`rounded-lg px-2.5 py-1 text-[10px] font-semibold border transition-all ${
                          selectedType === t
                            ? 'bg-primary text-white border-primary shadow-sm'
                            : 'border-slate-200 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* List */}
            <div className="lg:col-span-3 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filtered.map((e) => {
                  const isRsvped = rsvpedList.includes(e.id);
                  return (
                    <div key={e.id} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-5 shadow-sm hover-card flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start gap-2">
                          <h3 className="font-poppins text-xs font-bold text-slate-900 dark:text-white leading-tight">
                            {e.title}
                          </h3>
                          <span className="rounded bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 text-[8px] font-bold text-slate-500 uppercase tracking-wider shrink-0">
                            {e.type}
                          </span>
                        </div>
                        <p className="text-[10px] text-slate-550 dark:text-slate-400 mt-2 font-light leading-relaxed">{e.description}</p>
                        
                        <div className="mt-4 border-t border-slate-100 dark:border-slate-800/80 pt-3 space-y-1.5 text-[9px] text-slate-400">
                          <div className="flex items-center gap-1.5">
                            <Clock size={12} />
                            <span>{new Date(e.date).toLocaleString()}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <MapPin size={12} />
                            <span>{e.location}</span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-5 border-t border-slate-100 dark:border-slate-800/80 pt-4 flex items-center justify-between">
                        {e.link ? (
                          <a
                            href={e.link}
                            target="_blank"
                            rel="noreferrer"
                            className="text-[10px] text-primary hover:underline font-semibold"
                          >
                            Access Session URL
                          </a>
                        ) : (
                          <span className="text-[9px] text-slate-400 italic">Virtual link pending</span>
                        )}
                        <button
                          onClick={() => handleRSVP(e.id)}
                          className={`rounded-xl px-3.5 py-1.5 text-[10px] font-semibold transition-all border ${
                            isRsvped
                              ? 'bg-accent/10 border-accent/25 text-accent flex items-center gap-1 font-bold'
                              : 'bg-primary text-white border-primary hover:bg-primary-hover shadow-sm'
                          }`}
                        >
                          {isRsvped && <ShieldCheck size={10} />}
                          <span>{isRsvped ? 'Registered' : 'RSVP Event'}</span>
                        </button>
                      </div>
                    </div>
                  );
                })}

                {filtered.length === 0 && (
                  <div className="md:col-span-2 text-center py-12 text-slate-500 text-xs font-semibold">
                    No upcoming events matched your criteria.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </AuthProvider>
  );
}
