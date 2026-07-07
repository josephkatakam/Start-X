'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth, UserRole } from '../lib/AuthContext';
import { Sun, Moon, Bell, MessageSquare, Briefcase, Award, Users, Menu, X, LogOut, Check } from 'lucide-react';

export default function Navbar() {
  const { user, logout, switchRole } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);

  // Initialize Theme from localStorage or prefers-color-scheme
  useEffect(() => {
    const root = window.document.documentElement;
    const initialDark = localStorage.getItem('theme') === 'dark' || 
      (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    
    if (initialDark) {
      root.classList.add('dark');
      setDarkMode(true);
    } else {
      root.classList.remove('dark');
      setDarkMode(false);
    }
  }, []);

  const toggleDarkMode = () => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setDarkMode(false);
    } else {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setDarkMode(true);
    }
  };

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const navLinks = [
    { name: 'Startups', href: '/startups' },
    { name: 'Investors', href: '/investors' },
    { name: 'Mentors', href: '/mentors' },
    { name: 'Community', href: '/community' },
    { name: 'Events', href: '/events' },
    { name: 'Resources', href: '/resources' },
    { name: 'About', href: '/about' },
    { name: 'Features', href: '/features' },
    { name: 'Contact', href: '/contact' },
  ];

  const roles: UserRole[] = ['FOUNDER', 'ENTREPRENEUR', 'INVESTOR', 'MENTOR', 'INCUBATOR', 'ADMIN'];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#090d16]/80 transition-colors duration-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-primary to-secondary text-white font-bold text-lg shadow-md shadow-primary/20">
                X
              </span>
              <span className="font-poppins text-xl font-bold tracking-tight bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Start X
              </span>
            </Link>
            
            {/* Desktop Navigation Left (Public/Common Links) */}
            <div className="hidden lg:ml-6 xl:ml-8 lg:flex lg:space-x-1 xl:space-x-2">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`rounded-lg px-2.5 py-2 text-xs font-semibold tracking-tight transition-all ${
                      isActive
                        ? 'text-primary dark:text-secondary bg-slate-100/50 dark:bg-slate-800/40'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800/20'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Right Side Buttons (Auth / Action Tools) */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Dark Mode Button */}
            <button
              onClick={toggleDarkMode}
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100 transition-all"
              aria-label="Toggle Theme"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {user ? (
              // Authenticated User Panel
              <div className="flex items-center gap-2 sm:gap-3">
                {/* Notifications link */}
                <Link
                  href="/notifications"
                  className={`rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100 relative ${
                    pathname === '/notifications' ? 'text-primary dark:text-secondary' : ''
                  }`}
                  title="Notifications"
                >
                  <Bell size={18} />
                  <span className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
                </Link>

                {/* Chat link */}
                <Link
                  href="/messages"
                  className={`rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100 relative ${
                    pathname === '/messages' ? 'text-primary dark:text-secondary' : ''
                  }`}
                  title="Messages"
                >
                  <MessageSquare size={18} />
                  <span className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-accent" />
                </Link>


                {/* Dashboard Shortcut */}
                <Link
                  href="/dashboard"
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold bg-primary/10 text-primary dark:bg-secondary/10 dark:text-secondary border border-primary/20 dark:border-secondary/20 hover:bg-primary/20 dark:hover:bg-secondary/20 transition-all ${
                    pathname === '/dashboard' ? 'ring-2 ring-primary/40 dark:ring-secondary/40' : ''
                  }`}
                >
                  <Briefcase size={14} />
                  <span className="hidden sm:inline">Dashboard</span>
                </Link>

                {/* Role Switcher (For testing/demoing different dashboard roles easily) */}
                <div className="relative">
                  <button
                    onClick={() => {
                      setRoleDropdownOpen(!roleDropdownOpen);
                      setProfileDropdownOpen(false);
                    }}
                    className="flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] hover:bg-slate-50 dark:hover:bg-slate-800 transition-all text-slate-700 dark:text-slate-300"
                  >
                    <span>{user.role}</span>
                    <span className="text-[10px] text-slate-400">▼</span>
                  </button>

                  {roleDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-48 origin-top-right rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-1 shadow-lg ring-1 ring-black/5 z-50">
                      <div className="px-3 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        Demo Active Role
                      </div>
                      {roles.map((r) => (
                        <button
                          key={r}
                          onClick={() => {
                            switchRole(r);
                            setRoleDropdownOpen(false);
                            router.push('/dashboard');
                          }}
                          className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
                        >
                          <span>{r}</span>
                          {user.role === r && <Check size={12} className="text-accent" />}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Profile Avatar & Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => {
                      setProfileDropdownOpen(!profileDropdownOpen);
                      setRoleDropdownOpen(false);
                    }}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-200 dark:bg-slate-800 border-2 border-primary/20 dark:border-secondary/20 overflow-hidden"
                  >
                    <span className="text-xs font-bold text-slate-600 dark:text-slate-300 uppercase">
                      {user.fullName.substring(0, 2)}
                    </span>
                  </button>

                  {profileDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-56 origin-top-right rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-1.5 shadow-xl ring-1 ring-black/5 z-50">
                      <div className="border-b border-slate-100 dark:border-slate-800 px-3 py-2.5">
                        <p className="text-xs font-semibold text-slate-900 dark:text-slate-100 leading-none">{user.fullName}</p>
                        <p className="text-[10px] text-slate-500 mt-1 truncate">{user.email}</p>
                      </div>
                      <Link
                        href="/profile"
                        onClick={() => setProfileDropdownOpen(false)}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all mt-1"
                      >
                        Profile Settings
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 transition-all mt-1"
                      >
                        <LogOut size={12} />
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              // Unauthenticated Register/Login buttons
              <div className="flex items-center gap-2">
                <Link
                  href="/auth?mode=login"
                  className="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 transition-all"
                >
                  Sign In
                </Link>
                <Link
                  href="/auth?mode=signup"
                  className="rounded-lg bg-primary px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-primary-hover shadow-primary/20 transition-all hover:scale-[1.02]"
                >
                  Join Now
                </Link>
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100 md:hidden transition-all"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#090d16] px-4 py-3 md:hidden space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              {link.name}
            </Link>
          ))}
          {user && (
            <div className="border-t border-slate-100 dark:border-slate-800 pt-2 mt-2 space-y-1">
              <Link
                href="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-lg px-3 py-2 text-sm font-medium text-primary dark:text-secondary hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Dashboard
              </Link>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleLogout();
                }}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20"
              >
                <LogOut size={14} />
                Logout
              </button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
