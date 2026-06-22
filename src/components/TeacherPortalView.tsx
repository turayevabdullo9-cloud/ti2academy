/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  GraduationCap, 
  BookOpen, 
  Calendar, 
  Users, 
  CheckCircle, 
  AlertCircle, 
  Star, 
  Trash2, 
  Plus, 
  FileText,
  UserCheck
} from 'lucide-react';
import { Student, Group, Course, Teacher, GradeRecord } from '../types';

interface TeacherPortalViewProps {
  teachers: Teacher[];
  groups: Group[];
  students: Student[];
  grades: GradeRecord[];
  onAddGrade: (grade: Omit<GradeRecord, 'id' | 'gradedBy'>) => void;
  onDeleteGrade: (gradeId: string) => void;
  isDark: boolean;
  logAuditAction: (action: string, details: string) => void;
}

export default function TeacherPortalView({
  teachers,
  groups,
  students,
  grades,
  onAddGrade,
  onDeleteGrade,
  isDark,
  logAuditAction
}: TeacherPortalViewProps) {
  // Demo interactive selector for active teacher (default Dilshod - t1)
  const [activeTeacherId, setActiveTeacherId] = useState('t1');

  // Form states
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [lessonDate, setLessonDate] = useState(new Date().toISOString().split('T')[0]);
  const [lessonTitle, setLessonTitle] = useState('');
  const [score, setScore] = useState(5);
  const [feedbackNotes, setFeedbackNotes] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const teacher = teachers.find(t => t.id === activeTeacherId) || teachers[0];
  if (!teacher) {
    return <div className="p-8 text-center text-red-550">O‘qituvchilar ro‘yxati bo‘sh!</div>;
  }

  // Find groups taught by this teacher
  const myGroups = groups.filter(g => g.teacherId === teacher.id);
  const activeGroup = myGroups[0]; // Active group taught

  // Find students belonging to my group
  const groupStudents = activeGroup ? students.filter(s => s.groupId === activeGroup.id) : [];

  // Filter global grades that belong to this teacher's groups
  const myGrades = grades.filter(g => {
    // Grade's groupId matches group ids belonging to this teacher
    return myGroups.some(mg => mg.id === g.groupId);
  });

  const handleGradeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudentId || !lessonTitle.trim()) {
      alert('Iltimos o‘quvchi va dars mavzusini kiriting!');
      return;
    }

    const selectedSt = students.find(s => s.id === selectedStudentId);
    if (!selectedSt || !activeGroup) return;

    // Call callback to add grade state
    onAddGrade({
      groupId: activeGroup.id,
      studentId: selectedStudentId,
      date: lessonDate,
      lessonTitle: lessonTitle.trim(),
      score: score,
      maxScore: 5,
      notes: feedbackNotes.trim() || undefined
    });

    logAuditAction(
      'O‘quvchini Baholash', 
      `${selectedSt.name} uchun "${lessonTitle.trim()}" mavzusida ${score} baho belgiladi.`
    );

    setSuccessMsg(`Muvaffaqiyatli! ${selectedSt.name} darsi uchun ${score} baho kiritildi.`);
    
    // Reset form
    setSelectedStudentId('');
    setLessonTitle('');
    setScore(5);
    setFeedbackNotes('');

    setTimeout(() => {
      setSuccessMsg('');
    }, 4000);
  };

  return (
    <div className="flex flex-col gap-6 w-full animate-fade-in text-left">
      
      {/* Demo Switch Teacher Banner */}
      <div className={`p-4 rounded-3xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all ${
        isDark ? 'bg-slate-900 border-slate-850' : 'bg-white border-slate-100'
      }`}>
        <div>
          <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest block mb-1">Ustoz (Mentor) Kabineti</span>
          <h3 className={`text-base font-bold font-display ${isDark ? 'text-white' : 'text-slate-800'}`}>
            Mavzular bo'yicha Mustaqil Ishlarni Baholash
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400">Sinov uchun ustozni almashtirish:</span>
          <select
            id="teacher-profile-switching"
            value={activeTeacherId}
            onChange={(e) => {
              setActiveTeacherId(e.target.value);
              setSelectedStudentId('');
            }}
            className={`p-2 rounded-xl text-xs border focus:outline-none focus:ring-1 focus:ring-emerald-500 ${
              isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-205 text-slate-700'
            }`}
          >
            {teachers.map(t => (
              <option key={t.id} value={t.id}>{t.name} ({t.subject})</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* Left Side Column - Assessment Grade Entry Form */}
        <div className="lg:col-span-5 flex flex-col gap-6">

          {/* Group details list */}
          <div className={`p-5 rounded-3xl border flex flex-col gap-3.5 ${
            isDark ? 'bg-slate-900 border-slate-850 text-white' : 'bg-white border-slate-100 text-slate-800'
          }`}>
            <span className="text-[10px] text-slate-404 font-bold uppercase tracking-wider block">BIRIKTIRILGAN GURUH</span>
            {activeGroup ? (
              <div className="space-y-2 text-xs">
                <div className="flex justify-between items-center bg-slate-950/40 p-3 rounded-2xl">
                  <div>
                    <span className="text-[10px] text-slate-400">Guruh Nomi</span>
                    <span className="text-sm font-bold text-white block mt-0.5">{activeGroup.name} (IT guruh)</span>
                  </div>
                  <GraduationCap className="h-6 w-6 text-emerald-400" />
                </div>

                <div className="grid grid-cols-2 gap-2 mt-1">
                  <div className="p-2.5 bg-slate-955/30 border border-slate-800 rounded-xl">
                    <span className="text-[10px] text-slate-450 block">Dars Kunlari</span>
                    <b className="text-white text-[11px] font-mono mt-0.5 block">{activeGroup.days.join(', ')}</b>
                  </div>
                  <div className="p-2.5 bg-slate-955/30 border border-slate-800 rounded-xl">
                    <span className="text-[10px] text-slate-450 block">Dars Soati</span>
                    <b className="text-white text-[11px] font-mono mt-0.5 block">{activeGroup.startTime} - {activeGroup.endTime}</b>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-400 italic">O‘qituvchiga hozircha hech qanday guruh biriktirilmagan.</p>
            )}
          </div>

          {/* Core Submission Form */}
          <div className={`p-6 rounded-3xl border flex flex-col gap-4 ${
            isDark ? 'bg-slate-900 border-slate-850 text-white' : 'bg-white border-slate-100 text-slate-800'
          }`}>
            <div>
              <h4 className="font-bold text-sm font-display mb-1 flex items-center gap-2">
                <Plus className="h-4.5 w-4.5 text-emerald-505" />
                Yangi Baholash Varag‘i
              </h4>
              <p className="text-[11px] text-slate-400">Baholash 1 dan 5 gacha bo‘lgan standart reyting bo‘yicha amalga oshiriladi</p>
            </div>

            {successMsg && (
              <div className="bg-emerald-500/10 text-emerald-450 p-3 rounded-xl text-xs font-semibold border border-emerald-550/20 text-center">
                {successMsg}
              </div>
            )}

            <form onSubmit={handleGradeSubmit} className="flex flex-col gap-4 text-xs">
              
              {/* Select target student */}
              <div>
                <label className="text-slate-400 font-bold mb-1 block">TALABANI TANLANG</label>
                <select
                  id="grade-student-select"
                  value={selectedStudentId}
                  onChange={(e) => setSelectedStudentId(e.target.value)}
                  required
                  className={`w-full p-3 rounded-xl text-xs border focus:outline-none focus:ring-1 focus:ring-emerald-500 ${
                    isDark ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <option value="">O‘quvchini tanlang...</option>
                  {groupStudents.map(s => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </div>

              {/* Lesson Date & Rating Star buttons */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 font-bold mb-1 block">SANA</label>
                  <input
                    type="date"
                    id="grade-date-input"
                    value={lessonDate}
                    onChange={(e) => setLessonDate(e.target.value)}
                    required
                    className={`w-full p-2.5 rounded-xl border focus:outline-none ${
                      isDark ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200'
                    }`}
                  />
                </div>

                <div>
                  <label className="text-slate-400 font-bold mb-1 block">BAHO (1 - 5 STARS)</label>
                  <div className="flex gap-1.5 py-2">
                    {[1, 2, 3, 4, 5].map((val) => (
                      <button
                        type="button"
                        key={val}
                        id={`grade-star-btn-${val}`}
                        onClick={() => setScore(val)}
                        className="cursor-pointer transition hover:scale-110"
                      >
                        <Star 
                          className={`h-5 w-5 ${
                            val <= score 
                              ? 'text-yellow-450 fill-yellow-450' 
                              : 'text-slate-700 dark:text-slate-800'
                          }`} 
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Lesson Title Description */}
              <div>
                <label className="text-slate-400 font-bold mb-1 block">DARS MAVZUSI / VAZIFA</label>
                <input
                  type="text"
                  required
                  id="grade-topic-input"
                  value={lessonTitle}
                  onChange={(e) => setLessonTitle(e.target.value)}
                  placeholder="Masalan: Array methods yoki SQL darsligi"
                  className={`w-full p-3 rounded-xl border focus:outline-none ${
                    isDark ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-205'
                  }`}
                />
              </div>

              {/* Feedback notes */}
              <div>
                <label className="text-slate-400 font-bold mb-1 block">USTOZ TAVSIYASI (IZOH)</label>
                <textarea
                  id="grade-feedback-input"
                  value={feedbackNotes}
                  onChange={(e) => setFeedbackNotes(e.target.value)}
                  placeholder="Amaliy ish kamchiliklari, maqtovlar yoki uy vazifasi kamchiliklari haqida yozing..."
                  className={`w-full p-3 rounded-xl border focus:outline-none min-h-16 ${
                    isDark ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-205'
                  }`}
                />
              </div>

              <button
                type="submit"
                id="sumbit-grade-btn"
                className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl shadow-lg transition"
              >
                Bahoni Saqlash & Yuborish
              </button>
            </form>
          </div>

        </div>

        {/* Right Side Column - Grades Archival database list */}
        <div className={`lg:col-span-7 p-6 rounded-3xl border flex flex-col gap-4 ${
          isDark ? 'bg-slate-900 border-slate-850 text-white' : 'bg-white border-slate-100 text-slate-800'
        }`}>
          <div>
            <h4 className="font-bold text-sm font-display mb-1 flex items-center gap-2">
              <FileText className="h-4.5 w-4.5 text-indigo-400" />
              Guruh Baholar Jurnali ({myGrades.length} ta)
            </h4>
            <p className="text-[11px] text-slate-400">O‘quvchilar mustaqil amaliy ishlari bo‘yicha siz belgilagan barcha o‘tgan baholar ro‘yxati</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-slate-800/80 text-slate-400">
                  <th className="py-2.5 font-bold">Talaba</th>
                  <th className="py-2.5 font-bold">Mavzu / Sana</th>
                  <th className="py-2.5 font-bold text-center">Baho</th>
                  <th className="py-2.5 font-bold text-right text-slate-400">Amallar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/40">
                {myGrades.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-8 text-center text-slate-405 italic">
                      Hozircha kiritilgan baholar mavjud emas! Chapdagi form yordamida baholang.
                    </td>
                  </tr>
                ) : (
                  [...myGrades].reverse().map((g) => {
                    const studentName = students.find(s => s.id === g.studentId)?.name || 'Noma‘lum';
                    return (
                      <tr key={g.id} className="hover:bg-slate-800/20">
                        <td className="py-3 font-bold pr-2">{studentName}</td>
                        <td className="py-3">
                          <span className="block font-medium mb-0.5 max-w-xs truncate">{g.lessonTitle}</span>
                          <span className="text-[10px] text-slate-400 font-mono">{g.date}</span>
                        </td>
                        <td className="py-3 text-center">
                          <span className={`px-2 py-0.5 rounded font-mono font-bold ${
                            g.score >= 4 
                              ? 'bg-emerald-500/10 text-emerald-450' 
                              : g.score === 3 
                                ? 'bg-amber-500/10 text-amber-450' 
                                : 'bg-rose-500/10 text-rose-450'
                          }`}>
                            {g.score} / 5
                          </span>
                        </td>
                        <td className="py-3 text-right">
                          <button
                            id={`delete-grade-btn-${g.id}`}
                            onClick={() => {
                              if (confirm('Ushbu bahoni o‘chirib yubormoqchimisiz?')) {
                                onDeleteGrade(g.id);
                              }
                            }}
                            className="p-1.5 hover:bg-rose-500/10 text-slate-400 hover:text-rose-450 rounded-lg transition"
                            title="Bahoni o'chirish"
                          >
                            <Trash2 className="h-3.8 w-3.8" />
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  );
}
