'use client';

import React, { useState } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { AuthProvider, useAuth } from '../../lib/AuthContext';
import { Send, FileCheck, Image, Smile, CheckCheck, Paperclip, MoreVertical, Search } from 'lucide-react';

function MessagesContent() {
  const { user } = useAuth();
  
  // Custom contacts lists
  const [contacts, setContacts] = useState([
    { id: 'c1', name: 'Sarah Chen', role: 'FOUNDER', company: 'NeuroFlow', avatar: 'SC', unread: 0, lastMsg: 'I have uploaded our latest SAFEs valuation caps deck.' },
    { id: 'c2', name: 'David Drummond', role: 'INVESTOR', company: 'Sequoia Labs', avatar: 'DD', unread: 2, lastMsg: 'What is the target customer acquisition pipeline status?' },
    { id: 'c3', name: 'Dr. Aris Thorne', role: 'MENTOR', company: 'MIT Biotech', avatar: 'AT', unread: 0, lastMsg: 'Let\'s review the target affinity data on our weekly call.' },
  ]);

  const [activeContact, setActiveContact] = useState<any>(contacts[0]);

  // Initial messages registry
  const [messagesRegistry, setMessagesRegistry] = useState<{ [key: string]: any[] }>({
    'c1': [
      { id: 'm1', sender: 'c1', content: 'Hi, I saw Sequoia Labs focuses on Seed Stage AI. We just uploaded our Pitch Deck for NeuroFlow.', time: '10:14 AM' },
      { id: 'm2', sender: 'me', content: 'Hi Sarah, thanks for reaching out. The neurotech EEG automation space is indeed interesting. Let me check the deck.', time: '10:30 AM' },
      { id: 'm3', sender: 'c1', content: 'Awesome! I have uploaded our latest SAFEs valuation caps deck as well. Let me know when you are free for a call.', time: '10:32 AM' },
    ],
    'c2': [
      { id: 'm4', sender: 'c2', content: 'Hello Marcus, I reviewed the compliance sandbox pilot program details you sent.', time: 'Yesterday' },
      { id: 'm5', sender: 'c2', content: 'What is the target customer acquisition pipeline status?', time: 'Yesterday' },
    ],
    'c3': [
      { id: 'm6', sender: 'c3', content: 'Hi Elena, let\'s review the target affinity data on our weekly call.', time: 'Monday' },
    ]
  });

  const [currentMessage, setCurrentMessage] = useState('');
  const [typing, setTyping] = useState(false);

  // Send a message
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentMessage.trim()) return;

    const newMsg = {
      id: 'm-new-' + Math.random().toString(),
      sender: 'me',
      content: currentMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const thread = messagesRegistry[activeContact.id] || [];
    setMessagesRegistry({
      ...messagesRegistry,
      [activeContact.id]: [...thread, newMsg],
    });

    // Update contacts list last message preview
    setContacts(
      contacts.map((c) => (c.id === activeContact.id ? { ...c, lastMsg: currentMessage } : c))
    );

    setCurrentMessage('');

    // Trigger mock typing response after 2 seconds
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      const reply = {
        id: 'reply-' + Math.random().toString(),
        sender: activeContact.id,
        content: `Got it! Let me review this and update you shortly. (Simulated Real-Time Response)`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      
      setMessagesRegistry((prev) => ({
        ...prev,
        [activeContact.id]: [...(prev[activeContact.id] || []), reply]
      }));

      setContacts((prevContacts) =>
        prevContacts.map((c) => (c.id === activeContact.id ? { ...c, lastMsg: reply.content } : c))
      );
    }, 2000);
  };

  const activeMessages = messagesRegistry[activeContact.id] || [];

  return (
    <div className="flex-grow flex h-[calc(100vh-64px)] max-w-7xl w-full mx-auto p-4 sm:p-6 transition-colors duration-200">
      <div className="flex w-full rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] overflow-hidden shadow-xl">
        {/* Left Side: Threads List */}
        <div className="w-80 border-r border-slate-200 dark:border-slate-800 flex flex-col">
          <div className="p-4 border-b border-slate-100 dark:border-slate-800">
            <h2 className="font-poppins text-sm font-bold">Conversations</h2>
            <div className="relative text-[10px] mt-3">
              <Search className="absolute left-3 top-2.5 text-slate-400" size={12} />
              <input
                type="text"
                placeholder="Search messages..."
                className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2 pl-9 pr-3 outline-none"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/60 p-2">
            {contacts.map((contact) => (
              <div
                key={contact.id}
                onClick={() => {
                  setActiveContact(contact);
                  // Clear unread count
                  setContacts(contacts.map(c => c.id === contact.id ? { ...c, unread: 0 } : c));
                }}
                className={`flex gap-3 items-center rounded-xl p-3.5 cursor-pointer transition-all ${
                  activeContact.id === contact.id
                    ? 'bg-primary/10 dark:bg-secondary/10'
                    : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                }`}
              >
                <div className="h-9 w-9 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center font-bold text-xs">
                  {contact.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center">
                    <h4 className="text-xs font-bold leading-none">{contact.name}</h4>
                    {contact.unread > 0 && (
                      <span className="rounded-full bg-primary text-white text-[8px] font-bold px-1.5 py-0.5 leading-none">
                        {contact.unread}
                      </span>
                    )}
                  </div>
                  <p className="text-[9px] text-slate-400 mt-1 truncate">{contact.company}</p>
                  <p className="text-[10px] text-slate-500 mt-2 truncate font-light leading-snug">{contact.lastMsg}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Chat Window */}
        <div className="flex-grow flex flex-col bg-slate-50/50 dark:bg-[#070b12]/30">
          {/* Header */}
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center font-bold text-xs">
                {activeContact.avatar}
              </div>
              <div>
                <h3 className="text-xs font-bold leading-none">{activeContact.name}</h3>
                <p className="text-[9px] text-slate-400 mt-1">{activeContact.role} • {activeContact.company}</p>
              </div>
            </div>
            <button className="rounded-lg p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-800">
              <MoreVertical size={16} />
            </button>
          </div>

          {/* Messages Body */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            {activeMessages.map((msg: any) => {
              const isMe = msg.sender === 'me';
              return (
                <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                  <div className="max-w-[70%] space-y-1">
                    <div
                      className={`rounded-2xl px-4 py-2.5 text-xs leading-relaxed ${
                        isMe
                          ? 'bg-primary text-white rounded-tr-none'
                          : 'bg-white dark:bg-[#0f172a] text-slate-800 dark:text-slate-200 rounded-tl-none border border-slate-200 dark:border-slate-800'
                      }`}
                    >
                      {msg.content}
                    </div>
                    <div className={`flex items-center gap-1 text-[9px] text-slate-400 ${isMe ? 'justify-end' : 'justify-start'}`}>
                      <span>{msg.time}</span>
                      {isMe && <CheckCheck size={10} className="text-accent" />}
                    </div>
                  </div>
                </div>
              );
            })}

            {typing && (
              <div className="flex justify-start">
                <div className="rounded-2xl px-4 py-2.5 bg-white dark:bg-[#0f172a] text-slate-400 border border-slate-200 dark:border-slate-800 text-[10px] italic">
                  {activeContact.name} is typing...
                </div>
              </div>
            )}
          </div>

          {/* Footer Input */}
          <form onSubmit={handleSendMessage} className="p-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] flex items-center gap-2">
            <button type="button" className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-700">
              <Paperclip size={16} />
            </button>
            <input
              type="text"
              placeholder="Type message here..."
              value={currentMessage}
              onChange={(e) => setCurrentMessage(e.target.value)}
              className="flex-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent py-2.5 px-4 text-xs outline-none"
            />
            <button type="button" className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-700">
              <Smile size={16} />
            </button>
            <button
              type="submit"
              className="rounded-xl bg-primary p-2.5 text-white hover:bg-primary-hover shadow-sm"
            >
              <Send size={14} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function Messages() {
  return (
    <AuthProvider>
      <div className="flex min-h-screen flex-col bg-[#f8fafc] text-[#0f172a] dark:bg-[#090d16] dark:text-[#f8fafc] transition-colors duration-300">
        <Navbar />
        <MessagesContent />
      </div>
    </AuthProvider>
  );
}
