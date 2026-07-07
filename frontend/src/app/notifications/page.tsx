'use client';

import React, { useState } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { AuthProvider } from '../../lib/AuthContext';
import { MOCK_NOTIFICATIONS } from '../../lib/api';
import { Bell, MessageSquare, Calendar, AlertTriangle, ShieldCheck, X } from 'lucide-react';

export default function Notifications() {
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);

  const handleMarkRead = (id: string) => {
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const handleDelete = (id: string) => {
    setNotifications(notifications.filter((n) => n.id !== id));
  };

  const handleClearAll = () => {
    setNotifications([]);
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'MEETING':
        return <Calendar className="text-primary shrink-0" size={16} />;
      case 'MESSAGE':
        return <MessageSquare className="text-accent shrink-0" size={16} />;
      case 'ALERT':
        return <AlertTriangle className="text-amber-500 shrink-0" size={16} />;
      default:
        return <Bell className="text-secondary shrink-0" size={16} />;
    }
  };

  return (
    <AuthProvider>
      <div className="flex min-h-screen flex-col bg-[#f8fafc] text-[#0f172a] dark:bg-[#090d16] dark:text-[#f8fafc] transition-colors duration-300">
        <Navbar />

        <div className="flex-grow max-w-3xl w-full mx-auto px-4 py-8 space-y-6">
          <div className="flex justify-between items-center gap-4">
            <div>
              <h1 className="font-poppins text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
                <Bell className="text-primary animate-swing" />
                <span>Notification Center</span>
              </h1>
              <p className="text-xs text-slate-500 mt-1">
                Manage meeting proposals, incoming message alerts, and AI score reviews.
              </p>
            </div>
            {notifications.length > 0 && (
              <button
                onClick={handleClearAll}
                className="text-[10px] font-bold text-red-500 hover:underline hover:scale-[1.02] transition-all"
              >
                Clear All
              </button>
            )}
          </div>

          <div className="space-y-3">
            {notifications.map((notif) => (
              <div
                key={notif.id}
                onClick={() => handleMarkRead(notif.id)}
                className={`rounded-2xl border p-4.5 shadow-sm transition-all flex items-start gap-4 cursor-pointer relative hover-card ${
                  notif.isRead
                    ? 'border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0f172a] opacity-70'
                    : 'border-primary/25 bg-primary/5 dark:border-secondary/25 dark:bg-secondary/5 font-semibold'
                }`}
              >
                {getIcon(notif.type)}
                <div className="flex-1 min-w-0 pr-4">
                  <div className="flex justify-between items-center text-[10px] text-slate-400">
                    <span>{notif.title}</span>
                    <span>{notif.isRead ? 'Read' : 'Unread'}</span>
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-250 mt-1.5 leading-relaxed font-light">{notif.content}</p>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(notif.id);
                  }}
                  className="absolute right-3.5 top-3.5 rounded-md p-1 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-800 transition-colors"
                >
                  <X size={12} />
                </button>
              </div>
            ))}

            {notifications.length === 0 && (
              <div className="text-center py-16 rounded-3xl border border-dashed border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a]">
                <ShieldCheck className="mx-auto text-slate-400" size={32} />
                <p className="text-xs text-slate-500 mt-2 font-semibold">Your notification center is completely empty!</p>
              </div>
            )}
          </div>
        </div>

        <Footer />
      </div>
    </AuthProvider>
  );
}
