"use client";

import React, { useEffect, useState } from 'react';
import Sidebar, { SIDEBAR_ITEMS } from './Sidebar';
import Header from './Header';
import LandingPage from './LandingPage';
import { useCRMStore } from '../store/useCRMStore';

interface CrmShellProps {
  children: React.ReactNode;
  activeTab: string;
}

export default function CrmShell({ children, activeTab }: CrmShellProps) {
  const store = useCRMStore();
  const [isDark, setIsDark] = useState<boolean>(true);
  const [sessionChecked, setSessionChecked] = useState<boolean>(false);
  const [loginError, setLoginError] = useState<string>('');

  // 1. Fetch data from backend db.json on initial load
  useEffect(() => {
    store.fetchDatabase();
  }, [store.fetchDatabase]);

  // 2. Load persisted Super Admin session from localStorage
  useEffect(() => {
    const savedCode = localStorage.getItem('ti_academy_super_code');
    if (savedCode === 'superadmin1234') {
      store.setIsLoggedIn(true);
      store.setCurrentRole('SuperAdmin');
    }
    setSessionChecked(true);
  }, []);

  // 3. Sync Dark Mode with body class list for consistent tailwind properties
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  // Login handler
  const handleLogin = (passcode: string) => {
    const trimmed = passcode.trim();
    if (trimmed === 'superadmin1234') {
      localStorage.setItem('ti_academy_super_code', 'superadmin1234');
      store.setIsLoggedIn(true);
      store.setCurrentRole('SuperAdmin');
      setLoginError('');
      store.logAuditAction('Tizim', 'Portal Kirish', 'Asoschi (Super Admin) to‘liq nazorat rejimiga kirdi.');
    } else {
      setLoginError('Xato kirish kodi! Iltimos, Super Admin paroli: superadmin1234 kodini kiriting.');
    }
  };

  // Logout handler
  const handleLogout = () => {
    store.logAuditAction('SuperAdmin', 'Tizimdan Chiqish', 'Foydalanuvchi seansni tugatdi.');
    localStorage.removeItem('ti_academy_super_code');
    store.setIsLoggedIn(false);
    setLoginError('');
  };

  // Loading indicator until session is restored
  if (!sessionChecked) {
    return (
      <div className="min-h-screen bg-[#0b111e] flex items-center justify-center font-sans">
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-emerald-400 font-mono text-xs tracking-widest uppercase">Yuklanmoqda...</p>
        </div>
      </div>
    );
  }

  // Render Login/Landing Page if the Super Admin is not authenticated
  if (!store.isLoggedIn) {
    return (
      <LandingPage
        onLogin={handleLogin}
        isDark={isDark}
        loginError={loginError}
      />
    );
  }

  const activeLabel = SIDEBAR_ITEMS.find(item => item.id === activeTab)?.label || 'Boshqaruv Paneli';

  return (
    <div className={`min-h-screen flex transition-colors duration-300 ${
      isDark ? 'bg-[#0b111e] text-slate-150' : 'bg-slate-50 text-slate-800'
    }`}>
      
      {/* Sidebar navigation */}
      <Sidebar
        currentRole={store.currentRole}
        isDark={isDark}
        onLogout={handleLogout}
      />

      <div className="flex-1 flex flex-col max-h-screen overflow-y-auto">
        {/* Top Header navbar with dynamic state */}
        <Header
          currentTab={activeTab}
          tabLabel={activeLabel}
          currentRole={store.currentRole}
          isDark={isDark}
          setIsDark={setIsDark}
          notifications={store.notifications}
          onLogout={handleLogout}
        />

        {/* Dynamic section injection */}
        <main className="flex-1 p-6 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>

    </div>
  );
}
