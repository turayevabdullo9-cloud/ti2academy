/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { 
  LayoutDashboard, 
  Users, 
  GraduationCap, 
  CalendarCheck, 
  Wallet, 
  BookOpen, 
  Calendar, 
  Cpu, 
  History,
  Sparkles,
  LogOut
} from 'lucide-react';
import { UserRole } from '../types';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface SidebarProps {
  currentRole: UserRole;
  isDark: boolean;
  onLogout: () => void;
}

export const SIDEBAR_ITEMS = [
  { id: 'dashboard', label: 'Boshqaruv Paneli', icon: LayoutDashboard, roles: ['SuperAdmin', 'Administrator', 'Teacher', 'Student'] },
  { id: 'students', label: 'Talabalar', icon: Users, roles: ['SuperAdmin', 'Administrator'] },
  { id: 'groups', label: 'Guruhlar', icon: GraduationCap, roles: ['SuperAdmin', 'Administrator'] },
  { id: 'attendance', label: 'Davomat', icon: CalendarCheck, roles: ['SuperAdmin', 'Administrator'] },
  { id: 'finance', label: 'Moliya & Maosh', icon: Wallet, roles: ['SuperAdmin'] }, // Only SuperAdmin sees sensitive finances
  { id: 'teachers', label: 'O‘qituvchilar', icon: BookOpen, roles: ['SuperAdmin', 'Administrator'] },
  { id: 'schedule', label: 'Dars Jadvali', icon: Calendar, roles: ['SuperAdmin', 'Administrator', 'Teacher', 'Student'] },
  { id: 'audit', label: 'Tizim Jurnali', icon: History, roles: ['SuperAdmin'] }
];

export default function Sidebar({ currentRole, isDark, onLogout }: SidebarProps) {
  const pathname = usePathname();

  // Determine active tab based on router pathname
  let activeTab = 'dashboard';
  if (pathname === '/students') activeTab = 'students';
  else if (pathname === '/groups') activeTab = 'groups';
  else if (pathname === '/attendance') activeTab = 'attendance';
  else if (pathname === '/finance') activeTab = 'finance';
  else if (pathname === '/teachers') activeTab = 'teachers';
  else if (pathname === '/schedule') activeTab = 'schedule';
  else if (pathname === '/pricing') activeTab = 'pricing';
  else if (pathname === '/audit') activeTab = 'audit';

  // Filter items based on user role authorization
  const items = SIDEBAR_ITEMS.filter(item => item.roles.includes(currentRole));

  return (
    <aside 
      className={`w-64 max-h-screen sticky top-0 flex flex-col justify-between py-6 px-4 border-r transition-all duration-300 ${
        isDark 
          ? 'bg-slate-900 border-slate-800 text-slate-100' 
          : 'bg-white border-slate-105 text-slate-800'
      }`}
    >
      <div className="flex flex-col gap-8">
        {/* Brand Logo Header */}
        <div className="flex flex-col gap-1 px-2">
          <div>
            <h1 className="font-display font-black text-xl tracking-tight bg-linear-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              TI academy
            </h1>
            <p className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold mt-0.5">
              O'quv Markazi
            </p>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex flex-col gap-1.5 list-none">
          {items.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            const itemPath = item.id === 'dashboard' ? '/' : `/${item.id}`;

            return (
              <li key={item.id}>
                <Link
                  id={`sidebar-btn-${item.id}`}
                  href={itemPath}
                  className={`relative w-full text-left flex items-center gap-3 px-3.5 py-3 rounded-xl font-medium text-sm transition-all cursor-pointer group ${
                    isActive
                      ? isDark 
                        ? 'text-white' 
                        : 'text-emerald-700'
                      : isDark
                        ? 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="active-nav-indicator"
                      className={`absolute inset-0 rounded-xl -z-10 ${
                        isDark ? 'bg-slate-800/80' : 'bg-emerald-50'
                      }`}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <Icon className={`h-4.5 w-4.5 transition-colors ${
                    isActive 
                      ? 'text-emerald-500' 
                      : 'text-slate-400 group-hover:text-slate-500'
                  }`} />
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </nav>
      </div>

      {/* Sidebar Footer detailing metadata */}
      <div className={`flex flex-col gap-3 mt-auto pt-6 border-t px-2 text-[11px] ${
        isDark ? 'border-slate-800 text-slate-500' : 'border-slate-100 text-slate-400'
      }`}>
        <button
          id="btn-sidebar-logout"
          onClick={onLogout}
          className="w-full text-left flex items-center gap-2.5 px-3 py-2.5 rounded-xl font-bold text-xs text-rose-500 hover:bg-rose-500/10 dark:hover:bg-rose-500/5 cursor-pointer transition-all"
        >
          <LogOut className="h-4.5 w-4.5 text-rose-500" />
          <span>Tizimdan Chiqish</span>
        </button>
        <div>
          <p className="font-semibold text-emerald-500">TI academy CRM</p>
          <p className="mt-1 font-mono">Bugun: 2026-06-06</p>
        </div>
      </div>
    </aside>
  );
}
