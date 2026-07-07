'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth, UserRole } from '../../lib/AuthContext';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { AuthProvider } from '../../lib/AuthContext';
import {
  MOCK_STARTUPS,
  MOCK_MEETINGS,
  MOCK_EVENTS,
  MOCK_RESOURCES
} from '../../lib/api';
import {
  TrendingUp,
  DollarSign,
  Calendar,
  Users,
  Award,
  Zap,
  Plus,
  BookOpen,
  CheckCircle,
  HelpCircle,
  FileText,
  Activity,
  Check,
  UserCheck,
  Percent,
  MapPin,
  Globe
} from 'lucide-react';

function DashboardContent() {
  const { user, loading } = useAuth();
  const router = useRouter();

  // Custom client-side list states to make modifications immediate
  const [startups, setStartups] = useState(MOCK_STARTUPS);
  const [meetings, setMeetings] = useState(MOCK_MEETINGS);
  
  // Founder Create Startup state
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newStartupName, setNewStartupName] = useState('');
  const [newStartupIndustry, setNewStartupIndustry] = useState('AI');
  const [newStartupStage, setNewStartupStage] = useState('MVP');
  const [newStartupFundingReq, setNewStartupFundingReq] = useState('500000');
  const [newStartupEquity, setNewStartupEquity] = useState('10');
  const [newStartupLoc, setNewStartupLoc] = useState('Austin, TX');
  const [newStartupDesc, setNewStartupDesc] = useState('');

  useEffect(() => {
    if (!loading && !user) {
      router.push('/auth');
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="flex-1 flex items-center justify-center text-sm">
        Verifying session authorization...
      </div>
    );
  }

  // Handle founder create startup
  const handleCreateStartup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStartupName || !newStartupDesc) return;

    const added = {
      id: 's-' + Math.random().toString(36).substring(2, 7),
      name: newStartupName,
      industry: newStartupIndustry,
      stage: newStartupStage,
      fundingRequired: parseFloat(newStartupFundingReq),
      fundingRaised: 0,
      equityOffered: parseFloat(newStartupEquity),
      location: newStartupLoc,
      website: `https://${newStartupName.toLowerCase().replace(/\s+/g, '')}.io`,
      logoUrl: null,
      linkedin: '',
      businessModel: 'B2B subscription model',
      problemStatement: newStartupDesc,
      solution: 'Automated digital processing wrapper layer.',
      marketSize: 'Growing TAM.',
      competitors: 'Traditional manual providers.',
      revenueModel: 'SaaS seat subscriptions.',
      isVerified: false,
      likesCount: 0,
      bookmarksCount: 0,
      isLiked: false,
      isBookmarked: false,
      founder: {
        profile: {
          fullName: user.fullName,
          bio: 'Founder on Start X',
          avatarUrl: null
        }
      },
      milestones: [
        { id: 'm-new', title: 'Start X Profile Created', description: 'Listed proposal deck.', date: new Date().toISOString().split('T')[0], status: 'COMPLETED' }
      ]
    };

    setStartups([added, ...startups]);
    setShowCreateForm(false);
    // Reset values
    setNewStartupName('');
    setNewStartupDesc('');
  };

  return (
    <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 border border-primary/20 dark:border-secondary/20 p-6 sm:p-8 mb-8">
        <h2 className="font-poppins text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          Welcome back, {user.fullName}!
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5">
          You are currently viewing the platform as a <span className="font-semibold text-primary dark:text-secondary">{user.role}</span>.
        </p>
      </div>

      {/* Conditional Dashboard Layouts */}
      {user.role === 'FOUNDER' && (
        <FounderDashboard
          startups={startups}
          meetings={meetings}
          showCreateForm={showCreateForm}
          setShowCreateForm={setShowCreateForm}
          handleCreateStartup={handleCreateStartup}
          newStartupName={newStartupName}
          setNewStartupName={setNewStartupName}
          newStartupIndustry={newStartupIndustry}
          setNewStartupIndustry={setNewStartupIndustry}
          newStartupStage={newStartupStage}
          setNewStartupStage={setNewStartupStage}
          newStartupFundingReq={newStartupFundingReq}
          setNewStartupFundingReq={setNewStartupFundingReq}
          newStartupEquity={newStartupEquity}
          setNewStartupEquity={setNewStartupEquity}
          newStartupLoc={newStartupLoc}
          setNewStartupLoc={setNewStartupLoc}
          newStartupDesc={newStartupDesc}
          setNewStartupDesc={setNewStartupDesc}
        />
      )}

      {user.role === 'INVESTOR' && (
        <InvestorDashboard startups={startups} meetings={meetings} />
      )}

      {user.role === 'MENTOR' && (
        <MentorDashboard meetings={meetings} />
      )}

      {(user.role === 'ADMIN' || user.role === 'INCUBATOR') && (
        <AdminDashboard startups={startups} setStartups={setStartups} />
      )}

      {user.role === 'ENTREPRENEUR' && (
        <EntrepreneurDashboard startups={startups} />
      )}
    </div>
  );
}

// 1. Founder Dashboard Component
function FounderDashboard({
  startups,
  meetings,
  showCreateForm,
  setShowCreateForm,
  handleCreateStartup,
  newStartupName,
  setNewStartupName,
  newStartupIndustry,
  setNewStartupIndustry,
  newStartupStage,
  setNewStartupStage,
  newStartupFundingReq,
  setNewStartupFundingReq,
  newStartupEquity,
  setNewStartupEquity,
  newStartupLoc,
  setNewStartupLoc,
  newStartupDesc,
  setNewStartupDesc
}: any) {
  // Find founder startup (we default to first startup for SARAH in mock)
  const myStartup = startups[0];

  return (
    <div className="space-y-8">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-5 shadow-sm flex items-center gap-4">
          <div className="rounded-lg bg-primary/10 text-primary p-3 dark:bg-primary/20"><DollarSign size={20} /></div>
          <div>
            <p className="text-[10px] text-slate-400 font-semibold uppercase">Target Funding Required</p>
            <p className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">${myStartup?.fundingRequired.toLocaleString() || '0'}</p>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-5 shadow-sm flex items-center gap-4">
          <div className="rounded-lg bg-accent/10 text-accent p-3 dark:bg-accent/20"><TrendingUp size={20} /></div>
          <div>
            <p className="text-[10px] text-slate-400 font-semibold uppercase">Equity Offered</p>
            <p className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">{myStartup?.equityOffered || '0'}%</p>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-5 shadow-sm flex items-center gap-4">
          <div className="rounded-lg bg-secondary/10 text-secondary p-3 dark:bg-secondary/20"><Calendar size={20} /></div>
          <div>
            <p className="text-[10px] text-slate-400 font-semibold uppercase">Scheduled Advisories</p>
            <p className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">{meetings.length} Slots</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Startup Details */}
        <div className="lg:col-span-2 space-y-6">
          {myStartup ? (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-6 shadow-sm">
              <div className="flex justify-between items-start gap-4 flex-wrap">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white font-poppins">{myStartup.name}</h3>
                    <span className="rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[10px] font-bold text-slate-600 dark:text-slate-400 uppercase">
                      {myStartup.stage}
                    </span>
                    {myStartup.isVerified && (
                      <span className="rounded-md bg-accent/10 text-accent border border-accent/20 px-2 py-0.5 text-[9px] font-bold uppercase">
                        Verified
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 mt-1">{myStartup.industry} • {myStartup.location}</p>
                </div>
              </div>

              {/* Progress bar */}
              <div className="mt-6">
                <div className="flex justify-between text-xs font-semibold mb-1.5">
                  <span>Funding Tracker</span>
                  <span>${myStartup.fundingRaised.toLocaleString()} of ${myStartup.fundingRequired.toLocaleString()} ({Math.round((myStartup.fundingRaised / myStartup.fundingRequired) * 100)}%)</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full transition-all duration-500"
                    style={{ width: `${Math.min(100, (myStartup.fundingRaised / myStartup.fundingRequired) * 100)}%` }}
                  />
                </div>
              </div>

              <div className="mt-6 border-t border-slate-100 dark:border-slate-800 pt-6 space-y-4">
                <div>
                  <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Problem Statement</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">{myStartup.problemStatement}</p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Product Solution</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">{myStartup.solution}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 p-8 text-center bg-white dark:bg-[#0f172a]">
              <h3 className="text-sm font-semibold">No Startup profile created yet</h3>
              <p className="text-xs text-slate-400 mt-1 mb-4">Create a pitch profile to connect with investors and advisors.</p>
              <button
                onClick={() => setShowCreateForm(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-xs font-semibold text-white hover:bg-primary-hover shadow-sm"
              >
                <Plus size={14} />
                <span>Create Startup Profile</span>
              </button>
            </div>
          )}

          {/* Timeline Milestones */}
          {myStartup && (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-6 shadow-sm">
              <h3 className="text-sm font-bold font-poppins text-slate-900 dark:text-white mb-4">Startup Timeline Milestones</h3>
              <div className="space-y-4 relative border-l-2 border-slate-100 dark:border-slate-800 pl-4 ml-2">
                {myStartup.milestones.map((milestone: any, index: number) => (
                  <div key={index} className="relative">
                    <span className="absolute -left-[23px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-white dark:border-[#0f172a] bg-primary flex items-center justify-center">
                      <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    </span>
                    <div className="flex items-center justify-between gap-4 flex-wrap">
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white">{milestone.title}</h4>
                      <span className="text-[10px] text-slate-400">{milestone.date}</span>
                    </div>
                    <p className="text-[10px] text-slate-500 mt-1">{milestone.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* AI Founder Co-Pilot Workspace */}
          <AIFounderCoPilot startup={myStartup} />
        </div>

        {/* Right Column - Meetings Calendar */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-6 shadow-sm">
            <h3 className="text-sm font-bold font-poppins text-slate-900 dark:text-white mb-4">Upcoming Meetings</h3>
            <div className="space-y-3">
              {meetings.map((meeting: any, i: number) => (
                <div key={i} className="rounded-xl border border-slate-100 dark:border-slate-800 p-3.5 space-y-2">
                  <div className="flex justify-between items-start gap-2">
                    <h4 className="text-xs font-bold leading-tight">{meeting.title}</h4>
                    <span className="rounded-md bg-accent/15 text-accent px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider">
                      {meeting.status}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400">Host: {meeting.host?.profile?.fullName || 'Mentor'}</p>
                  <p className="text-[10px] text-slate-500 font-semibold">{new Date(meeting.startTime).toLocaleString()}</p>
                  <a
                    href={meeting.meetingLink}
                    target="_blank"
                    rel="noreferrer"
                    className="block text-center rounded-lg bg-slate-100 dark:bg-slate-800 py-1.5 text-[10px] font-semibold text-primary dark:text-secondary hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
                  >
                    Join Meet Video Call
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Create Startup Modal Overlay */}
      {showCreateForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="w-full max-w-lg bg-white dark:bg-[#0f172a] rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-2xl space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-poppins text-lg font-bold">New Startup Pitch Profile</h3>
              <button onClick={() => setShowCreateForm(false)} className="text-xs text-slate-400 hover:text-slate-800">Close</button>
            </div>

            <form onSubmit={handleCreateStartup} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Startup Name</label>
                  <input
                    type="text"
                    required
                    value={newStartupName}
                    onChange={(e) => setNewStartupName(e.target.value)}
                    placeholder="NeuroFlow"
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2 px-3 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Industry</label>
                  <select
                    value={newStartupIndustry}
                    onChange={(e) => setNewStartupIndustry(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] py-2 px-3 outline-none"
                  >
                    <option value="AI">Artificial Intelligence</option>
                    <option value="FinTech">Financial Technology</option>
                    <option value="Healthcare">Healthcare & Bio</option>
                    <option value="SaaS">Software-as-a-Service</option>
                    <option value="E-commerce">E-Commerce</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Stage</label>
                  <select
                    value={newStartupStage}
                    onChange={(e) => setNewStartupStage(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] py-2 px-3 outline-none"
                  >
                    <option value="Idea">Idea / Conceptual</option>
                    <option value="MVP">MVP / Prototype</option>
                    <option value="Early Traction">Early Traction</option>
                    <option value="Scaling">Scaling</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Funding Target ($)</label>
                  <input
                    type="number"
                    value={newStartupFundingReq}
                    onChange={(e) => setNewStartupFundingReq(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2 px-3 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Equity Offered (%)</label>
                  <input
                    type="number"
                    value={newStartupEquity}
                    onChange={(e) => setNewStartupEquity(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2 px-3 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Location</label>
                <input
                  type="text"
                  value={newStartupLoc}
                  onChange={(e) => setNewStartupLoc(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2 px-3 outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Elevator Description / Problem Statement</label>
                <textarea
                  required
                  rows={3}
                  value={newStartupDesc}
                  onChange={(e) => setNewStartupDesc(e.target.value)}
                  placeholder="Describe the core problem statement your startup resolves..."
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2 px-3 outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-primary py-2.5 font-semibold text-white shadow-md hover:bg-primary-hover transition-all"
              >
                Submit Startup Profile
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// 2. Investor Dashboard Component
function InvestorDashboard({ startups, meetings }: any) {
  const [scheduledMsg, setScheduledMsg] = useState('');

  const handleScheduleMeeting = () => {
    setScheduledMsg('Meeting invite submitted! Check upcoming calendar logs.');
    setTimeout(() => setScheduledMsg(''), 4000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Recommendations & Saved */}
      <div className="lg:col-span-2 space-y-6">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-6 shadow-sm">
          <h3 className="text-sm font-bold font-poppins text-slate-900 dark:text-white mb-4">Recommended Startups (AI Matching)</h3>
          <div className="space-y-4">
            {startups.map((s: any) => (
              <div key={s.id} className="rounded-xl border border-slate-100 dark:border-slate-800 p-4 hover-card flex justify-between items-start gap-4 flex-wrap">
                <div>
                  <h4 className="text-xs font-bold">{s.name}</h4>
                  <p className="text-[10px] text-slate-500">{s.industry} • {s.location}</p>
                  <p className="text-[10px] text-slate-600 dark:text-slate-400 mt-2 line-clamp-2">{s.problemStatement}</p>
                </div>
                <div className="text-right">
                  <span className="rounded-md bg-primary/10 text-primary px-1.5 py-0.5 text-[8px] font-bold block uppercase">{s.stage}</span>
                  <span className="text-[10px] font-bold block mt-2 text-slate-800 dark:text-slate-200">${s.fundingRequired.toLocaleString()} needed</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Meet Schedulers */}
      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-6 shadow-sm space-y-4">
          <h3 className="text-sm font-bold font-poppins text-slate-900 dark:text-white">Schedule Advisory session</h3>
          
          {scheduledMsg && (
            <div className="text-[10px] text-accent font-semibold">{scheduledMsg}</div>
          )}

          <div className="space-y-3 text-xs">
            <div>
              <label className="block text-slate-400 mb-1">Select Startup</label>
              <select className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2 px-3 outline-none">
                {startups.map((s: any) => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-slate-400 mb-1">Select Slot Date/Time</label>
              <input type="datetime-local" className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2 px-3 outline-none" />
            </div>
            <button
              onClick={handleScheduleMeeting}
              className="w-full rounded-xl bg-primary py-2.5 font-semibold text-white hover:bg-primary-hover shadow-sm transition-all"
            >
              Request Meeting
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// 3. Mentor Dashboard Component
function MentorDashboard({ meetings }: any) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-6 shadow-sm">
          <h3 className="text-sm font-bold font-poppins text-slate-900 dark:text-white mb-4">Assigned Mentees (Startups)</h3>
          <div className="space-y-4">
            <div className="rounded-xl border border-slate-100 dark:border-slate-800 p-4 flex justify-between items-center gap-4 flex-wrap">
              <div>
                <h4 className="text-xs font-bold">BioVinci</h4>
                <p className="text-[10px] text-slate-500">Elena Rostova • Cancer research target screening automation.</p>
              </div>
              <span className="rounded-md bg-accent/10 text-accent px-2 py-0.5 text-[8px] font-bold uppercase">Weekly sync</span>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-6 shadow-sm">
          <h3 className="text-sm font-bold font-poppins text-slate-900 dark:text-white mb-4">My Ratings & Reviews</h3>
          <div className="rounded-xl border border-slate-100 dark:border-slate-800 p-3.5 space-y-1">
            <div className="flex gap-1 text-amber-500 text-xs font-bold">★★★★★ <span className="text-slate-800 dark:text-slate-200 ml-1">5.0</span></div>
            <p className="text-[10px] text-slate-500 italic mt-1">"Dr. Thorne gave incredibly clear directions on resolving target binding licensing limits."</p>
            <p className="text-[9px] text-slate-400 text-right mt-1">- Elena Rostova</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// 4. Admin Dashboard Component
function AdminDashboard({ startups, setStartups }: any) {
  const handleVerify = (id: string, current: boolean) => {
    setStartups(
      startups.map((s: any) => (s.id === id ? { ...s, isVerified: !current } : s))
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Moderations portal */}
      <div className="lg:col-span-2 space-y-6">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-6 shadow-sm">
          <h3 className="text-sm font-bold font-poppins text-slate-900 dark:text-white mb-4">Startup Profiles Verification Board</h3>
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {startups.map((s: any) => (
              <div key={s.id} className="py-3.5 flex justify-between items-center gap-4 flex-wrap">
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="text-xs font-bold">{s.name}</h4>
                    <span className="text-[9px] text-slate-400 font-medium">({s.industry})</span>
                  </div>
                  <p className="text-[10px] text-slate-500">Founder: {s.founder?.profile?.fullName || 'User'}</p>
                </div>

                <button
                  onClick={() => handleVerify(s.id, s.isVerified)}
                  className={`rounded-lg px-3 py-1.5 text-[10px] font-semibold transition-all border ${
                    s.isVerified
                      ? 'bg-red-50 text-red-600 border-red-200 dark:bg-red-950/20 dark:border-red-900/60'
                      : 'bg-accent/10 text-accent border-accent/20 hover:bg-accent/20'
                  }`}
                >
                  {s.isVerified ? 'Suspend Verification' : 'Verify Profile'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Global stats */}
      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-6 shadow-sm">
          <h3 className="text-sm font-bold font-poppins text-slate-900 dark:text-white mb-4">Platform Settings & Audit logs</h3>
          <div className="space-y-3.5 text-[10px] text-slate-500 leading-relaxed">
            <div className="rounded-lg bg-slate-50 dark:bg-slate-900/30 p-2.5">
              <span className="font-bold block text-slate-900 dark:text-white">IP Registry Log</span>
              <span>Alexander Wright verified startup NeuroFlow (Session ID: 9f8s).</span>
            </div>
            <div className="rounded-lg bg-slate-50 dark:bg-slate-900/30 p-2.5">
              <span className="font-bold block text-slate-900 dark:text-white">Email Server Status</span>
              <span className="text-accent">SMTP Connected (vineethgaming015@gmail.com fallback listener verified).</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 5. Entrepreneur Dashboard Component
function EntrepreneurDashboard({ startups }: any) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-6 shadow-sm">
          <h3 className="text-sm font-bold font-poppins text-slate-900 dark:text-white mb-4">Find Startups Hiring Co-Founders & Team members</h3>
          <div className="space-y-4">
            {startups.map((s: any) => (
              <div key={s.id} className="rounded-xl border border-slate-100 dark:border-slate-800 p-4 hover-card flex justify-between items-center gap-4 flex-wrap">
                <div>
                  <h4 className="text-xs font-bold">{s.name}</h4>
                  <p className="text-[10px] text-slate-500">{s.industry} • Looking for core tech builders</p>
                </div>
                <button className="rounded-lg bg-primary px-3 py-1.5 text-[10px] font-semibold text-white hover:bg-primary-hover shadow-sm">
                  Apply to Join
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-6 shadow-sm">
          <h3 className="text-sm font-bold font-poppins text-slate-900 dark:text-white mb-4">My Profile Match Score</h3>
          <div className="rounded-xl border border-slate-100 dark:border-slate-800 p-3.5 space-y-2 text-center">
            <p className="text-3xl font-extrabold text-primary font-poppins">84%</p>
            <p className="text-[10px] text-slate-500 leading-relaxed">Your profile match score for B2B FinTech startups is high based on your listed programming stack.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// 6. AI Founder Co-Pilot Tool Suite Component
function AIFounderCoPilot({ startup }: any) {
  const [activeTool, setActiveTool] = React.useState<'VALIDATOR' | 'PITCH'>('VALIDATOR');
  
  // Idea validator states
  const [title, setTitle] = React.useState('');
  const [desc, setDesc] = React.useState('');
  const [ind, setInd] = React.useState('AI');
  const [validating, setValidating] = React.useState(false);
  const [validationResult, setValidationResult] = React.useState<any>(null);

  // Pitch score states
  const [analyzing, setAnalyzing] = React.useState(false);
  const [pitchResult, setPitchResult] = React.useState<any>(null);

  const handleValidateIdea = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !desc) return;

    setValidating(true);
    setValidationResult(null);

    setTimeout(() => {
      // Simulate backend validation controller response
      const descScore = Math.min(10, Math.max(3, Math.round(desc.length / 45)));
      const marketFitChance = Math.min(96, Math.round(62 + (descScore * 3.5) + (Math.random() * 8)));

      setValidationResult({
        marketFit: `${marketFitChance}%`,
        verdict: marketFitChance > 82 ? 'Highly Viable' : 'Viable',
        strengths: ['Identifies a clear processing bottleneck in business flows.', `Leverages modern software wrappers in the ${ind} market.`],
        weaknesses: ['High early customer acquisition friction.', 'Dependencies on database licensing speeds.'],
        names: [`${title}ly`, `Apex${title}`, `Flow${title}`, `${title}Hub`, `Nexus${title}`]
      });
      setValidating(false);
    }, 1500);
  };

  const handleEvaluatePitch = () => {
    if (!startup) return;
    setAnalyzing(true);
    setPitchResult(null);

    setTimeout(() => {
      // Simulate startup valuation controller response
      const startupScore = Math.min(97, Math.max(65, 75 + (startup.name.length % 3) * 6));
      const fundingReadiness = Math.min(95, Math.max(50, 68 + (startup.fundingRequired > 500000 ? 12 : 22)));

      setPitchResult({
        startupScore,
        fundingReadiness,
        suggestions: [
          'Break down seat margins pricing tiers directly in product slides.',
          'Identify pilot transaction numbers to emphasize customer traction.',
          'Refine target marketing distribution hooks.'
        ],
        risks: [
          'Potential Fast-follower copycats in high-margin SaaS sectors.',
          'Long regional bank processing compliance schedules.'
        ]
      });
      setAnalyzing(false);
    }, 1500);
  };

  return (
    <div className="rounded-2xl border border-primary/20 dark:border-secondary/20 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 p-6 shadow-sm space-y-6 mt-8">
      <div className="flex justify-between items-center gap-4 flex-wrap">
        <div className="flex items-center gap-2">
          <span className="text-secondary font-bold text-sm animate-pulse">✨</span>
          <h3 className="font-poppins text-sm font-bold text-slate-900 dark:text-white">AI Founder Co-Pilot Workspace</h3>
        </div>

        <div className="flex rounded-lg border border-slate-200 dark:border-slate-800 p-0.5 bg-white dark:bg-[#0f172a] text-[10px] font-semibold">
          <button
            onClick={() => setActiveTool('VALIDATOR')}
            className={`rounded-md px-3 py-1 transition-all ${
              activeTool === 'VALIDATOR' ? 'bg-primary text-white shadow-sm' : 'text-slate-400 hover:text-slate-700'
            }`}
          >
            Idea Validator & Name Gen
          </button>
          <button
            onClick={() => setActiveTool('PITCH')}
            className={`rounded-md px-3 py-1 transition-all ${
              activeTool === 'PITCH' ? 'bg-primary text-white shadow-sm' : 'text-slate-400 hover:text-slate-700'
            }`}
          >
            Pitch Deck & Risk Analyzer
          </button>
        </div>
      </div>

      {activeTool === 'VALIDATOR' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Validator Form */}
          <form onSubmit={handleValidateIdea} className="space-y-3.5 text-xs">
            <div>
              <label className="block text-slate-400 font-semibold mb-1">Concept Name Idea</label>
              <input
                type="text"
                required
                placeholder="e.g. NeuroFlow"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] py-2 px-3 outline-none"
              />
            </div>
            <div>
              <label className="block text-slate-400 font-semibold mb-1">Ecosystem Sector</label>
              <select
                value={ind}
                onChange={(e) => setInd(e.target.value)}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] py-2 px-3 outline-none"
              >
                <option value="AI">AI / Deep Learning</option>
                <option value="FinTech">FinTech / Settlement</option>
                <option value="Healthcare">Healthcare & Bio</option>
                <option value="SaaS">SaaS & B2B Software</option>
              </select>
            </div>
            <div>
              <label className="block text-slate-400 font-semibold mb-1">Brief Description</label>
              <textarea
                rows={2}
                required
                placeholder="Explain the product workflow or core target problem..."
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] py-2 px-3 outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={validating}
              className="w-full rounded-xl bg-primary py-2.5 font-semibold text-white hover:bg-primary-hover shadow-sm transition-all"
            >
              {validating ? 'Analyzing Market Metrics...' : 'Trigger Concept Validation'}
            </button>
          </form>

          {/* Validation Output */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-[#0f172a]/40 p-4.5 text-xs flex flex-col justify-center min-h-[220px]">
            {!validationResult && !validating && (
              <p className="text-slate-400 text-center italic">Provide concept info to generate AI business metrics, market insights, and name ideas.</p>
            )}

            {validating && (
              <div className="text-center space-y-2">
                <div className="h-5 w-5 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
                <p className="text-[10px] text-slate-450 italic">Running competitor check and naming generator...</p>
              </div>
            )}

            {validationResult && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="rounded-xl bg-white dark:bg-[#0f172a] p-2 border border-slate-100 dark:border-slate-850">
                    <p className="text-xl font-bold text-secondary font-poppins">{validationResult.marketFit}</p>
                    <p className="text-[8px] text-slate-400 uppercase font-bold">Market Fit Score</p>
                  </div>
                  <div className="rounded-xl bg-white dark:bg-[#0f172a] p-2 border border-slate-100 dark:border-slate-850">
                    <p className="text-xl font-bold text-accent font-poppins">{validationResult.verdict}</p>
                    <p className="text-[8px] text-slate-400 uppercase font-bold">Verdict</p>
                  </div>
                </div>

                <div>
                  <span className="font-bold text-[9px] uppercase text-slate-400 block mb-1">Generated Business Names:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {validationResult.names.map((name: string, i: number) => (
                      <span key={i} className="rounded-md bg-secondary/15 text-secondary px-2 py-0.5 text-[9px] font-bold">
                        {name}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="font-bold text-[9px] uppercase text-slate-400 block">AI Validation Verdict:</span>
                  <ul className="list-disc pl-4 text-[10px] text-slate-500 space-y-0.5">
                    {validationResult.strengths.map((str: string, i: number) => (
                      <li key={i}>{str}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTool === 'PITCH' && (
        <div className="space-y-6">
          {!startup && (
            <p className="text-xs text-slate-400 text-center italic">Create a startup profile first to run pitch assessments.</p>
          )}

          {startup && !pitchResult && !analyzing && (
            <div className="text-center py-6">
              <p className="text-xs text-slate-500 mb-4">Request AI to evaluate active pitch deck fields, competitor threat indexes, and target risks.</p>
              <button
                onClick={handleEvaluatePitch}
                className="rounded-xl bg-primary px-5 py-2.5 text-xs font-semibold text-white hover:bg-primary-hover shadow-sm"
              >
                Evaluate Pitch Deck Score
              </button>
            </div>
          )}

          {analyzing && (
            <div className="text-center py-10 space-y-2">
              <div className="h-5 w-5 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="text-[10px] text-slate-450 italic">Crunching competitor benchmarks & calculating funding readiness...</p>
            </div>
          )}

          {pitchResult && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
              {/* Left Score meters */}
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="rounded-xl bg-white dark:bg-[#0f172a] p-3 border border-slate-100 dark:border-slate-850">
                    <p className="text-2xl font-bold text-primary font-poppins">{pitchResult.startupScore}%</p>
                    <p className="text-[9px] text-slate-400 uppercase font-bold">Pitch Score</p>
                  </div>
                  <div className="rounded-xl bg-white dark:bg-[#0f172a] p-3 border border-slate-100 dark:border-slate-850">
                    <p className="text-2xl font-bold text-accent font-poppins">{pitchResult.fundingReadiness}%</p>
                    <p className="text-[9px] text-slate-400 uppercase font-bold">Funding Readiness</p>
                  </div>
                </div>

                <div className="rounded-xl bg-red-500/10 border border-red-500/20 p-3.5 text-[10px] text-red-650 dark:text-red-400">
                  <span className="font-bold block mb-1">Detected Risk Analysis:</span>
                  <ul className="list-disc pl-4 space-y-0.5 font-light">
                    {pitchResult.risks.map((r: string, i: number) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Suggestions */}
              <div className="rounded-xl bg-white dark:bg-[#0f172a] p-4.5 border border-slate-200 dark:border-slate-800 space-y-3">
                <span className="font-bold text-[10px] uppercase text-slate-400 block border-b border-slate-100 dark:border-slate-800 pb-2">Pitch Improvement Suggestions</span>
                <ul className="space-y-2">
                  {pitchResult.suggestions.map((sug: string, i: number) => (
                    <li key={i} className="flex gap-2 items-start text-[10px] text-slate-600 dark:text-slate-400">
                      <span className="text-accent font-bold mt-0.5">✔</span>
                      <span className="font-light leading-relaxed">{sug}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function Dashboard() {
  return (
    <AuthProvider>
      <div className="flex min-h-screen flex-col bg-[#f8fafc] text-[#0f172a] dark:bg-[#090d16] dark:text-[#f8fafc] transition-colors duration-300">
        <Navbar />
        <DashboardContent />
        <Footer />
      </div>
    </AuthProvider>
  );
}
