'use client';

import React, { useState } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { AuthProvider, useAuth } from '../../lib/AuthContext';
import { MOCK_COMMUNITY_POSTS, MOCK_COMMUNITY_POLLS } from '../../lib/api';
import { MessageSquare, ThumbsUp, Send, Users, Sparkles, BarChart2 } from 'lucide-react';

export default function Community() {
  const [posts, setPosts] = useState(MOCK_COMMUNITY_POSTS);
  const [polls, setPolls] = useState(MOCK_COMMUNITY_POLLS);
  
  // Category tabs
  const [activeCategory, setActiveCategory] = useState<'All' | 'Founders' | 'Investors'>('All');

  // Input states
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostCategory, setNewPostCategory] = useState<'Founders' | 'Investors'>('Founders');
  const [postSuccess, setPostSuccess] = useState('');

  // Poll state
  const [votedPollId, setVotedPollId] = useState<string | null>(null);
  const [selectedPollOption, setSelectedPollOption] = useState<number | null>(null);

  // Comments state
  const [replyInputs, setReplyInputs] = useState<{ [postId: string]: string }>({});

  const filteredPosts = posts.filter(p => activeCategory === 'All' || p.category === activeCategory);

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostTitle || !newPostContent) return;

    const added = {
      id: 'p-' + Math.random().toString(),
      author: 'You',
      role: 'FOUNDER',
      avatar: 'U',
      title: newPostTitle,
      content: newPostContent,
      category: newPostCategory,
      likes: 0,
      replies: [],
      time: 'Just now'
    };

    setPosts([added, ...posts]);
    setNewPostTitle('');
    setNewPostContent('');
    setPostSuccess('Community discussion post created!');
    setTimeout(() => setPostSuccess(''), 3000);
  };

  const handleLikePost = (postId: string) => {
    setPosts(posts.map(p => p.id === postId ? { ...p, likes: p.likes + 1 } : p));
  };

  const handleAddReply = (postId: string, e: React.FormEvent) => {
    e.preventDefault();
    const commentText = replyInputs[postId];
    if (!commentText || !commentText.trim()) return;

    setPosts(posts.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          replies: [
            ...p.replies,
            { author: 'You', role: 'FOUNDER', avatar: 'U', content: commentText, time: 'Just now' }
          ]
        };
      }
      return p;
    }));

    setReplyInputs({
      ...replyInputs,
      [postId]: ''
    });
  };

  const handleVotePoll = (pollId: string, idx: number) => {
    if (votedPollId === pollId) return;

    setVotedPollId(pollId);
    setSelectedPollOption(idx);
    setPolls(polls.map(p => {
      if (p.id === pollId) {
        return {
          ...p,
          options: p.options.map((opt, i) => i === idx ? { ...opt, votes: opt.votes + 1 } : opt)
        };
      }
      return p;
    }));
  };

  return (
    <AuthProvider>
      <div className="flex min-h-screen flex-col bg-[#f8fafc] text-[#0f172a] dark:bg-[#090d16] dark:text-[#f8fafc] transition-colors duration-300">
        <Navbar />

        <div className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="font-poppins text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
              <Users className="text-primary" />
              <span>Community Forum</span>
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Ask questions, take part in ecosystem polls, and collaborate on project opportunities.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left/Middle: Discussions and Create Form */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Category tabs */}
              <div className="flex gap-4 border-b border-slate-200 dark:border-slate-800 text-xs font-semibold">
                {['All', 'Founders', 'Investors'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat as any)}
                    className={`pb-2 border-b-2 transition-all ${
                      activeCategory === cat
                        ? 'border-primary text-primary dark:border-secondary dark:text-secondary'
                        : 'border-transparent text-slate-400 hover:text-slate-700'
                    }`}
                  >
                    {cat} Group
                  </button>
                ))}
              </div>

              {/* Create post form */}
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-5 shadow-sm space-y-4">
                <h3 className="text-xs font-bold font-poppins uppercase tracking-wider text-slate-400">Start new discussion</h3>
                {postSuccess && (
                  <div className="rounded-xl border border-accent/20 bg-accent/15 px-4 py-2.5 text-xs text-accent font-semibold">
                    {postSuccess}
                  </div>
                )}
                <form onSubmit={handleCreatePost} className="space-y-3 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      type="text"
                      required
                      placeholder="Title of your question..."
                      value={newPostTitle}
                      onChange={(e) => setNewPostTitle(e.target.value)}
                      className="sm:col-span-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2 px-3 outline-none"
                    />
                    <select
                      value={newPostCategory}
                      onChange={(e) => setNewPostCategory(e.target.value as any)}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] py-2 px-3 outline-none"
                    >
                      <option value="Founders">Founders Channel</option>
                      <option value="Investors">Investors Channel</option>
                    </select>
                  </div>
                  <textarea
                    required
                    rows={2}
                    placeholder="Provide additional details or context for the network..."
                    value={newPostContent}
                    onChange={(e) => setNewPostContent(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2.5 px-3 outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-white hover:bg-primary-hover shadow-sm flex items-center gap-1.5 ml-auto"
                  >
                    <Send size={12} />
                    <span>Post Thread</span>
                  </button>
                </form>
              </div>

              {/* Discussions List */}
              <div className="space-y-4">
                {filteredPosts.map((post) => (
                  <div key={post.id} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-5 shadow-sm space-y-4">
                    <div className="flex justify-between items-center">
                      <div className="flex gap-2 items-center">
                        <div className="h-7 w-7 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold text-[10px]">
                          {post.avatar}
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-slate-850 dark:text-slate-100 leading-none">{post.author}</p>
                          <p className="text-[8px] text-slate-400 mt-1 uppercase font-semibold">{post.role} • {post.time}</p>
                        </div>
                      </div>
                      <span className="rounded bg-slate-50 dark:bg-slate-800 px-2 py-0.5 text-[8px] font-bold text-slate-500 uppercase tracking-wider">
                        {post.category}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-poppins text-xs font-bold leading-snug">{post.title}</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 font-light leading-relaxed">{post.content}</p>
                    </div>

                    {/* Likes & replies triggers */}
                    <div className="flex items-center gap-4 text-[10px] text-slate-400 border-y border-slate-100 dark:border-slate-800/80 py-2.5">
                      <button onClick={() => handleLikePost(post.id)} className="flex items-center gap-1 hover:text-primary transition-colors">
                        <ThumbsUp size={12} />
                        <span>{post.likes} Likes</span>
                      </button>
                      <div className="flex items-center gap-1">
                        <MessageSquare size={12} />
                        <span>{post.replies.length} Comments</span>
                      </div>
                    </div>

                    {/* Comments section */}
                    {post.replies.length > 0 && (
                      <div className="space-y-3 pl-4 border-l border-slate-100 dark:border-slate-850">
                        {post.replies.map((rep, rIdx) => (
                          <div key={rIdx} className="space-y-1 text-xs">
                            <div className="flex justify-between items-center">
                              <span className="font-bold text-[10px]">{rep.author} ({rep.role})</span>
                              <span className="text-[8px] text-slate-450">{rep.time}</span>
                            </div>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal font-light">{rep.content}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Add reply form */}
                    <form onSubmit={(e) => handleAddReply(post.id, e)} className="flex gap-2 items-center">
                      <input
                        type="text"
                        placeholder="Write a constructive reply..."
                        value={replyInputs[post.id] || ''}
                        onChange={(e) => setReplyInputs({ ...replyInputs, [post.id]: e.target.value })}
                        className="flex-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2 px-3 text-xs outline-none"
                      />
                      <button type="submit" className="rounded-lg p-2 bg-slate-100 dark:bg-slate-850 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-650 dark:text-slate-350">
                        <Send size={12} />
                      </button>
                    </form>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side Column: Active Polls & Group Cards */}
            <div className="space-y-6">
              
              {/* Polls Card */}
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-1.5 text-secondary">
                  <BarChart2 size={16} />
                  <h3 className="font-poppins text-xs font-bold uppercase tracking-wider text-slate-400">Weekly Ecosystem Poll</h3>
                </div>
                
                {polls.map((poll) => {
                  const totalVotes = poll.options.reduce((sum, opt) => sum + opt.votes, 0);
                  const isVoted = votedPollId === poll.id;
                  
                  return (
                    <div key={poll.id} className="space-y-3 text-xs">
                      <h4 className="font-bold leading-snug">{poll.question}</h4>
                      <div className="space-y-2">
                        {poll.options.map((opt, oIdx) => {
                          const percent = totalVotes > 0 ? Math.round((opt.votes / totalVotes) * 100) : 0;
                          const wasSelected = selectedPollOption === oIdx;
                          return (
                            <button
                              key={oIdx}
                              disabled={isVoted}
                              onClick={() => handleVotePoll(poll.id, oIdx)}
                              className={`w-full relative rounded-xl border p-3 text-left overflow-hidden transition-all ${
                                isVoted 
                                  ? 'border-slate-200/50 dark:border-slate-800 cursor-default'
                                  : 'border-slate-200 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800'
                              }`}
                            >
                              {/* Background vote visual bar overlay */}
                              {isVoted && (
                                <div
                                  className={`absolute left-0 top-0 bottom-0 -z-10 transition-all duration-700 ${
                                    wasSelected ? 'bg-primary/15 dark:bg-secondary/15' : 'bg-slate-100/50 dark:bg-slate-900/30'
                                  }`}
                                  style={{ width: `${percent}%` }}
                                />
                              )}
                              <div className="flex justify-between items-center text-[10px] font-semibold">
                                <span className={wasSelected ? 'text-primary dark:text-secondary font-bold' : ''}>{opt.text}</span>
                                {isVoted && <span>{percent}% ({opt.votes})</span>}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                      {isVoted && (
                        <p className="text-[9px] text-slate-450 text-center font-medium italic">Your ecosystem vote was registered. Total votes: {totalVotes}</p>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Group Cards */}
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-5 shadow-sm space-y-4 text-xs">
                <h3 className="font-bold uppercase tracking-wider text-slate-400">Featured Network Hubs</h3>
                <div className="space-y-3">
                  <div className="rounded-xl border border-slate-100 dark:border-slate-800/80 p-3 flex justify-between items-center">
                    <div>
                      <h4 className="font-bold leading-tight">Y-Combinator Alumni Hub</h4>
                      <p className="text-[8px] text-slate-405 mt-0.5">245 active founders</p>
                    </div>
                    <span className="rounded bg-accent/15 text-accent text-[8px] font-bold px-1.5 py-0.5 uppercase">Join Hub</span>
                  </div>
                  <div className="rounded-xl border border-slate-100 dark:border-slate-800/80 p-3 flex justify-between items-center">
                    <div>
                      <h4 className="font-bold leading-tight">BioTech Seed Syndicates</h4>
                      <p className="text-[8px] text-slate-405 mt-0.5">86 angel backers</p>
                    </div>
                    <span className="rounded bg-accent/15 text-accent text-[8px] font-bold px-1.5 py-0.5 uppercase">Join Hub</span>
                  </div>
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
