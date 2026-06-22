/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  Users, 
  GraduationCap, 
  BookOpen, 
  CheckCircle, 
  CircleDollarSign,
  AlertTriangle,
  ArrowUpRight,
  TrendingUp,
  Clock,
  ExternalLink,
  ShieldCheck,
  Send,
  MessageCircle,
  Database
} from 'lucide-react';
import { Student, Group, Teacher, Payment, Expense, SalaryPayment, AuditLog, UserRole } from '../types';

interface DashboardViewProps {
  students: Student[];
  groups: Group[];
  teachers: Teacher[];
  payments: Payment[];
  expenses: Expense[];
  salaryPayments: SalaryPayment[];
  auditLogs: AuditLog[];
  isDark: boolean;
  onNavigate: (tab: string) => void;
  triggerBackup: () => void;
  backupSuccess: boolean;
  currentRole: UserRole;
}

export default function DashboardView({
  students,
  groups,
  teachers,
  payments,
  expenses,
  salaryPayments,
  auditLogs,
  isDark,
  onNavigate,
  triggerBackup,
  backupSuccess,
  currentRole
}: DashboardViewProps) {
  const [activeFinanceChart, setActiveFinanceChart] = useState<'income' | 'balance'>('income');

  const isAdminOnly = currentRole === 'Administrator';

  // Compute stats
  const totalStudents = students.length;
  const activeGroupsCount = groups.filter(g => g.isActive).length;
  const teachersCount = teachers.length;

  // Let's compute default monthly earnings for June (or total payments)
  const totalReceived = payments.reduce((sum, p) => sum + p.amount, 0);
  const totalExpenses = expenses.reduce((sum, ex) => sum + ex.amount, 0);
  const totalSalaries = salaryPayments.reduce((sum, sp) => sum + sp.totalPaid, 0);
  const netProfit = totalReceived - (totalExpenses + totalSalaries);

  // Debt calculations
  const debtStudents = students.filter(s => s.balance < 0);
  const debtStudentsCount = debtStudents.length;
  const totalDebtSum = debtStudents.reduce((sum, s) => sum + Math.abs(s.balance), 0);
  const expectedPayments = students.reduce((sum, s) => {
    // Normal payment due
    return sum + (s.balance < 0 ? Math.abs(s.balance) : 0);
  }, 0);

  // Attendance metrics simulated
  const todayAttendanceRate = 88; // 88% average center attendance rate
  
  // Custom interactive mock data for SVG financial chart
  const monthlyData = [
    { label: 'Yan', daromad: 3400000, xarajat: 1800000 },
    { label: 'Fev', daromad: 4800000, xarajat: 2200000 },
    { label: 'Mar', daromad: 5200000, xarajat: 2900000 },
    { label: 'Apr', daromad: 6100000, xarajat: 3100000 },
    { label: 'May', daromad: 7900000, xarajat: 5830000 }, // matching May Initial payments + expenses + salaries
    { label: 'Iyun', daromad: totalReceived, xarajat: totalExpenses + totalSalaries }
  ];

  // SVG dimensions & metrics
  const maxVal = Math.max(...monthlyData.map(d => Math.max(d.daromad, d.xarajat))) * 1.15;
  const chartHeight = 160;
  const chartWidth = 460;

  // Render metrics panel
  const rawMetrics = [
    { 
      id: 'total-students', 
      label: 'Jami O‘quvchilar', 
      value: `${totalStudents} nafar`, 
      icon: Users, 
      color: 'bg-emerald-500/10 text-emerald-500', 
      desc: 'Faol ta‘lim oluvchilar',
      link: 'students',
      hideForAdmin: false
    },
    { 
      id: 'active-groups', 
      label: 'Faol Guruhlar', 
      value: `${activeGroupsCount} ta`, 
      icon: GraduationCap, 
      color: 'bg-blue-500/10 text-blue-500', 
      desc: 'Kurslar kesimida',
      link: 'groups',
      hideForAdmin: false
    },
    { 
      id: 'teachers-count', 
      label: 'O‘qituvchilar', 
      value: `${teachersCount} nafar`, 
      icon: BookOpen, 
      color: 'bg-purple-500/10 text-purple-500', 
      desc: 'Malakali mutaxassislar',
      link: 'teachers',
      hideForAdmin: false
    },
    { 
      id: 'attendance-today', 
      label: 'Bugungi Davomat', 
      value: `${todayAttendanceRate}%`, 
      icon: CheckCircle, 
      color: 'bg-amber-500/10 text-amber-500', 
      desc: 'Kelgan / Kechikkanlar',
      link: 'attendance',
      hideForAdmin: false
    },
    { 
      id: 'monthly-income', 
      label: 'Jami Tushum', 
      value: `${totalReceived.toLocaleString('uz-UZ')} UZS`, 
      icon: CircleDollarSign, 
      color: 'bg-emerald-500/15 text-emerald-400 font-semibold', 
      desc: `Sof foyda: ${netProfit.toLocaleString('uz-UZ')} UZS`,
      link: 'finance',
      hideForAdmin: true
    },
    { 
      id: 'debtors-count', 
      label: 'Qarzdor Talabalar', 
      value: `${debtStudentsCount} nafar`, 
      icon: AlertTriangle, 
      color: 'bg-rose-500/10 text-rose-500', 
      desc: `Kutilayotgan: ${totalDebtSum.toLocaleString('uz-UZ')} UZS`,
      link: 'finance',
      hideForAdmin: true
    }
  ];

  const metrics = rawMetrics.filter(m => !isAdminOnly || !m.hideForAdmin);

  return (
    <div className="flex flex-col gap-6 w-full animate-fade-in">
       {/* Visual greeting line with backup system */}
      <div className={`p-5 rounded-3xl border flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all ${
        isDark 
          ? 'bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950/20 border-slate-800' 
          : 'bg-gradient-to-r from-emerald-50 via-slate-50 to-indigo-50/20 border-emerald-100/40'
      }`}>
        <div>
          <h3 className={`text-base font-bold font-display flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-800'}`}>
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
            Xush Kelibsiz, {currentRole === 'SuperAdmin' ? 'Asoschi (Super Admin)!' : 'A’lochi Tizim Menejeri!'}
          </h3>
          <p className="text-xs text-slate-400 mt-1 max-w-xl">
            {currentRole === 'SuperAdmin' 
              ? 'Siz joriy tizimda markazning moliya va daromadlarini solishtirishingiz, dars va oyliklar to‘lov jurnallarini kuzatishingiz mumkin.'
              : 'Siz joriy tizimning faol guruhlari va o‘qituvchilarni dars jadvaliga muvofiq ravishda to‘liq nazorat qilishingiz mumkin.'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            id="btn-trigger-backup"
            onClick={triggerBackup}
            className={`flex items-center gap-1.5 px-4.5 py-2.5 rounded-xl text-xs font-semibold cursor-pointer shadow-sm transition-all ${
              backupSuccess
                ? 'bg-emerald-500 text-white'
                : isDark
                  ? 'bg-slate-800 border border-slate-700 hover:bg-slate-755 text-slate-100'
                  : 'bg-white border border-slate-200 hover:bg-slate-50 text-slate-700'
            }`}
          >
            <Database className={`h-3.5 w-3.5 ${backupSuccess ? 'animate-bounce' : ''}`} />
            {backupSuccess ? 'Tizim Zaxiralandi! (Backup OK)' : 'Zaxira nusxa yaratish'}
          </button>
        </div>
      </div>

      {/* Grid count of metrics cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {metrics.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.id}
              onClick={() => onNavigate(card.link)}
              className={`p-5 rounded-2xl border transition-all duration-300 group cursor-pointer hover:shadow-md flex items-start gap-4 ${
                isDark 
                  ? 'bg-slate-900 hover:bg-slate-850 border-slate-800 text-white' 
                  : 'bg-white hover:bg-slate-50 border-slate-100 text-slate-800'
              }`}
            >
              <div className={`p-3 rounded-xl scale-100 group-hover:scale-105 transition-all ${card.color}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-slate-400 font-medium tracking-wide mb-1 flex items-center gap-1 justify-between">
                  {card.label}
                  <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity text-emerald-500" />
                </p>
                <h4 className="text-xl font-bold font-display">{card.value}</h4>
                <p className="text-[11px] text-slate-400 mt-0.5">{card.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Financial Graphics and Attendance charts section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Conditional Monthly Income chart or Course occupancy break */}
        {!isAdminOnly ? (
          <div className={`p-5 rounded-3xl border ${isDark ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-100 text-slate-800'}`}>
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800 mb-4">
              <div>
                <h4 className="font-bold text-sm font-display flex items-center gap-1.5">
                  <TrendingUp className="h-4 w-4 text-emerald-500" />
                  Moliya Dinamikasi (Daromad vs Xarajat)
                </h4>
                <p className="text-[10px] text-slate-200 block md:inline font-medium">Barcha oylar kesimida (UZS)</p>
              </div>
              
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1 text-[10px] font-semibold text-emerald-500">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Daromad
                </span>
                <span className="flex items-center gap-1 text-[10px] font-semibold text-rose-500">
                  <span className="h-2 w-2 rounded-full bg-rose-500" />
                  Chiqimlar
                </span>
              </div>
            </div>

            <div className="h-48 flex items-end justify-between px-2 pt-2 relative">
              <div className="absolute inset-0 flex flex-col justify-between pointer-events-none text-[8px] font-mono text-slate-500 opacity-20">
                <div className="border-b border-slate-700 w-full pt-2">Max UZS</div>
                <div className="border-b border-slate-700 w-full" />
                <div className="border-b border-slate-700 w-full" />
                <div className="border-b border-slate-700 w-full" />
              </div>

              {monthlyData.map((d, idx) => {
                const incomeHeight = maxVal > 0 ? (d.daromad / maxVal) * chartHeight : 10;
                const expenseHeight = maxVal > 0 ? (d.xarajat / maxVal) * chartHeight : 10;

                return (
                  <div key={idx} className="flex flex-col items-center gap-1 flex-1">
                    <div className="flex items-end gap-1 px-1 h-36">
                      <div 
                        style={{ height: `${incomeHeight}px` }} 
                        className="w-4.5 rounded-t-md bg-gradient-to-t from-emerald-600 to-emerald-400 relative group cursor-pointer hover:brightness-110 transition-all"
                        title={`${d.label}: +${d.daromad.toLocaleString('uz-UZ')} UZS`}
                      >
                        <div className="absolute -top-7 left-1/2 -translate-x-1/2 scale-0 group-hover:scale-100 bg-slate-800 text-white text-[9px] px-1.5 py-0.5 rounded shadow z-10 whitespace-nowrap transition-all font-mono">
                          +{d.daromad / 1000}k
                        </div>
                      </div>

                      <div 
                        style={{ height: `${expenseHeight}px` }} 
                        className="w-4.5 rounded-t-md bg-gradient-to-t from-rose-500 to-amber-500 relative group cursor-pointer hover:brightness-110 transition-all"
                        title={`${d.label}: -${d.xarajat.toLocaleString('uz-UZ')} UZS`}
                      >
                        <div className="absolute -top-7 left-1/2 -translate-x-1/2 scale-0 group-hover:scale-100 bg-slate-800 text-white text-[9px] px-1.5 py-0.5 rounded shadow z-10 whitespace-nowrap transition-all font-mono">
                          -{d.xarajat / 1000}k
                        </div>
                      </div>
                    </div>

                    <span className="text-[10px] font-bold font-mono text-slate-400 mt-1">{d.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className={`p-5 rounded-3xl border flex flex-col justify-between ${isDark ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-100 text-slate-800'}`}>
            <div>
              <h4 className="font-bold text-sm font-display flex items-center gap-1.5 mb-2">
                <BookOpen className="h-4 w-4 text-emerald-500" />
                TI academy Kurslar Bandlik Analitikasi
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed mb-4">
                Markazimizda talabalar ko‘proq Frontend (React & Next.js) va Backend (Python Django) yo‘nalishlariga qiziqish bildirishmoqda. Guruhlarimiz to‘lish foizi o‘rtacha 87%.
              </p>
            </div>
            <div className="flex flex-col gap-3.5 pb-2">
              {[
                { name: 'Frontend React + Next.js (10 oy)', percent: 90, color: 'bg-indigo-500' },
                { name: 'Backend Python + Django (6 oy)', percent: 80, color: 'bg-emerald-500' },
                { name: 'Full-Stack Web Development (10 oy)', percent: 92, color: 'bg-amber-500' },
              ].map(course => (
                <div key={course.name} className="text-xs">
                  <div className="flex justify-between font-semibold mb-1">
                    <span>{course.name}</span>
                    <span className="text-slate-450 font-bold">{course.percent}% Band</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div style={{ width: `${course.percent}%` }} className={`h-full rounded-full ${course.color}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Weekly Attendance analytics summary */}
        <div className={`p-5 rounded-3xl border ${isDark ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-100 text-slate-800'}`}>
          <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800 mb-4">
            <div>
              <h4 className="font-bold text-sm font-display flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-indigo-500" />
                Haftalik Davomat Diagrammasi (%)
              </h4>
              <p className="text-[10px] text-slate-200 block md:inline font-medium">Faol talabalarning haftalik darsga kelish ko'rsatkichi</p>
            </div>
            <div className="text-right">
              <span className="text-xs bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2.5 py-1 rounded-xl font-semibold">
                O'rtacha {todayAttendanceRate}%
              </span>
            </div>
          </div>

          {/* Elegant Area Chart via SVGs representing weekly graph */}
          <div className="h-48 flex items-end justify-between px-2 pt-2 relative">
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none text-[8px] font-mono text-slate-500 opacity-20">
              <div className="border-b border-slate-700 w-full pt-2">100% Keldi</div>
              <div className="border-b border-slate-700 w-full" />
              <div className="border-b border-slate-700 w-full" />
              <div className="border-b border-slate-700 w-full" />
            </div>

            {['Dush', 'Sesh', 'Chor', 'Pay', 'Jum', 'Shan'].map((day, idx) => {
              const rates = [82, 90, 85, 94, 88, 75]; // day-by-day attendance %
              const curRate = rates[idx];
              const barHeight = (curRate / 100) * chartHeight;

              return (
                <div key={day} className="flex flex-col items-center gap-1 flex-1">
                  <div className="h-36 flex items-end justify-center w-full relative">
                    <div 
                      style={{ height: `${barHeight}px` }}
                      className="w-8 rounded-xl bg-gradient-to-t from-indigo-600 via-indigo-400 to-indigo-300 relative group cursor-pointer hover:brightness-110 transition-all flex items-center justify-center"
                    >
                      <span className="text-[8px] font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity font-mono">
                        {curRate}%
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] font-medium font-mono text-slate-404 mt-1">{day}</span>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Grid for Bottom Lists: Rooms, Announcements, and Recent Activity Logs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* Room Booking Allocation Status */}
        <div className={`p-5 rounded-3xl border flex flex-col ${isDark ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-100 text-slate-800'}`}>
          <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800 mb-3">
            <span className="font-bold text-xs font-display flex items-center gap-1.5 uppercase tracking-wider text-slate-400">
              Xonalar va Sinfxonalar Bandligi
            </span>
          </div>
          <div className="flex-1 flex flex-col gap-3.5">
            {[
              { name: 'Tesla Room (101)', count: 12, max: 16, subject: 'English IELTS Intensive' },
              { name: 'Eynshteyn Room (102)', count: 9, max: 12, subject: 'Dizayn UI/UX Morning' },
              { name: 'Algoritm Lab (201)', count: 18, max: 20, subject: 'Frontend React + Next.js' },
              { name: 'Ada Lovelace Lab (202)', count: 15, max: 18, subject: 'Python Django Server' },
            ].map((room, i) => {
              const perc = (room.count / room.max) * 100;
              return (
                <div key={i} className="text-xs">
                  <div className="flex justify-between font-semibold mb-1">
                    <span className={isDark ? 'text-slate-100' : 'text-slate-700'}>{room.name}</span>
                    <span className="text-slate-400 text-[10.5px] font-mono">{room.count}/{room.max} o'rindiq</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div style={{ width: `${perc}%` }} className="bg-emerald-500 h-full rounded-full transition-all" />
                  </div>
                  <p className="text-[9.5px] text-slate-400 mt-1 italic italic-inline">Hozir: {room.subject}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Conditional announcement list for admin, and debtors panel for superadmin */}
        {!isAdminOnly ? (
          <div className={`p-5 rounded-3xl border flex flex-col ${isDark ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-100 text-slate-800'}`}>
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800 mb-3">
              <span className="font-bold text-xs font-display flex items-center gap-1.5 uppercase tracking-wider text-rose-500">
                Qarzdor Talabalar Ogohlantiruvi ({debtStudentsCount})
              </span>
              <button
                onClick={() => onNavigate('finance')} 
                className="text-[10px] text-rose-500 font-semibold flex items-center gap-0.5 hover:underline cursor-pointer"
              >
                Moliya paneli
              </button>
            </div>
            <div className="flex-1 overflow-y-auto max-h-56 flex flex-col gap-2.5">
              {debtStudents.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-6">Muvaffaqiyat! Tizimda qarzdorliklar mavjud emas.</p>
              ) : (
                debtStudents.map(student => (
                  <div 
                    key={student.id} 
                    className={`p-2.5 rounded-xl text-xs flex justify-between items-center ${
                      isDark ? 'bg-slate-800/40 border border-slate-800' : 'bg-rose-50/40 border border-rose-100/60'
                    }`}
                  >
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-200 dark:text-slate-100">{student.name}</span>
                      <span className="text-[10px] text-slate-400 mt-0.5 font-mono">{student.phone}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-rose-500 font-bold block font-mono">
                        -{Math.abs(student.balance).toLocaleString('uz-UZ')} UZS
                      </span>
                      <span className="text-[9px] bg-rose-500/10 text-rose-500 px-1.5 py-0.5 rounded-full inline-block font-medium mt-1">
                        Eslatma jo'natilmagan
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        ) : (
          <div className={`p-5 rounded-3xl border flex flex-col ${isDark ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-100 text-slate-800'}`}>
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800 mb-3">
              <span className="font-bold text-xs font-display flex items-center gap-1.5 uppercase tracking-wider text-indigo-400">
                Kunlik Ma‘muriy Eslatmalar
              </span>
            </div>
            <div className="flex-1 overflow-y-auto max-h-56 flex flex-col gap-3 text-xs leading-relaxed">
              <div className="p-2.5 rounded-xl border border-indigo-500/10 bg-slate-800/30">
                <p className="font-bold text-indigo-400">Mentorlik tekshiruvi</p>
                <p className="text-slate-405 text-[10.5px] mt-0.5">Yangi ochilgan g1 guruh kodi uchun dars xonasi jihozlarini tayyorlang.</p>
              </div>
              <div className="p-2.5 rounded-xl border border-emerald-500/10 bg-slate-800/30">
                <p className="font-bold text-emerald-400">To‘lov muddati yaqinlashganlar</p>
                <p className="text-slate-405 text-[10.5px] mt-0.5 font-mono">Abdulloh To‘rayev dars davomati baholarini tasdiqlatish lozim.</p>
              </div>
              <div className="p-2.5 rounded-xl border border-amber-500/10 bg-slate-800/30">
                <p className="font-bold text-amber-400">Sinf xonalari kalitlari</p>
                <p className="text-slate-405 text-[10.5px] mt-0.5">Tesla xonasi darsi 20:30 da tugaydi, xonani qulflashni unutmang.</p>
              </div>
            </div>
          </div>
        )}

        {/* System Activity / Audit Logs */}
        <div className={`p-5 rounded-3xl border flex flex-col ${isDark ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-100 text-slate-800'}`}>
          <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800 mb-3">
            <span className="font-bold text-xs font-display flex items-center gap-1.5 uppercase tracking-wider text-slate-400">
              So'nggi Tizim Loglari (Audit)
            </span>
          </div>
          <div className="flex-1 overflow-y-auto max-h-56 flex flex-col gap-3">
            {auditLogs.slice(0, 4).map((log) => (
              <div key={log.id} className="text-xs">
                <div className="flex justify-between items-center text-[10px] text-slate-400 font-medium mb-0.5">
                  <span className="text-emerald-500 font-bold">{log.user}</span>
                  <span className="font-mono">{log.timestamp}</span>
                </div>
                <p className={`font-semibold ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
                  {log.action}: {log.details}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
