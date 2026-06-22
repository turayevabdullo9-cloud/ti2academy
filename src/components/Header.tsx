/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  Sun, 
  Moon, 
  Bell, 
  Check, 
  User, 
  LogOut,
  BellRing
} from 'lucide-react';
import { UserRole, NotificationLog } from '../types';

interface HeaderProps {
  currentTab: string;
  tabLabel: string;
  currentRole: UserRole;
  isDark: boolean;
  setIsDark: (dark: boolean) => void;
  notifications: NotificationLog[];
  onLogout: () => void;
}

export default function Header({
  currentTab,
  tabLabel,
  currentRole,
  isDark,
  setIsDark,
  notifications,
  onLogout
}: HeaderProps) {
  const [showNotifMenu, setShowNotifMenu] = useState(false);
  
  const unreadCount = notifications.filter(n => n.status === 'Yuborildi').length;

  // Render role text and avatar based on active credentials
  const getRoleDisplay = () => {
    switch(currentRole) {
      case 'Student':
        return { label: 'Abdulloh To‘rayev', sub: 'Talaba Shaxsiy Kabineti', grad: 'from-emerald-500 to-teal-500' };
      case 'Teacher':
        return { label: 'Dilshod Raxmonov', sub: 'O‘qituvchi / Mentor', grad: 'from-indigo-500 to-purple-500' };
      case 'Administrator':
        return { label: 'Menejer (Admin)', sub: 'Tizim Administratori', grad: 'from-cyan-500 to-blue-500' };
      case 'SuperAdmin':
        return { label: 'Asoschi (Super Admin)', sub: 'Boshqaruv & Moliya', grad: 'from-amber-500 to-orange-500' };
    }
  };

  const display = getRoleDisplay();

  return (
    <header className={`sticky top-0 z-40 w-full flex items-center justify-between px-6 py-4.5 transition-all ${
      isDark 
        ? 'glass-header-dark border-b border-slate-800 bg-[#0b111e]/80 backdrop-blur-md' 
        : 'glass-header-light border-b border-slate-100 bg-white/80 backdrop-blur-md'
    }`}>
      {/* Title block */}
      <div>
        <h2 className={`text-base font-bold font-display tracking-tight ${isDark ? 'text-white' : 'text-slate-800'}`}>
          {tabLabel}
        </h2>
        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-none mt-1">TI academy IT Center CRM</p>
      </div>

      {/* Right control utilities bar */}
      <div className="flex items-center gap-3">
        
        {/* Theme Toggle Button */}
        <button
          id="btn-header-theme-toggle"
          onClick={() => setIsDark(!isDark)}
          className={`p-2 rounded-xl border transition-all cursor-pointer ${
            isDark 
              ? 'bg-slate-800 border-slate-700 text-amber-400 hover:bg-slate-700' 
              : 'bg-slate-50 border-slate-200 text-slate-650 hover:bg-slate-100'
          }`}
          title={isDark ? "Yorug' rejimga o'tish" : "Tungi rejimga o'tish"}
        >
          {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>

        {/* Live Notification Indicator drop panel */}
        <div className="relative">
          <button
            id="btn-header-notifications"
            onClick={() => setShowNotifMenu(!showNotifMenu)}
            className={`p-2 rounded-xl border relative transition-all cursor-pointer ${
              isDark 
                ? 'bg-slate-805 border-slate-700 text-slate-350 hover:bg-slate-700' 
                : 'bg-slate-50 border-slate-205 text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 h-1.5 w-1.5 rounded-full bg-rose-500 ring-2 ring-rose-450 animate-pulse" />
            )}
          </button>

          {showNotifMenu && (
            <div className={`absolute right-0 mt-3 w-80 rounded-2xl border p-4 shadow-lg z-50 transition-all ${
              isDark 
                ? 'bg-slate-900 border-slate-800 text-white' 
                : 'bg-white border-slate-200 text-slate-850'
            }`}>
              <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800 mb-2">
                <span className="font-semibold text-xs flex items-center gap-1.5">
                  <BellRing className="h-3.5 w-3.5 text-emerald-400" />
                  Xabarlar Arxivi
                </span>
                <span className="text-[10px] bg-emerald-500/10 text-emerald-500 px-2.5 py-0.5 rounded-full font-mono">
                  {unreadCount} yuborildi
                </span>
              </div>
              <div className="max-h-60 overflow-y-auto flex flex-col gap-2">
                {notifications.slice(0, 4).map((notif) => (
                  <div 
                    key={notif.id} 
                    className={`p-2.5 rounded-xl text-[11px] transition-colors border ${
                      isDark 
                        ? 'hover:bg-slate-800/40 border-slate-850 bg-slate-900/50 text-slate-300' 
                        : 'hover:bg-slate-50 border-slate-100 bg-slate-50/20 text-slate-700'
                    }`}
                  >
                    <div className="flex justify-between font-bold text-slate-400 text-[9px] mb-1">
                      <span>{notif.category}</span>
                      <span>{notif.sentAt}</span>
                    </div>
                    <p className="line-clamp-2 leading-relaxed">
                      {notif.message}
                    </p>
                  </div>
                ))}
              </div>
              <div className="pt-2 border-t border-slate-200 dark:border-slate-800 mt-2 text-center">
                <p className="text-[10px] text-slate-400">Arxivlangan SMSlar kiritilish tarixi bo‘yicha saqlangan.</p>
              </div>
            </div>
          )}
        </div>

        {/* LOGGED PREVIEW USER BADGE WIDGET */}
        <div className={`flex items-center gap-2.5 pl-2.5 pr-4 py-1.5 border rounded-full transition-all ${
          isDark 
            ? 'bg-slate-900 border-slate-800 text-white' 
            : 'bg-white border-slate-205 text-slate-705'
        }`}>
          <div className={`h-6.5 w-6.5 rounded-full bg-gradient-to-tr ${display.grad} flex items-center justify-center text-white text-xs font-bold uppercase`}>
            {currentRole[0]}
          </div>
          <div className="text-left hidden sm:block leading-none">
            <span className="text-[11px] font-bold block">{display.label}</span>
            <span className="text-[9px] text-emerald-500 block leading-none mt-1 font-semibold">{display.sub}</span>
          </div>
        </div>

        {/* Quick logout trigger icon for fast switching */}
        <button
          id="btn-header-quick-logout"
          onClick={onLogout}
          className={`p-2 rounded-xl border transition-all cursor-pointer ${
            isDark 
              ? 'bg-rose-500/10 border-rose-500/10 text-rose-500 hover:bg-rose-500/20' 
              : 'bg-slate-50 border-slate-200 text-rose-500 hover:bg-rose-50'
          }`}
          title="Tizimdan Chiqish"
        >
          <LogOut className="h-4 w-4" />
        </button>

      </div>
    </header>
  );
}
