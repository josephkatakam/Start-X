'use client';

import React, { useState } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { AuthProvider } from '../../lib/AuthContext';
import { MOCK_EVENTS, MOCK_RESOURCES } from '../../lib/api';
import { Calendar, FileText, ArrowRight, Download, Clock, MapPin, CheckSquare, ShieldCheck } from 'lucide-react';

function ResourcesContent() {
  const [tab, setTab] = useState<'TEMPLATES' | 'EVENTS'>('TEMPLATES');
  
  // Custom RSVP records list
  const [rsvpRecords, setRsvpRecords] = useState<string[]>([]);
  const [downloadMsg, setDownloadMsg] = useState('');

  const handleRSVP = (eventId: string) => {
    if (rsvpRecords.includes(eventId)) {
      setRsvpRecords(rsvpRecords.filter((id) => id !== eventId));
    } else {
      setRsvpRecords([...rsvpRecords, eventId]);
    }
  };

  const triggerDownload = (title: string) => {
    setDownloadMsg(`Downloading template "${title}"... check local browser download queue.`);
    setTimeout(() => setDownloadMsg(''), 4000);
  };

  return (
    <div className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="font-poppins text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Resources & Events Hub
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Access legal safe valuation cap document templates, read builder blogs, and RSVP to networking events.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 dark:border-slate-800 gap-6 text-sm font-semibold">
        <button
          onClick={() => setTab('TEMPLATES')}
          className={`pb-3.5 relative transition-all ${
            tab === 'TEMPLATES'
              ? 'text-primary dark:text-secondary border-b-2 border-primary dark:border-secondary'
              : 'text-slate-400 hover:text-slate-700'
          }`}
        >
          Guides & SAFE Templates
        </button>
        <button
          onClick={() => setTab('EVENTS')}
          className={`pb-3.5 relative transition-all ${
            tab === 'EVENTS'
              ? 'text-primary dark:text-secondary border-b-2 border-primary dark:border-secondary'
              : 'text-slate-400 hover:text-slate-700'
          }`}
        >
          Startup Events & RSVPs
        </button>
      </div>

      {downloadMsg && (
        <div className="rounded-xl border border-accent/20 bg-accent/15 px-4 py-3 text-xs text-accent font-semibold">
          {downloadMsg}
        </div>
      )}

      {/* Content body */}
      {tab === 'TEMPLATES' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Guides column */}
          <div className="space-y-6">
            <h3 className="text-sm font-bold font-poppins uppercase tracking-wider text-slate-400">Startup Builder Guides</h3>
            <div className="space-y-4">
              {MOCK_RESOURCES.filter(r => r.category === 'GUIDE').map((res) => (
                <div key={res.id} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-5 shadow-sm space-y-3">
                  <h4 className="text-xs font-bold font-poppins">{res.title}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-light">{res.description}</p>
                  <button
                    onClick={() => triggerDownload(res.title)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary dark:text-secondary hover:underline"
                  >
                    <span>Read Full Guide</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Legal SAFE columns */}
          <div className="space-y-6">
            <h3 className="text-sm font-bold font-poppins uppercase tracking-wider text-slate-400">Legal Agreement Templates</h3>
            <div className="space-y-4">
              {MOCK_RESOURCES.filter(r => r.category === 'LEGAL').map((res) => (
                <div key={res.id} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-5 shadow-sm space-y-3">
                  <div className="flex gap-2.5 items-start">
                    <FileText size={18} className="text-primary shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold font-poppins leading-snug">{res.title}</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed font-light">{res.description}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => triggerDownload(res.title)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 px-3.5 py-2 text-xs font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 transition-all text-slate-700 dark:text-slate-300"
                  >
                    <Download size={12} />
                    <span>Download SAFE Template (PDF)</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'EVENTS' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="md:col-span-2 space-y-6">
            <h3 className="text-sm font-bold font-poppins uppercase tracking-wider text-slate-400">Upcoming Startup Webinars & Hackathons</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {MOCK_EVENTS.map((event) => {
                const isRsvped = rsvpRecords.includes(event.id);
                return (
                  <div
                    key={event.id}
                    className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-5 shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <h4 className="text-xs font-bold leading-tight font-poppins">{event.title}</h4>
                        <span className="rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[8px] font-bold text-slate-500 dark:text-slate-400 uppercase shrink-0">
                          {event.type}
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-500 mt-2 leading-relaxed font-light">{event.description}</p>

                      <div className="mt-4 border-t border-slate-100 dark:border-slate-800/80 pt-3 space-y-1.5 text-[10px] text-slate-400">
                        <p className="flex items-center gap-1.5">
                          <Clock size={12} />
                          <span>{new Date(event.date).toLocaleString()}</span>
                        </p>
                        <p className="flex items-center gap-1.5">
                          <MapPin size={12} />
                          <span>{event.location}</span>
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 flex justify-between items-center gap-4">
                      {event.link && (
                        <a
                          href={event.link}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[10px] text-primary hover:underline font-semibold"
                        >
                          Event Link
                        </a>
                      )}
                      <button
                        onClick={() => handleRSVP(event.id)}
                        className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all border ${
                          isRsvped
                            ? 'bg-accent/10 border-accent/25 text-accent font-semibold flex items-center gap-1'
                            : 'bg-primary text-white border-primary hover:bg-primary-hover shadow-sm hover:scale-[1.02]'
                        }`}
                      >
                        {isRsvped && <ShieldCheck size={12} />}
                        <span>{isRsvped ? 'RSVP Confirmed' : 'RSVP Event'}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Resources() {
  return (
    <AuthProvider>
      <div className="flex min-h-screen flex-col bg-[#f8fafc] text-[#0f172a] dark:bg-[#090d16] dark:text-[#f8fafc] transition-colors duration-300">
        <Navbar />
        <ResourcesContent />
        <Footer />
      </div>
    </AuthProvider>
  );
}
