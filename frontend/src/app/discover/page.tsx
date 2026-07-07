'use client';

import React, { useState } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { AuthProvider } from '../../lib/AuthContext';
import { MOCK_STARTUPS } from '../../lib/api';
import { Search, Filter, Cpu, TrendingUp, ThumbsUp, Bookmark, Globe, MessageSquare, AlertTriangle, Sparkles, ChevronRight } from 'lucide-react';

function DiscoverContent() {
  const [startups, setStartups] = useState(MOCK_STARTUPS);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('ALL');
  const [selectedStage, setSelectedStage] = useState('ALL');
  const [sortBy, setSortBy] = useState('newest');
  
  // Selected startup details overlay
  const [selectedStartup, setSelectedStartup] = useState<any>(null);
  
  // AI analysis state
  const [analyzing, setAnalyzing] = useState(false);
  const [aiReport, setAiReport] = useState<any>(null);

  // Toggle like/bookmark
  const handleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setStartups(
      startups.map((s) => {
        if (s.id === id) {
          const isLiked = !s.isLiked;
          return {
            ...s,
            isLiked,
            likesCount: isLiked ? s.likesCount + 1 : s.likesCount - 1,
          };
        }
        return s;
      })
    );
  };

  const handleBookmark = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setStartups(
      startups.map((s) => {
        if (s.id === id) {
          const isBookmarked = !s.isBookmarked;
          return {
            ...s,
            isBookmarked,
            bookmarksCount: isBookmarked ? s.bookmarksCount + 1 : s.bookmarksCount - 1,
          };
        }
        return s;
      })
    );
  };

  // Run mock AI analysis
  const runAiAnalysis = (startup: any) => {
    setAnalyzing(true);
    setAiReport(null);
    
    setTimeout(() => {
      // Create dynamic mock AI results based on startup name
      const nameLength = startup.name.length;
      const startupScore = Math.min(97, Math.max(62, 70 + (nameLength % 4) * 6 + (startup.isVerified ? 12 : 0)));
      const readinessScore = Math.min(95, Math.max(50, 60 + (startup.fundingRequired > 500000 ? 15 : 25)));

      const analysis = {
        startupScore,
        readinessScore,
        improvements: [
          'Detail the unique technical advantage of your matching/processing layers.',
          'Quantify target user transaction volumes in early pilot milestones.',
          'Provide a slide on gross margin projections at higher scale tiers.'
        ],
        risks: [
          'Reliance on external open-source base layers or regional banking sandboxes.',
          'Lengthy initial buying cycles in the enterprise commercial pipeline.'
        ],
        investors: [
          'David Drummond (General Partner, Sequoia Labs) - Seed SaaS focus.',
          'Sofia Martinez (Angel Advisor) - High interest in DeepTech & Health.'
        ]
      };
      
      setAiReport(analysis);
      setAnalyzing(false);
    }, 1500);
  };

  // Filtration logic
  const filtered = startups.filter((s) => {
    const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.problemStatement.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesIndustry = selectedIndustry === 'ALL' || s.industry === selectedIndustry;
    const matchesStage = selectedStage === 'ALL' || s.stage === selectedStage;
    
    return matchesSearch && matchesIndustry && matchesStage;
  });

  // Sorting
  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'trending') {
      return b.likesCount - a.likesCount;
    }
    if (sortBy === 'funding') {
      return b.fundingRequired - a.fundingRequired;
    }
    return 1; // newest
  });

  const industries = ['ALL', 'AI', 'FinTech', 'Healthcare'];
  const stages = ['ALL', 'Idea', 'MVP', 'Early Traction', 'Scaling'];

  return (
    <div className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="font-poppins text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Startup Discovery
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Browse early-stage pitches, test concepts, and review AI funding readiness benchmarks.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left Column: Filters Sidebar */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-5 shadow-sm space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Search & Filters</h3>
            
            {/* Search */}
            <div className="relative text-xs">
              <Search className="absolute left-3 top-2.5 text-slate-400" size={14} />
              <input
                type="text"
                placeholder="Search startups, problems..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2 pl-9 pr-3 outline-none"
              />
            </div>

            {/* Industry selector */}
            <div className="text-xs">
              <label className="block text-slate-400 font-semibold mb-1.5">Industry</label>
              <div className="flex flex-wrap gap-1.5">
                {industries.map((ind) => (
                  <button
                    key={ind}
                    onClick={() => setSelectedIndustry(ind)}
                    className={`rounded-lg px-2.5 py-1 text-[10px] font-semibold border transition-all ${
                      selectedIndustry === ind
                        ? 'bg-primary text-white border-primary shadow-sm'
                        : 'border-slate-200 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800'
                    }`}
                  >
                    {ind}
                  </button>
                ))}
              </div>
            </div>

            {/* Stage Selector */}
            <div className="text-xs">
              <label className="block text-slate-400 font-semibold mb-1.5">Funding Stage</label>
              <div className="flex flex-wrap gap-1.5">
                {stages.map((stg) => (
                  <button
                    key={stg}
                    onClick={() => setSelectedStage(stg)}
                    className={`rounded-lg px-2.5 py-1 text-[10px] font-semibold border transition-all ${
                      selectedStage === stg
                        ? 'bg-primary text-white border-primary shadow-sm'
                        : 'border-slate-200 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800'
                    }`}
                  >
                    {stg}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort Selector */}
            <div className="text-xs">
              <label className="block text-slate-400 font-semibold mb-1">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] py-2 px-3 outline-none"
              >
                <option value="newest">Newest Listed</option>
                <option value="trending">Most Liked / Trending</option>
                <option value="funding">Funding Required</option>
              </select>
            </div>
          </div>
        </div>

        {/* Center/Right Column: Startups Directory List */}
        <div className="lg:col-span-3 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {sorted.map((s) => (
              <div
                key={s.id}
                onClick={() => {
                  setSelectedStartup(s);
                  setAiReport(null);
                }}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-5 shadow-sm hover-card cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start gap-2">
                    <h3 className="font-poppins text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                      <span>{s.name}</span>
                      {s.isVerified && <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" title="Verified pitch" />}
                    </h3>
                    <span className="rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[9px] font-bold text-slate-600 dark:text-slate-400 uppercase">
                      {s.stage}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1">{s.industry} • {s.location}</p>
                  
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-3 line-clamp-3 leading-relaxed">
                    {s.problemStatement}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-100 dark:border-slate-800/80 pt-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {/* Like button */}
                    <button
                      onClick={(e) => handleLike(s.id, e)}
                      className={`flex items-center gap-1 text-[10px] transition-colors ${
                        s.isLiked ? 'text-primary' : 'text-slate-400 hover:text-slate-700'
                      }`}
                    >
                      <ThumbsUp size={12} className={s.isLiked ? 'fill-primary' : ''} />
                      <span>{s.likesCount}</span>
                    </button>
                    {/* Bookmark button */}
                    <button
                      onClick={(e) => handleBookmark(s.id, e)}
                      className={`flex items-center gap-1 text-[10px] transition-colors ${
                        s.isBookmarked ? 'text-accent' : 'text-slate-400 hover:text-slate-700'
                      }`}
                    >
                      <Bookmark size={12} className={s.isBookmarked ? 'fill-accent' : ''} />
                      <span>{s.bookmarksCount}</span>
                    </button>
                  </div>

                  <span className="text-[10px] font-bold text-slate-800 dark:text-slate-200">
                    ${s.fundingRequired.toLocaleString()} req
                  </span>
                </div>
              </div>
            ))}

            {sorted.length === 0 && (
              <div className="md:col-span-2 text-center py-12 text-slate-500 text-xs font-semibold">
                No matching startups found in directory. Try adjusting filters.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Startup Details Modal & AI Analyzer */}
      {selectedStartup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="w-full max-w-4xl bg-white dark:bg-[#0f172a] rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-2xl space-y-6">
            
            {/* Modal Header */}
            <div className="flex justify-between items-start gap-4">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="font-poppins text-lg font-bold">{selectedStartup.name}</h2>
                  <span className="rounded-md bg-primary/10 text-primary px-2 py-0.5 text-[8px] font-bold uppercase">
                    {selectedStartup.stage}
                  </span>
                  <span className="text-[10px] text-slate-400">({selectedStartup.industry})</span>
                </div>
                <p className="text-xs text-slate-500 mt-1">{selectedStartup.location} • <a href={selectedStartup.website} target="_blank" rel="noreferrer" className="text-primary hover:underline">{selectedStartup.website}</a></p>
              </div>
              <button
                onClick={() => setSelectedStartup(null)}
                className="rounded-lg border border-slate-200 dark:border-slate-800 p-1.5 text-slate-400 hover:text-slate-800 dark:hover:text-white"
              >
                Close
              </button>
            </div>

            {/* Modal Content layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Left Col: Details */}
              <div className="space-y-4 text-xs">
                <div>
                  <h4 className="font-bold text-slate-400 uppercase tracking-wider text-[10px]">Problem Statement</h4>
                  <p className="mt-1 text-slate-600 dark:text-slate-300 leading-relaxed">{selectedStartup.problemStatement}</p>
                </div>
                <div>
                  <h4 className="font-bold text-slate-400 uppercase tracking-wider text-[10px]">Product Solution</h4>
                  <p className="mt-1 text-slate-600 dark:text-slate-300 leading-relaxed">{selectedStartup.solution}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-bold text-slate-400 uppercase tracking-wider text-[10px]">Revenue Model</h4>
                    <p className="mt-1 text-slate-600 dark:text-slate-300">{selectedStartup.revenueModel}</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-400 uppercase tracking-wider text-[10px]">Competitors</h4>
                    <p className="mt-1 text-slate-600 dark:text-slate-300">{selectedStartup.competitors}</p>
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-100 dark:border-slate-800/80 p-4 bg-slate-50/50 dark:bg-slate-900/30">
                  <h4 className="font-bold text-slate-400 uppercase tracking-wider text-[10px] mb-2">Milestone Checklist</h4>
                  <div className="space-y-2">
                    {selectedStartup.milestones?.map((m: any, idx: number) => (
                      <div key={idx} className="flex justify-between items-center gap-2">
                        <span className="font-semibold text-[11px]">{m.title}</span>
                        <span className="rounded-md bg-accent/15 text-accent px-1.5 py-0.5 text-[8px] font-bold uppercase">{m.status}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Col: AI Analyzer Panel */}
              <div className="rounded-2xl bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 border border-primary/20 dark:border-secondary/20 p-5 space-y-4">
                <div className="flex items-center gap-2">
                  <Sparkles size={16} className="text-secondary animate-pulse" />
                  <h3 className="font-poppins text-sm font-bold">AI Pitch Analyzer Tool</h3>
                </div>

                {!aiReport && !analyzing && (
                  <div className="text-center py-8">
                    <p className="text-xs text-slate-500 mb-4">Request AI to analyze funding readiness metrics and suggestions.</p>
                    <button
                      onClick={() => runAiAnalysis(selectedStartup)}
                      className="rounded-xl bg-primary px-4 py-2.5 text-xs font-semibold text-white hover:bg-primary-hover shadow-sm transition-all"
                    >
                      Trigger AI Evaluation
                    </button>
                  </div>
                )}

                {analyzing && (
                  <div className="text-center py-12 space-y-3">
                    <div className="h-6 w-6 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
                    <p className="text-[10px] text-slate-500">Synthesizing competitors databases & safety compliance limits...</p>
                  </div>
                )}

                {aiReport && (
                  <div className="space-y-4 text-xs">
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-[#0f172a]/60 p-2.5">
                        <p className="text-2xl font-extrabold text-primary font-poppins">{aiReport.startupScore}%</p>
                        <p className="text-[9px] text-slate-400 uppercase font-semibold">Startup Score</p>
                      </div>
                      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-[#0f172a]/60 p-2.5">
                        <p className="text-2xl font-extrabold text-accent font-poppins">{aiReport.readinessScore}%</p>
                        <p className="text-[9px] text-slate-400 uppercase font-semibold">Funding Readiness</p>
                      </div>
                    </div>

                    <div>
                      <span className="font-bold text-slate-900 dark:text-white text-[10px] block mb-1">AI Pitch Improvement Suggestions:</span>
                      <ul className="space-y-1 text-[10px] text-slate-500 list-disc pl-4">
                        {aiReport.improvements.map((imp: string, i: number) => (
                          <li key={i}>{imp}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl bg-red-500/10 border border-red-500/20 p-2.5 flex items-start gap-2 text-[10px] text-red-600 dark:text-red-400">
                      <AlertTriangle size={14} className="shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold">Risk Factors identified:</span>
                        <ul className="space-y-0.5 list-disc pl-3 mt-1">
                          {aiReport.risks.map((r: string, i: number) => (
                            <li key={i}>{r}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div>
                      <span className="font-bold text-slate-900 dark:text-white text-[10px] block mb-1">Recommended Backers:</span>
                      <ul className="space-y-0.5 text-[9px] text-slate-500">
                        {aiReport.investors.map((inv: string, i: number) => (
                          <li key={i} className="flex items-center gap-1">⚡ {inv}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Discover() {
  return (
    <AuthProvider>
      <div className="flex min-h-screen flex-col bg-[#f8fafc] text-[#0f172a] dark:bg-[#090d16] dark:text-[#f8fafc] transition-colors duration-300">
        <Navbar />
        <DiscoverContent />
        <Footer />
      </div>
    </AuthProvider>
  );
}
