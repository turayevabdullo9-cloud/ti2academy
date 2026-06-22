/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Trash2, 
  Edit3, 
  UserPlus, 
  Download, 
  PhoneCall, 
  CircleDollarSign,
  GraduationCap,
  Calendar,
  Sparkles,
  Info,
  X,
  Check
} from 'lucide-react';
import { Student, Group, Course } from '../types';

interface StudentsViewProps {
  students: Student[];
  groups: Group[];
  courses: Course[];
  onAddStudent: (student: Omit<Student, 'id' | 'balance'>) => void;
  onUpdateStudent: (student: Student) => void;
  onDeleteStudent: (id: string) => void;
  isDark: boolean;
}

export default function StudentsView({
  students,
  groups,
  courses,
  onAddStudent,
  onUpdateStudent,
  onDeleteStudent,
  isDark
}: StudentsViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGroupFilter, setSelectedGroupFilter] = useState('all');
  const [selectedCourseFilter, setSelectedCourseFilter] = useState('all');
  const [selectedBalanceFilter, setSelectedBalanceFilter] = useState('all'); // all, debt, pad_ahead

  // New student form states
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  
  // Modal Fields
  const [fio, setFio] = useState('');
  const [phone, setPhone] = useState('');
  const [parentPhone, setParentPhone] = useState('');
  const [selectedGroupId, setSelectedGroupId] = useState('');
  const [discount, setDiscount] = useState(0);

  // Details Modal
  const [selectedStudentDetail, setSelectedStudentDetail] = useState<Student | null>(null);

  // Excel/PDF simulated export feedbacks
  const [exportFeedBack, setExportFeedBack] = useState('');

  // Handle Opening Forms
  const openAddForm = () => {
    setEditingStudent(null);
    setFio('');
    setPhone('+998 ');
    setParentPhone('+998 ');
    setSelectedGroupId(groups[0]?.id || '');
    setDiscount(0);
    setShowAddModal(true);
  };

  const openEditForm = (student: Student) => {
    setEditingStudent(student);
    setFio(student.name);
    setPhone(student.phone);
    setParentPhone(student.parentPhone);
    setSelectedGroupId(student.groupId);
    setDiscount(student.discount);
    setShowAddModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fio.trim()) return;

    const group = groups.find(g => g.id === selectedGroupId);
    const courseId = group ? group.courseId : courses[0]?.id || '';

    if (editingStudent) {
      onUpdateStudent({
        ...editingStudent,
        name: fio,
        phone,
        parentPhone,
        groupId: selectedGroupId,
        courseId,
        discount
      });
    } else {
      onAddStudent({
        name: fio,
        phone,
        parentPhone,
        groupId: selectedGroupId,
        courseId,
        registeredDate: new Date().toISOString().split('T')[0],
        discount: Number(discount)
      });
    }
    setShowAddModal(false);
  };

  const triggerExport = (format: 'Excel' | 'PDF') => {
    setExportFeedBack(`Markaz talabalari jadvali ${format} formatida eksport qilinmoqda...`);
    setTimeout(() => {
      setExportFeedBack(`Yuborildi! "edu_students_6_june_${format === 'Excel' ? 'xlsx' : 'pdf'}" yuklab olindi.`);
      setTimeout(() => setExportFeedBack(''), 3000);
    }, 1500);
  };

  // Filter students
  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          student.phone.includes(searchTerm);
    const matchesGroup = selectedGroupFilter === 'all' || student.groupId === selectedGroupFilter;
    const matchesCourse = selectedCourseFilter === 'all' || student.courseId === selectedCourseFilter;
    const matchesBalance = 
      selectedBalanceFilter === 'all' || 
      (selectedBalanceFilter === 'debt' && student.balance < 0) ||
      (selectedBalanceFilter === 'pad_ahead' && student.balance > 0);

    return matchesSearch && matchesGroup && matchesCourse && matchesBalance;
  });

  return (
    <div className="flex flex-col gap-6 w-full animate-fade-in">
      
      {/* Visual filter bar & CRUD search controls */}
      <div className={`p-5 rounded-3xl border flex flex-col gap-4 transition-all ${
        isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
      }`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              id="student-search-input"
              type="text"
              placeholder="F.I.O yoki telefon orqali qidirish..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm border focus:outline-none focus:ring-1 focus:ring-emerald-500 ${
                isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-700'
              }`}
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            
            {/* Action buttons */}
            <button
              id="student-add-btn"
              onClick={openAddForm}
              className="flex items-center gap-1.5 px-4.5 py-2.5 bg-emerald-500 text-white rounded-xl text-xs font-semibold hover:bg-emerald-600 transition-all cursor-pointer shadow-md"
            >
              <Plus className="h-4 w-4" />
              Yangi O'quvchi Qo'shish
            </button>

            {/* Exporting helpers */}
            <button
              id="student-export-excel-btn"
              onClick={() => triggerExport('Excel')}
              className={`flex items-center gap-1 px-3.5 py-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                isDark 
                  ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700' 
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Download className="h-3.5 w-3.5 text-emerald-500" />
              Excel Export
            </button>

            <button
              id="student-export-pdf-btn"
              onClick={() => triggerExport('PDF')}
              className={`flex items-center gap-1 px-3.5 py-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                isDark 
                  ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700' 
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Download className="h-3.5 w-3.5 text-rose-500" />
              PDF Export
            </button>
          </div>
        </div>

        {/* Filters Selectors Row */}
        <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-slate-200 dark:border-slate-800 text-xs">
          <div className="flex items-center gap-1 text-slate-400 font-semibold mr-2">
            <Filter className="h-3.5 w-3.5" />
            <span>Filtrlar:</span>
          </div>

          {/* Group Filter Selection */}
          <select
            id="student-filter-group"
            value={selectedGroupFilter}
            onChange={(e) => setSelectedGroupFilter(e.target.value)}
            className={`p-2 rounded-xl border focus:outline-none focus:ring-1 focus:ring-emerald-500 ${
              isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-600'
            }`}
          >
            <option value="all">Barcha Guruhlar</option>
            {groups.map(g => (
              <option key={g.id} value={g.id}>{g.name}</option>
            ))}
          </select>

          {/* Course filter selection */}
          <select
            id="student-filter-course"
            value={selectedCourseFilter}
            onChange={(e) => setSelectedCourseFilter(e.target.value)}
            className={`p-2 rounded-xl border focus:outline-none focus:ring-1 focus:ring-emerald-500 ${
              isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-600'
            }`}
          >
            <option value="all">Barcha Kurslar</option>
            {courses.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>

          {/* Balance sheet filter */}
          <select
            id="student-filter-balance"
            value={selectedBalanceFilter}
            onChange={(e) => setSelectedBalanceFilter(e.target.value)}
            className={`p-2 rounded-xl border focus:outline-none focus:ring-1 focus:ring-emerald-500 ${
              isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-600'
            }`}
          >
            <option value="all">Barcha To‘lov Holatlari</option>
            <option value="debt">Faqat Qarzdorlar (- Summa)</option>
            <option value="pad_ahead">Faqat Oldindan To'laganlar (+ Summa)</option>
          </select>

          {/* Filter Cleaners */}
          {(selectedGroupFilter !== 'all' || selectedCourseFilter !== 'all' || selectedBalanceFilter !== 'all') && (
            <button
              id="student-clear-filter"
              onClick={() => {
                setSelectedGroupFilter('all');
                setSelectedCourseFilter('all');
                setSelectedBalanceFilter('all');
              }}
              className="text-emerald-500 hover:text-emerald-600 font-semibold cursor-pointer underline hover:no-underline"
            >
              Filtrlarni tozalash
            </button>
          )}
        </div>

        {/* Live Export Notification Alerts */}
        {exportFeedBack && (
          <div className="bg-indigo-500/10 text-indigo-400 p-3 rounded-xl flex items-center gap-2 font-medium text-xs border border-indigo-500/10">
            <Check className="h-4 w-4 animate-bounce" />
            <span>{exportFeedBack}</span>
          </div>
        )}
      </div>

      {/* Grid of Student Cards or Table of listing */}
      <div className={`rounded-3xl border overflow-hidden transition-all ${
        isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
      }`}>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className={`border-b font-semibold ${isDark ? 'border-slate-800 text-slate-400 bg-slate-900/60' : 'border-slate-100 text-slate-500 bg-slate-50/10'}`}>
                <th className="py-4 px-5">T/r</th>
                <th className="py-4 px-4">Talaba F.I.O</th>
                <th className="py-4 px-4">Telefon</th>
                <th className="py-4 px-4">Biriktirilgan Guruh / Kurs</th>
                <th className="py-4 px-4 text-center">Yolg‘dor To‘lovi (Chegirma)</th>
                <th className="py-4 px-4 text-center">Balans (Balans Holati)</th>
                <th className="py-4 px-5 text-right font-display uppercase tracking-wider">Boshqarish</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-150 dark:divide-slate-800">
              {filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-10 text-slate-400 font-medium">
                    Izlanayotgan filtr talablariga mos keladigan talabalar topilmadi.
                  </td>
                </tr>
              ) : (
                filteredStudents.map((student, index) => {
                  const sGroup = groups.find(g => g.id === student.groupId);
                  const sCourse = courses.find(c => c.id === student.courseId);

                  const isDebt = student.balance < 0;
                  const isPaidAhead = student.balance > 0;

                  return (
                    <tr 
                      key={student.id} 
                      className={`hover:bg-slate-50/15 transition-all text-[12.5px] ${
                        selectedStudentDetail?.id === student.id ? (isDark ? 'bg-slate-850' : 'bg-emerald-50/30') : ''
                      }`}
                    >
                      <td className="py-3 px-5 font-mono text-slate-400">{index + 1}</td>
                      <td className="py-3 px-4 font-bold text-slate-200 dark:text-slate-100">
                        <button
                          onClick={() => setSelectedStudentDetail(student)}
                          className="hover:underline text-left cursor-pointer flex items-center gap-1.5 focus:outline-none"
                        >
                          {student.name}
                          <Info className="h-3.5 w-3.5 text-slate-400 shrink-0 inline" />
                        </button>
                      </td>
                      <td className="py-3 px-4 font-mono text-slate-500">{student.phone}</td>
                      <td className="py-3 px-4">
                        <span className="font-semibold block text-slate-300 dark:text-slate-200">
                          {sGroup ? sGroup.name : 'Guruh biriktirilmagan'}
                        </span>
                        <span className="text-[10.5px] text-slate-400 block mt-0.5">
                          {sCourse ? sCourse.name : 'Kurs belgilanmagan'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <span className="font-medium font-mono text-slate-400 block">
                          {sCourse ? sCourse.price.toLocaleString('uz-UZ') : 0} UZS
                        </span>
                        {student.discount > 0 && (
                          <span className="text-[10.5px] text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded font-bold font-mono inline-block mt-0.5">
                            -{student.discount.toLocaleString('uz-UZ')} UZS chegirma
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-center">
                        <div className="flex flex-col items-center">
                          <span className={`font-bold font-mono text-sm block ${
                            isDebt ? 'text-rose-500' : isPaidAhead ? 'text-emerald-500' : 'text-slate-400'
                          }`}>
                            {isPaidAhead ? '+' : ''}{student.balance.toLocaleString('uz-UZ')} UZS
                          </span>
                          <span className={`text-[9.5px] px-2 py-0.5 rounded-full font-semibold inline-block mt-1 ${
                            isDebt 
                              ? 'bg-rose-500/10 text-rose-500' 
                              : isPaidAhead 
                                ? 'bg-emerald-500/10 text-emerald-500' 
                                : 'bg-slate-400/10 text-slate-400'
                          }`}>
                            {isDebt ? 'Qarzdor' : isPaidAhead ? 'Oldindan to‘langan' : 'Hisob-kitob 0%'}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-5 text-right">
                        <div className="flex items-center justify-end gap-1.5 list-none">
                          <button
                            id={`student-edit-btn-${student.id}`}
                            onClick={() => openEditForm(student)}
                            className={`p-1.5 rounded-lg border hover:scale-105 transition-all cursor-pointer ${
                              isDark 
                                ? 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700' 
                                : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                            }`}
                            title="O`zgartirish"
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                          </button>
                          <button
                            id={`student-delete-btn-${student.id}`}
                            onClick={() => onDeleteStudent(student.id)}
                            className="p-1.5 rounded-lg border border-rose-500/20 bg-rose-500/10 text-rose-500 hover:scale-105 transition-all cursor-pointer"
                            title="O`chirish"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Student modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
          <form 
            onSubmit={handleSubmit}
            className={`w-full max-w-lg rounded-3xl p-6 relative shadow-2xl transition-all ${
              isDark ? 'bg-slate-900 text-white border border-slate-800' : 'bg-white text-slate-800'
            }`}
          >
            <h3 className="text-lg font-bold font-display mb-4 flex items-center gap-2">
              <UserPlus className="h-5 w-5 text-emerald-500" />
              {editingStudent ? 'O‘quvchi Ma‘lumotlarini Tahrirlash' : 'Yangi O‘quvchi Qo‘shish'}
            </h3>

            <div className="flex flex-col gap-4 mb-6">
              <div>
                <label className="text-xs font-semibold block mb-1 text-slate-400">F.I.O (To‘liq ism sharifi)</label>
                <input
                  id="form-student-name"
                  type="text"
                  required
                  placeholder="Masalan: Abdullo To‘rayev"
                  value={fio}
                  onChange={(e) => setFio(e.target.value)}
                  className={`w-full p-2.5 rounded-xl text-sm border focus:outline-none focus:ring-1 focus:ring-emerald-500 ${
                    isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold block mb-1 text-slate-400">Telefon raqami</label>
                  <input
                    id="form-student-phone"
                    type="text"
                    required
                    placeholder="+998 "
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={`w-full p-2.5 rounded-xl text-sm border focus:outline-none focus:ring-1 focus:ring-emerald-500 ${
                      isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200'
                    }`}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold block mb-1 text-slate-400">Ota-ona telefon raqami</label>
                  <input
                    id="form-student-parent-phone"
                    type="text"
                    required
                    placeholder="+998 "
                    value={parentPhone}
                    onChange={(e) => setParentPhone(e.target.value)}
                    className={`w-full p-2.5 rounded-xl text-sm border focus:outline-none focus:ring-1 focus:ring-emerald-500 ${
                      isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200'
                    }`}
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold block mb-1 text-slate-400">Sinf guruhi</label>
                <select
                  id="form-student-group"
                  value={selectedGroupId}
                  onChange={(e) => setSelectedGroupId(e.target.value)}
                  className={`w-full p-2.5 rounded-xl text-sm border focus:outline-none focus:ring-1 focus:ring-emerald-500 ${
                    isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  {groups.map(g => (
                    <option key={g.id} value={g.id}>{g.name} ({courses.find(c => c.id === g.courseId)?.name})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold block mb-1 text-slate-400">Oylik Chegirma miqdori (UZS)</label>
                <input
                  id="form-student-discount"
                  type="number"
                  placeholder="0"
                  value={discount}
                  onChange={(e) => setDiscount(Number(e.target.value))}
                  className={`w-full p-2.5 rounded-xl text-sm border focus:outline-none focus:ring-1 focus:ring-emerald-500 ${
                    isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                />
              </div>
            </div>

            <div className="flex gap-2 justify-end">
              <button
                type="button"
                id="form-student-cancel"
                onClick={() => setShowAddModal(false)}
                className={`px-4 py-2.5 rounded-xl text-xs font-semibold cursor-pointer ${
                  isDark ? 'bg-slate-805 hover:bg-slate-755' : 'bg-slate-100 hover:bg-slate-200 text-slate-750'
                }`}
              >
                Bekor qilish
              </button>
              <button
                type="submit"
                id="form-student-submit"
                className="px-5 py-2.5 bg-emerald-500 rounded-xl text-xs font-semibold text-white hover:bg-emerald-600 cursor-pointer shadow-md"
              >
                {editingStudent ? 'Tahrirlarni saqlash' : 'O\'quvchini qo\'shish'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Student Details and Performance sliding card sheet */}
      {selectedStudentDetail && (
        <div className="fixed inset-y-0 right-0 z-50 w-full max-w-lg bg-slate-900 border-l border-slate-800 p-6 shadow-2xl overflow-y-auto flex flex-col justify-between animate-slide-in">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
              <span className="font-bold text-sm text-slate-400 uppercase tracking-widest font-display">Talaba Profili</span>
              <button 
                onClick={() => setSelectedStudentDetail(null)} 
                className="p-1 rounded-full hover:bg-slate-800 text-slate-400 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <div className="h-16 w-16 bg-gradient-to-tr from-emerald-500 via-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center text-white text-2xl font-bold font-display shadow-lg">
                {selectedStudentDetail.name[0]}
              </div>
              <div>
                <h4 className="font-bold text-lg text-white font-display leading-tight">{selectedStudentDetail.name}</h4>
                <p className="text-xs text-slate-400 mt-1">Ro'yxatdan o'tgan: {selectedStudentDetail.registeredDate}</p>
                <div className="flex items-center gap-1.5 mt-2">
                  <span className="text-[10px] bg-slate-800 text-emerald-400 px-2 py-0.5 rounded-full font-bold">
                    Balans: {selectedStudentDetail.balance.toLocaleString('uz-UZ')} UZS
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="bg-slate-800/40 border border-slate-800 p-3.5 rounded-2xl flex flex-col">
                <span className="text-slate-400 text-[10px] uppercase font-bold tracking-widest">Shaxsiy Tel</span>
                <span className="text-slate-200 text-xs font-mono font-bold mt-1.5 flex items-center gap-1">
                  <PhoneCall className="h-3.5 w-3.5 text-emerald-500" />
                  {selectedStudentDetail.phone}
                </span>
              </div>
              <div className="bg-slate-800/40 border border-slate-800 p-3.5 rounded-2xl flex flex-col">
                <span className="text-slate-400 text-[10px] uppercase font-bold tracking-widest">Ota-ona Tel</span>
                <span className="text-slate-200 text-xs font-mono font-bold mt-1.5 flex items-center gap-1">
                  <PhoneCall className="h-3.5 w-3.5 text-indigo-400" />
                  {selectedStudentDetail.parentPhone}
                </span>
              </div>
            </div>

            {/* Attendance & Grades simulation charts for deep detail */}
            <div className="space-y-4">
              <div className="bg-slate-850 p-4 rounded-3xl border border-slate-800">
                <h5 className="font-bold text-xs font-display flex items-center gap-1.5 text-slate-100 uppercase tracking-widest mb-3">
                  <GraduationCap className="h-4 w-4 text-purple-400" />
                  Kurs Natijalari va O`zlashtirish (%)
                </h5>
                <div className="space-y-3">
                  {[
                    { label: 'Oylik test imtihonlari', perc: 86, color: 'bg-emerald-500' },
                    { label: 'Amaliy proyektlar', perc: 94, color: 'bg-indigo-500' },
                    { label: 'Darsdagi faollik', perc: 78, color: 'bg-amber-500' },
                  ].map((perf, i) => (
                    <div key={i} className="text-xs">
                      <div className="flex justify-between text-slate-200 font-semibold mb-1">
                        <span>{perf.label}</span>
                        <span className="font-mono text-slate-400">{perf.perc}%</span>
                      </div>
                      <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div style={{ width: `${perf.perc}%` }} className={`${perf.color} h-full rounded-full`} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-slate-850 p-4 rounded-3xl border border-slate-800">
                <h5 className="font-bold text-xs font-display flex items-center gap-1.5 text-slate-100 uppercase tracking-widest mb-3">
                  <Calendar className="h-4 w-4 text-blue-400" />
                  So`nggi Davomat Oylik Stati
                </h5>
                <div className="grid grid-cols-4 gap-2 text-center text-xs">
                  <div className="bg-slate-800 p-2 rounded-xl">
                    <span className="text-emerald-500 font-bold block text-sm">24</span>
                    <span className="text-slate-400 text-[9px] uppercase tracking-wider block mt-0.5">Kelgan</span>
                  </div>
                  <div className="bg-slate-800 p-2 rounded-xl">
                    <span className="text-rose-500 font-bold block text-sm">2</span>
                    <span className="text-slate-400 text-[9px] uppercase tracking-wider block mt-0.5">Kelmadi</span>
                  </div>
                  <div className="bg-slate-800 p-2 rounded-xl">
                    <span className="text-amber-500 font-bold block text-sm">1</span>
                    <span className="text-slate-400 text-[9px] uppercase tracking-wider block mt-0.5">Kechikdi</span>
                  </div>
                  <div className="bg-slate-800 p-2 rounded-xl">
                    <span className="text-indigo-400 font-bold block text-sm">1</span>
                    <span className="text-slate-400 text-[9px] uppercase tracking-wider block mt-0.5">Sababli</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-800 mt-6 flex justify-end">
            <button
              onClick={() => setSelectedStudentDetail(null)}
              className="px-5 py-2.5 bg-slate-800 hover:bg-slate-755 text-xs text-white rounded-xl font-bold cursor-pointer"
            >
              Profillari yopish
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
