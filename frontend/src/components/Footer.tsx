import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full border-t border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#070b12] py-12 transition-colors duration-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-primary to-secondary text-white font-bold text-base shadow-sm">
                X
              </span>
              <span className="font-poppins text-lg font-bold tracking-tight bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Start X
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs leading-relaxed">
              Start X connects passionate early-stage founders with entrepreneurs, investors, and mentors to transform ideas into successful companies.
            </p>
          </div>

          {/* Platform Links Col */}
          <div>
            <h3 className="font-poppins text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">Platform</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="/discover" className="text-xs text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-secondary">
                  Explore Startups
                </Link>
              </li>
              <li>
                <Link href="/events" className="text-xs text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-secondary">
                  Startup Events
                </Link>
              </li>
              <li>
                <Link href="/resources" className="text-xs text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-secondary">
                  Guides & Safe Templates
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-xs text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-secondary">
                  Pricing Plans
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Col */}
          <div>
            <h3 className="font-poppins text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">Legal</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="/privacy" className="text-xs text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-secondary">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-xs text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-secondary">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Support/Contact Col */}
          <div>
            <h3 className="font-poppins text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">Contact & Support</h3>
            <p className="mt-4 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Have questions or feedback? Contact our support team.
            </p>
            <p className="mt-2 text-xs font-semibold text-primary dark:text-secondary">
              <a href="mailto:vineethgaming015@gmail.com" className="hover:underline">
                vineethgaming015@gmail.com
              </a>
            </p>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-100 dark:border-slate-800/60 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-slate-400 dark:text-slate-500">
            &copy; {new Date().getFullYear()} Start X Platform. Built for global builders. All rights reserved.
          </p>
          <div className="flex gap-4">
            <span className="text-[11px] text-slate-400 dark:text-slate-500 cursor-pointer hover:underline">Twitter</span>
            <span className="text-[11px] text-slate-400 dark:text-slate-500 cursor-pointer hover:underline">LinkedIn</span>
            <span className="text-[11px] text-slate-400 dark:text-slate-500 cursor-pointer hover:underline">GitHub</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
