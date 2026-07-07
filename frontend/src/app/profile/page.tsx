'use client';

import React, { useState } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { AuthProvider, useAuth } from '../../lib/AuthContext';
import { User, Mail, ShieldAlert, Award, FileText, CheckCircle } from 'lucide-react';

export default function Profile() {
  return (
    <AuthProvider>
      <ProfileContent />
    </AuthProvider>
  );
}

function ProfileContent() {
  const { user, switchRole } = useAuth();
  
  // Settings form states
  const [fullName, setFullName] = useState(user?.fullName || 'Sarah Chen');
  const [bio, setBio] = useState(user?.profile?.bio || 'AI researcher and entrepreneur. Building the future of neural interfaces.');
  const [location, setLocation] = useState(user?.profile?.location || 'Boston, MA');
  const [website, setWebsite] = useState(user?.profile?.website || 'https://neuroflow.ai');
  const [linkedin, setLinkedin] = useState(user?.profile?.linkedin || 'https://linkedin.com/in/sarahchen');
  
  // Role specific states
  const [fundingReq, setFundingReq] = useState('500000');
  const [equity, setEquity] = useState('10');
  const [ticketMin, setTicketMin] = useState('100000');
  const [ticketMax, setTicketMax] = useState('500000');
  const [mentorExpertise, setMentorExpertise] = useState('Healthcare R&D');
  
  const [saveSuccess, setSaveSuccess] = useState('');

  if (!user) {
    return (
      <div className="flex min-h-screen flex-col bg-[#f8fafc] text-[#0f172a] dark:bg-[#090d16] dark:text-[#f8fafc] transition-colors duration-300">
        <Navbar />
        <div className="flex-grow flex items-center justify-center text-xs font-semibold">
          Authorize session registry...
        </div>
        <Footer />
      </div>
    );
  }

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setSaveSuccess('Ecosystem profile updated successfully!');
    setTimeout(() => setSaveSuccess(''), 3000);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#f8fafc] text-[#0f172a] dark:bg-[#090d16] dark:text-[#f8fafc] transition-colors duration-300">
      <Navbar />

      <div className="flex-grow max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div>
          <h1 className="font-poppins text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Ecosystem Profile Settings
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Configure your active role credentials, edit startup details, and set advisory ticket sizes.
          </p>
        </div>

        {saveSuccess && (
          <div className="rounded-xl border border-accent/20 bg-accent/15 px-4 py-3 text-xs text-accent font-semibold flex items-center gap-1.5 animate-pulse">
            <CheckCircle size={14} />
            <span>{saveSuccess}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Left panel card */}
          <div className="md:col-span-1 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-6 shadow-sm flex flex-col items-center text-center space-y-4">
            <div className="h-16 w-16 rounded-full bg-primary/20 dark:bg-secondary/20 flex items-center justify-center font-bold text-xl uppercase text-primary dark:text-secondary">
              {fullName.substring(0, 2)}
            </div>
            <div>
              <h3 className="font-poppins font-bold text-sm text-slate-950 dark:text-white">{fullName}</h3>
              <p className="text-[10px] text-slate-400 mt-0.5 font-semibold uppercase">{user.role}</p>
            </div>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-normal font-light">
              Joined ecosystem in July 2026. Account status: <span className="text-accent font-bold">Verified</span>
            </p>
            
            {/* Quick role switch test */}
            <div className="w-full border-t border-slate-100 dark:border-slate-800 pt-4 text-left space-y-2 text-[10px]">
              <span className="font-bold text-slate-400 block uppercase tracking-wider">Switch Testing Role</span>
              <div className="flex flex-wrap gap-1">
                {['FOUNDER', 'INVESTOR', 'MENTOR', 'ENTREPRENEUR'].map((r) => (
                  <button
                    key={r}
                    onClick={() => switchRole(r as any)}
                    className={`rounded px-2 py-1 text-[8px] font-semibold border transition-all ${
                      user.role === r
                        ? 'bg-primary text-white border-primary'
                        : 'border-slate-200 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right form panel */}
          <div className="md:col-span-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-6 shadow-sm space-y-6">
            <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
              
              {/* Common Fields */}
              <div className="space-y-3">
                <h3 className="font-poppins font-bold text-xs uppercase tracking-wider text-slate-400">Common Specifications</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-450 font-semibold mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2.5 px-3 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-455 font-semibold mb-1">Location</label>
                    <input
                      type="text"
                      required
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2.5 px-3 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-450 font-semibold mb-1">Short Bio</label>
                  <textarea
                    rows={2}
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2 px-3 outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-450 font-semibold mb-1">Website URL</label>
                    <input
                      type="text"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2.5 px-3 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-455 font-semibold mb-1">LinkedIn Profile</label>
                    <input
                      type="text"
                      value={linkedin}
                      onChange={(e) => setLinkedin(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2.5 px-3 outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Role Specific Fields */}
              <div className="border-t border-slate-100 dark:border-slate-800/80 pt-5 space-y-4">
                <h3 className="font-poppins font-bold text-xs uppercase tracking-wider text-slate-400">
                  Role Specific: {user.role} configuration
                </h3>

                {user.role === 'FOUNDER' && (
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-slate-405 font-semibold mb-1">Target Capital Required ($)</label>
                        <input
                          type="number"
                          value={fundingReq}
                          onChange={(e) => setFundingReq(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2.5 px-3 outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-405 font-semibold mb-1">Equity Offered (%)</label>
                        <input
                          type="number"
                          value={equity}
                          onChange={(e) => setEquity(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2.5 px-3 outline-none"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-slate-405 font-semibold mb-1">Upload Pitch Deck URL</label>
                      <input
                        type="text"
                        placeholder="https://cloudinary.com/decks/neuroflow.pdf"
                        className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2.5 px-3 outline-none"
                      />
                    </div>
                  </div>
                )}

                {user.role === 'INVESTOR' && (
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-slate-405 font-semibold mb-1">Minimum Ticket Size ($)</label>
                      <input
                        type="number"
                        value={ticketMin}
                        onChange={(e) => setTicketMin(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2.5 px-3 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-405 font-semibold mb-1">Maximum Ticket Size ($)</label>
                      <input
                        type="number"
                        value={ticketMax}
                        onChange={(e) => setTicketMax(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2.5 px-3 outline-none"
                      />
                    </div>
                  </div>
                )}

                {user.role === 'MENTOR' && (
                  <div>
                    <label className="block text-slate-405 font-semibold mb-1">Primary Advisory Expertise</label>
                    <input
                      type="text"
                      value={mentorExpertise}
                      onChange={(e) => setMentorExpertise(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2.5 px-3 outline-none"
                    />
                  </div>
                )}

                {user.role === 'ENTREPRENEUR' && (
                  <div>
                    <label className="block text-slate-405 font-semibold mb-1">Target Team Opportunities Focus</label>
                    <select className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] py-2 px-3 outline-none">
                      <option value="CTO">Early Technical Co-Founder (CTO)</option>
                      <option value="Growth">Growth Marketer / Operations</option>
                      <option value="Advisor">Product Advisor</option>
                    </select>
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-primary py-2.5 text-xs font-semibold text-white hover:bg-primary-hover shadow-sm transition-all"
              >
                Save Profile Changes
              </button>
            </form>
          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
}
