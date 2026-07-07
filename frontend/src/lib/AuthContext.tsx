'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { request } from './api';

export type UserRole = 'FOUNDER' | 'ENTREPRENEUR' | 'INVESTOR' | 'MENTOR' | 'INCUBATOR' | 'ADMIN';

export interface User {
  id: string;
  email: string;
  role: UserRole;
  fullName: string;
  profile?: any;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  socialLogin: (provider: 'google' | 'github') => Promise<void>;
  register: (email: string, fullName: string, role: UserRole) => Promise<void>;
  logout: () => void;
  switchRole: (role: UserRole) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Initialize and load user from cache
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const cachedUser = localStorage.getItem('user');
        const token = localStorage.getItem('accessToken');

        if (cachedUser && token) {
          setUser(JSON.parse(cachedUser));
          
          // Try to fetch latest details from backend if connected
          try {
            const freshUser = await request('/auth/profile');
            if (freshUser) {
              const formatted = {
                id: freshUser.id,
                email: freshUser.email,
                role: freshUser.role,
                fullName: freshUser.profile?.fullName || 'User Name',
                profile: freshUser.profile,
              };
              setUser(formatted);
              localStorage.setItem('user', JSON.stringify(formatted));
            }
          } catch (e) {
            // Backend offline, keep cached user
          }
        }
      } catch (err) {
        console.error('Failed to load cached auth', err);
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      try {
        const res = await request('/auth/login', {
          method: 'POST',
          body: JSON.stringify({ email, password }),
        });

        localStorage.setItem('accessToken', res.accessToken);
        localStorage.setItem('refreshToken', res.refreshToken);
        localStorage.setItem('user', JSON.stringify(res.user));
        setUser(res.user);
      } catch (backendError) {
        console.warn('Backend authentication failed, utilizing simulated client login');
        // Client Fallback login
        let mockRole: UserRole = 'FOUNDER';
        let fullName = 'Sarah Chen';

        if (email.includes('investor')) {
          mockRole = 'INVESTOR';
          fullName = 'David Drummond';
        } else if (email.includes('mentor')) {
          mockRole = 'MENTOR';
          fullName = 'Dr. Aris Thorne';
        } else if (email.includes('admin')) {
          mockRole = 'ADMIN';
          fullName = 'Alexander Wright';
        } else if (email.includes('entrepreneur')) {
          mockRole = 'ENTREPRENEUR';
          fullName = 'Jordan Mercer';
        } else if (email.includes('incubator')) {
          mockRole = 'INCUBATOR';
          fullName = 'Venture Launchpad';
        }

        const mockUser: User = {
          id: 'mock-' + Math.random().toString(36).substring(2, 9),
          email,
          role: mockRole,
          fullName,
        };

        localStorage.setItem('accessToken', 'mock-access-token');
        localStorage.setItem('refreshToken', 'mock-refresh-token');
        localStorage.setItem('user', JSON.stringify(mockUser));
        setUser(mockUser);
      }
    } finally {
      setLoading(false);
    }
  };

  const socialLogin = async (provider: 'google' | 'github') => {
    setLoading(true);
    // Simulate social login integration
    const mockUser: User = {
      id: `social-${Math.random().toString(36).substring(2, 9)}`,
      email: `${provider}-user@example.com`,
      role: 'FOUNDER',
      fullName: provider === 'google' ? 'Google Explorer' : 'GitHub Developer',
    };
    localStorage.setItem('accessToken', 'mock-social-token');
    localStorage.setItem('user', JSON.stringify(mockUser));
    setUser(mockUser);
    setLoading(false);
  };

  const register = async (email: string, fullName: string, role: UserRole) => {
    setLoading(true);
    try {
      try {
        const res = await request('/auth/register', {
          method: 'POST',
          body: JSON.stringify({ email, password: 'password123', role, fullName }),
        });

        localStorage.setItem('accessToken', res.accessToken);
        localStorage.setItem('refreshToken', res.refreshToken);
        localStorage.setItem('user', JSON.stringify(res.user));
        setUser(res.user);
      } catch (backendError) {
        console.warn('Backend registration failed, utilizing simulated client register');
        const mockUser: User = {
          id: 'mock-' + Math.random().toString(36).substring(2, 9),
          email,
          role,
          fullName,
        };
        localStorage.setItem('accessToken', 'mock-access-token');
        localStorage.setItem('user', JSON.stringify(mockUser));
        setUser(mockUser);
      }
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
    setUser(null);
  };

  const switchRole = (newRole: UserRole) => {
    if (!user) return;
    const updatedUser = { ...user, role: newRole };
    localStorage.setItem('user', JSON.stringify(updatedUser));
    setUser(updatedUser);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, socialLogin, register, logout, switchRole }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
