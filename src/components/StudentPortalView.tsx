/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  GraduationCap, 
  BookOpen, 
  Calendar, 
  Wallet, 
  CheckCircle, 
  AlertCircle, 
  Star, 
  Phone, 
  Award, 
  Coffee,
  BellRing
} from 'lucide-react';
import { Student, Group, Course, Teacher, Payment, AttendanceRecord, GradeRecord } from '../types';

interface StudentPortalViewProps {
  students: Student[];
  groups: Group[];
  courses: Course[];
  teachers: Teacher[];
  payments: Payment[];
  attendanceRecords: AttendanceRecord[];
  grades: GradeRecord[];
  isDark: boolean;
}

export default function StudentPortalView({
  students,
  groups,
  courses,
  teachers,
  payments,
  attendanceRecords,
  grades,
  isDark
}: StudentPortalViewProps) {
  // Let student choose which student they are in this demo (default is Abdulloh To'rayev - s1)
  const [activeStudentId, setActiveStudentId] = useState('s1');

  const student = students.find(s => s.id === activeStudentId) || students[0];
  if (!student) {
    return <div className="p-8 text-center text-red-500">O‘quvchilar ro‘yxati bo‘sh!</div>;
  }

  const group = groups.find(g => g.id === student.groupId);
  const course = courses.find(c => c.id === student.courseId);
  const mentor = group ? teachers.find(t => t.id === group.teacherId) : null;

  // Personal Payments history
  const myPayments = payments.filter(p => p.studentId === student.id);

  // Personal Attendance history
  const myAttendance = attendanceRecords.filter(a => a.studentId === student.id);
  const presentCount = myAttendance.filter(a => a.status === 'Kelgan' || a.status === 'Kechikkan').length;
  const attendanceRate = myAttendance.length > 0 ? Math.round((presentCount / myAttendance.length) * 100) : 100;

  // Personal Grades list from teachers
  const myGrades = grades.filter(g => g.studentId === student.id);

  // Average Grade
  const avgGrade = myGrades.length > 0 
    ? (myGrades.reduce((sum, g) => sum + g.score, 0) / myGrades.length).toFixed(1) 
    : 'Yangi';

  return (
    <div className="flex flex-col gap-6 w-full animate-fade-in text-left">
      
      {/* Selector dropdown for demo review */}
      <div className={`p-4 rounded-3xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all ${
        isDark ? 'bg-slate-900 border-slate-850' : 'bg-white border-slate-100'
      }`}>
        <div>
          <span className="text-[10px] font-bold text-emerald-450 uppercase tracking-widest block mb-1">Talaba Shaxsiy Kabineti</span>
          <h3 className={`text-base font-bold font-display ${isDark ? 'text-white' : 'text-slate-800'}`}>
            O‘quvchi Baholari va Profil Nazorati
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400">Sinov uchun talabani almashtirish:</span>
          <select
            id="student-view-switcher"
            value={activeStudentId}
            onChange={(e) => setActiveStudentId(e.target.value)}
            className={`p-2 rounded-xl text-xs border focus:outline-none focus:ring-1 focus:ring-emerald-500 ${
              isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-700'
            }`}
          >
            {students.map(s => (
              <option key={s.id} value={s.id}>{s.name} ({s.balance < 0 ? 'Qarzi bor' : 'To‘langan'})</option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Stats Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Profile Card */}
        <div className={`p-5 rounded-3xl border ${isDark ? 'bg-slate-900 border-slate-850 text-white' : 'bg-white border-slate-100 text-slate-800'}`}>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-indigo-500 flex items-center justify-center text-white text-base font-bold font-display">
              {student.name[0]}
            </div>
            <div>
              <h4 className="font-bold text-sm leading-tight">{student.name}</h4>
              <span className="text-[10px] text-slate-400 font-mono block mt-1">Ro‘yxatdan o‘tgan: {student.registeredDate}</span>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-800/65 text-xs space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-400">Guruh nomi:</span>
              <span className="font-bold text-emerald-450 font-mono bg-emerald-500/10 px-2 py-0.5 rounded">{group ? group.name : 'Aniqlanmagan'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Kurs yo‘nalishi:</span>
              <span className="font-bold">{course ? course.name : 'IT Darslari'}</span>
            </div>
          </div>
        </div>

        {/* Balance Card with Warnings */}
        <div className={`p-5 rounded-3xl border flex flex-col justify-between ${
          student.balance < 0 
            ? 'bg-rose-500/5 border-rose-500/20 text-white' 
            : isDark ? 'bg-slate-900 border-slate-850 text-white' : 'bg-white border-slate-100 text-slate-800'
        }`}>
          <div>
            <span className="text-[10px] text-slate-400 uppercase tracking-widest block font-bold mb-2">To‘lov Balansi (UZS)</span>
            <span className={`text-2xl font-black font-mono tracking-tight block ${student.balance < 0 ? 'text-rose-450' : 'text-emerald-450'}`}>
              {student.balance.toLocaleString('uz-UZ')} UZS
            </span>
          </div>
          <p className="text-[10.5px] text-slate-400 mt-2.5 leading-relaxed">
            {student.balance < 0 ? (
              <span className="text-rose-400 font-semibold flex items-center gap-1.5 animate-pulse">
                <AlertCircle className="h-3.5 w-3.5" />
                Diqqat! Ushbu oylik darslar bo‘yicha qarzdorligingiz bor.
              </span>
            ) : (
              <span className="text-emerald-450 font-semibold flex items-center gap-1.5">
                <CheckCircle className="h-3.5 w-3.5" />
                Hisobingiz aktiv holatda. Rahmat!
              </span>
            )}
          </p>
        </div>

        {/* Average Assessment Score Card */}
        <div className={`p-5 rounded-3xl border flex flex-col justify-between ${isDark ? 'bg-slate-900 border-slate-850 text-white' : 'bg-white border-slate-100 text-slate-800'}`}>
          <div>
            <div className="flex justify-between items-center mb-1">
              <span className="text-[10px] text-slate-404 uppercase tracking-widest block font-bold">O‘rtacha O‘zlashtirish</span>
              <Award className="h-4 w-4 text-emerald-400" />
            </div>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-3xl font-black font-mono text-emerald-400">{avgGrade}</span>
              <span className="text-slate-400 text-sm">/ 5.0 ball</span>
            </div>
          </div>
          <div className="mt-3 text-[11px] text-slate-400">
            Jami baholangan darslar soni: <b className="text-slate-100">{myGrades.length} ta mavzu</b>
          </div>
        </div>

        {/* Attendance Rates */}
        <div className={`p-5 rounded-3xl border flex flex-col justify-between ${isDark ? 'bg-slate-900 border-slate-850 text-white' : 'bg-white border-slate-100 text-slate-800'}`}>
          <div>
            <span className="text-[10px] text-slate-404 uppercase tracking-widest block font-bold mb-2">Dars Qatnashish Ko'rsatkichi</span>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-black font-mono text-indigo-400">{attendanceRate}%</span>
              <span className="text-slate-400 text-xs">davomat</span>
            </div>
          </div>
          {/* Progress bar and counter */}
          <div className="mt-3">
            <div className="w-full bg-slate-800 rounded-full h-1.5">
              <div className="bg-gradient-to-r from-indigo-505 to-emerald-500 h-1.5 rounded-full" style={{ width: `${attendanceRate}%` }} />
            </div>
            <span className="text-[10px] text-slate-400 block mt-1">Jami tekshirilgan darslar: {myAttendance.length} ta</span>
          </div>
        </div>
      </div>

      {/* Main Grades Panel - "Qaysi darsda necha baho olganini ko'radi" */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Homework assessment cards list */}
        <div className={`lg:col-span-2 p-6 rounded-3xl border flex flex-col gap-4 ${
          isDark ? 'bg-slate-900 border-slate-850 text-white' : 'bg-white border-slate-100 text-slate-800'
        }`}>
          <div>
            <h4 className="font-bold text-sm font-display mb-1">Mavzular bo'yicha Mustaqil Ish Baholari</h4>
            <p className="text-xs text-slate-400">Mentor tomonidan darsliklarda egallangan amaliy natijalarning bahosiga oid jurnali</p>
          </div>

          <div className="space-y-3.5 mt-2">
            {myGrades.length === 0 ? (
              <div className="text-center py-10 border border-dashed border-slate-800 rounded-2xl">
                <Coffee className="h-8 w-8 text-slate-500 mx-auto mb-2 animate-bounce-slow" />
                <span className="text-xs text-slate-400 font-bold">Hozircha Hech Qanday Baho Mavjud Emas</span>
                <p className="text-[10px] text-slate-450 mt-1 max-w-sm mx-auto">Siz guruh ustozi dars mavzularini o'tib, uyga vazifalaringizni tahlil qilib chiqqach baholarni shu yerda ko'rasiz.</p>
              </div>
            ) : (
              myGrades.map((g) => (
                <div 
                  key={g.id}
                  className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all ${
                    isDark ? 'bg-[#0f172a] border-slate-800' : 'bg-slate-50 border-slate-205'
                  }`}
                >
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full">
                      {g.date} • Dars Bahosi
                    </span>
                    <h5 className="font-bold font-display text-xs text-slate-200 dark:text-white text-slate-800">{g.lessonTitle}</h5>
                    {g.notes && (
                      <p className="text-[10.5px] italic text-slate-400 mt-1 pl-2.5 border-l-2 border-indigo-500">
                        "{g.notes}"
                      </p>
                    )}
                    <span className="block text-[10px] text-slate-450 mt-1">Baholagan mentor: <b>{g.gradedBy}</b></span>
                  </div>

                  {/* Stars Representation */}
                  <div className="flex flex-col items-end shrink-0 justify-center">
                    <div className="flex gap-1 mb-1">
                      {[1, 2, 3, 4, 5].map((starValue) => (
                        <Star 
                          key={starValue} 
                          className={`h-4 w-4 shrink-0 ${
                            starValue <= g.score 
                              ? 'text-yellow-450 fill-yellow-450' 
                              : 'text-slate-800 dark:text-slate-800'
                          }`} 
                        />
                      ))}
                    </div>
                    <span className="text-xs font-black font-mono text-yellow-500 bg-yellow-500/10 px-2 py-0.5 rounded">
                      {g.score} / {g.maxScore} ball
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Personal Details Schedule and Payments side metrics */}
        <div className="flex flex-col gap-6">
          {/* Schedule box widget & mentor details */}
          <div className={`p-5 rounded-3xl border flex flex-col gap-4 ${
            isDark ? 'bg-slate-900 border-slate-850 text-white' : 'bg-white border-slate-100 text-slate-800'
          }`}>
            <div>
              <span className="text-[9px] font-bold text-indigo-400 uppercase block tracking-wider">DARSLAR VAQT JADVALI</span>
              <h4 className="font-bold text-sm font-display leading-tight mt-1">{group ? group.name : 'Guruh yo‘q'} dars jadvali</h4>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-slate-950/40 border border-slate-800/80">
                <Calendar className="h-4.5 w-4.5 text-emerald-400 shrink-0" />
                <div>
                  <span className="block text-[10px] text-slate-400">Haftalik dars kunlari</span>
                  <span className="font-bold text-white mt-0.5 block">{group ? group.days.join(', ') : 'Belgilanmagan'} kunlar</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-slate-950/40 border border-slate-800/80">
                <BookOpen className="h-4.5 w-4.5 text-indigo-400 shrink-0" />
                <div>
                  <span className="block text-[10px] text-slate-400">Dars soatlari</span>
                  <span className="font-bold text-white mt-0.5 block font-mono">{group ? `${group.startTime} - ${group.endTime}` : '00:00 - 00:00'}</span>
                </div>
              </div>

              {mentor && (
                <div className={`p-4 rounded-2xl border ${isDark ? 'bg-slate-850 border-slate-800' : 'bg-slate-100/50 border-slate-200'}`}>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 block mb-2">Guruh Yo‘naltiruvchi Mentori</span>
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-lg bg-emerald-500 flex items-center justify-center text-white text-xs font-bold font-display">
                      {mentor.name[0]}
                    </div>
                    <div>
                      <h5 className="font-bold text-xs">{mentor.name}</h5>
                      <span className="text-[10px] text-indigo-400 flex items-center gap-1 mt-0.5">
                        <Phone className="h-3 w-3 inline shrink-0" />
                        {mentor.phone}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Quick Payment Receipt Archives */}
          <div className={`p-5 rounded-3xl border flex flex-col gap-4 ${
            isDark ? 'bg-slate-900 border-slate-850 text-white' : 'bg-white border-slate-100 text-slate-800'
          }`}>
            <span className="text-[9px] text-slate-404 font-bold uppercase tracking-wider block">Oxirgi kiruvchi to‘lovlar</span>
            <div className="space-y-3">
              {myPayments.length === 0 ? (
                <span className="text-xs text-slate-450 italic py-4 block text-center">Tizimda hali to‘lov kvitansiyalari kiritilmagan.</span>
              ) : (
                myPayments.map((p) => (
                  <div key={p.id} className="flex justify-between items-center text-xs">
                    <div className="flex items-center gap-2">
                      <Wallet className="h-4 w-4 text-emerald-400 shrink-0" />
                      <div>
                        <span className="font-bold text-white block leading-tight">{p.amount.toLocaleString()} UZS</span>
                        <span className="text-[9.5px] text-slate-400 block mt-0.5">{p.method} • {p.date}</span>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">Qabul qilindi</span>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
