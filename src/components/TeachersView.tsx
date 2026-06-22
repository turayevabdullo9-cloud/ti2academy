/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Plus, 
  Trash2, 
  Edit3, 
  UserPlus, 
  PhoneCall, 
  BookOpen, 
  Coins, 
  Sparkles,
  Award,
  AlertOctagon
} from 'lucide-react';
import { Teacher } from '../types';

interface TeachersViewProps {
  teachers: Teacher[];
  onAddTeacher: (teacher: Omit<Teacher, 'id'>) => void;
  onUpdateTeacher: (teacher: Teacher) => void;
  onDeleteTeacher: (id: string) => void;
  isDark: boolean;
}

export default function TeachersView({
  teachers,
  onAddTeacher,
  onUpdateTeacher,
  onDeleteTeacher,
  isDark
}: TeachersViewProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState<Teacher | null>(null);

  // Form Fields
  const [fio, setFio] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [baseSalary, setBaseSalary] = useState(4000000);
  const [bonus, setBonus] = useState(0);
  const [fine, setFine] = useState(0);

  const openAddForm = () => {
    setEditingTeacher(null);
    setFio('');
    setPhone('+998 ');
    setSubject('');
    setBaseSalary(4000000);
    setBonus(0);
    setFine(0);
    setShowAddModal(true);
  };

  const openEditForm = (teacher: Teacher) => {
    setEditingTeacher(teacher);
    setFio(teacher.name);
    setPhone(teacher.phone);
    setSubject(teacher.subject);
    setBaseSalary(teacher.baseSalary);
    setBonus(teacher.bonus);
    setFine(teacher.fine);
    setShowAddModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fio.trim() || !subject.trim()) return;

    if (editingTeacher) {
      onUpdateTeacher({
        ...editingTeacher,
        name: fio,
        phone,
        subject,
        baseSalary: Number(baseSalary),
        bonus: Number(bonus),
        fine: Number(fine)
      });
    } else {
      onAddTeacher({
        name: fio,
        phone,
        subject,
        baseSalary: Number(baseSalary),
        bonus: Number(bonus),
        fine: Number(fine)
      });
    }
    setShowAddModal(false);
  };

  return (
    <div className="flex flex-col gap-6 w-full animate-fade-in">
      
      {/* Visual top bar of teachers */}
      <div className={`p-5 rounded-3xl border flex items-center justify-between transition-all ${
        isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
      }`}>
        <div>
          <h3 className={`text-base font-bold font-display ${isDark ? 'text-white' : 'text-slate-800'}`}>
            Ustozlar va Mentollar Ro‘yxati
          </h3>
          <p className="text-xs text-slate-400">Markaz o‘qituvchilari maosh sozlamalari va telefon raqamlari boshqaruvi</p>
        </div>
        
        <button
          id="btn-teacher-add"
          onClick={openAddForm}
          className="flex items-center gap-1.5 px-4.5 py-2.5 bg-emerald-500 text-white rounded-xl text-xs font-semibold hover:bg-emerald-600 transition-all cursor-pointer shadow-md"
        >
          <Plus className="h-4 w-4" />
          Yangi O‘qituvchi Qo‘shish
        </button>
      </div>

      {/* Grid listing of teacher ledger cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {teachers.map((teacher) => (
          <div
            key={teacher.id}
            className={`p-5 rounded-3xl border flex flex-col justify-between transition-all hover:shadow-md ${
              isDark ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-100 text-slate-800'
            }`}
          >
            {/* Top Area */}
            <div>
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-tr from-indigo-500 to-indigo-655 flex items-center justify-center text-white text-lg font-bold font-display">
                    {teacher.name[0]}
                  </div>
                  <div>
                    <h4 className="font-bold text-base font-display leading-tight">{teacher.name}</h4>
                    <span className="text-[10.5px] font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-full mt-1.5 inline-block">
                      {teacher.subject} Mutaxassisi
                    </span>
                  </div>
                </div>

                {/* Edit action triggers */}
                <div className="flex gap-1">
                  <button
                    id={`teacher-edit-${teacher.id}`}
                    onClick={() => openEditForm(teacher)}
                    className={`p-1.5 rounded-lg border hover:scale-105 transition-all cursor-pointer ${
                      isDark 
                        ? 'bg-slate-805 border-slate-700 text-slate-300 hover:bg-slate-700' 
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                    title="Tahrirlash"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                  </button>
                  <button
                    id={`teacher-delete-${teacher.id}`}
                    onClick={() => onDeleteTeacher(teacher.id)}
                    className="p-1.5 rounded-lg border border-rose-500/20 bg-rose-500/10 text-rose-500 hover:scale-105 transition-all cursor-pointer"
                    title="O‘chirish"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Center Details */}
              <div className="mt-5 space-y-2.5 text-xs">
                {/* Contact phone */}
                <div className="flex items-center gap-2">
                  <PhoneCall className="h-4 w-4 text-emerald-500 shrink-0" />
                  <span className="font-mono text-slate-400">{teacher.phone}</span>
                </div>

                {/* Payroll summaries for this teacher */}
                <div className={`p-4 rounded-2xl border ${isDark ? 'bg-slate-850 border-slate-800' : 'bg-slate-50 border-slate-200/40'}`}>
                  <span className="text-[9.5px] text-slate-400 font-bold uppercase tracking-widest block mb-2.5">Oylik Maosh Sozlamasi</span>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div>
                      <span className="text-[10px] text-slate-400 block font-medium">Asosiy</span>
                      <span className="font-bold font-mono text-xs text-slate-300 mt-1 block">
                        {(teacher.baseSalary / 1000000).toFixed(1)}M UZS
                      </span>
                    </div>

                    <div>
                      <span className="text-[10px] text-emerald-500 block font-semibold flex items-center justify-center gap-0.5">
                        <Award className="h-3.5 w-3.5 text-emerald-500 inline shrink-0" /> Bonus
                      </span>
                      <span className="font-bold font-mono text-xs text-emerald-500 mt-1 block">
                        {teacher.bonus > 0 ? `+${teacher.bonus / 1000}k` : '0'}
                      </span>
                    </div>

                    <div>
                      <span className="text-[10px] text-rose-500 block font-semibold flex items-center justify-center gap-0.5">
                        <AlertOctagon className="h-3.5 w-3.5 text-rose-500 inline shrink-0" /> Jarima
                      </span>
                      <span className="font-bold font-mono text-xs text-rose-500 mt-1 block">
                        {teacher.fine > 0 ? `-${teacher.fine / 1000}k` : '0'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom calculation status */}
            <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800/80 flex items-center justify-between text-xs">
              <span className="text-slate-400">Tahminiy jami oylik:</span>
              <span className="font-bold font-mono text-emerald-400">
                {(teacher.baseSalary + teacher.bonus - teacher.fine).toLocaleString('uz-UZ')} UZS
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Teacher Modal Form */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
          <form 
            onSubmit={handleSubmit}
            className={`w-full max-w-lg rounded-3xl p-6 relative shadow-2xl transition-all ${
              isDark ? 'bg-slate-900 text-white border border-slate-800' : 'bg-white text-slate-800'
            }`}
          >
            <h3 className="text-lg font-bold font-display mb-4 flex items-center gap-2">
              <UserPlus className="h-5 w-5 text-indigo-500" />
              {editingTeacher ? 'Ustoz Sozlamalarini Tahrirlash' : 'Yangi O‘qituvchi Qo‘shish'}
            </h3>

            <div className="flex flex-col gap-4 mb-6 text-xs">
              <div>
                <label className="text-xs font-semibold block mb-1 text-slate-400">F.I.O (To‘liq ism sharifi)</label>
                <input
                  id="form-teacher-name"
                  type="text"
                  required
                  placeholder="Masalan: Sardor Olimov"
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
                    id="form-teacher-phone"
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
                  <label className="text-xs font-semibold block mb-1 text-slate-400">Mutaxassisligi (O‘quv fani)</label>
                  <input
                    id="form-teacher-subject"
                    type="text"
                    required
                    placeholder="Masalan: Python Django Core"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className={`w-full p-2.5 rounded-xl text-sm border focus:outline-none focus:ring-1 focus:ring-emerald-500 ${
                      isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200'
                    }`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-semibold block mb-1 text-slate-400">Asosiy Oylik Maosh</label>
                  <input
                    id="form-teacher-basesalary"
                    type="number"
                    required
                    value={baseSalary}
                    onChange={(e) => setBaseSalary(Number(e.target.value))}
                    className={`w-full p-2.5 rounded-xl text-sm border focus:outline-none focus:ring-1 focus:ring-emerald-500 ${
                      isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200'
                    }`}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold block mb-1 text-slate-400">Bonus miqdori</label>
                  <input
                    id="form-teacher-bonus"
                    type="number"
                    value={bonus}
                    onChange={(e) => setBonus(Number(e.target.value))}
                    className={`w-full p-2.5 rounded-xl text-sm border focus:outline-none focus:ring-1 focus:ring-emerald-500 ${
                      isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200'
                    }`}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold block mb-1 text-slate-400">Jarima miqdori</label>
                  <input
                    id="form-teacher-fine"
                    type="number"
                    value={fine}
                    onChange={(e) => setFine(Number(e.target.value))}
                    className={`w-full p-2.5 rounded-xl text-sm border focus:outline-none focus:ring-1 focus:ring-emerald-500 ${
                      isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200'
                    }`}
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-2 justify-end">
              <button
                type="button"
                id="form-teacher-cancel"
                onClick={() => setShowAddModal(false)}
                className={`px-4 py-2.5 rounded-xl text-xs font-semibold cursor-pointer ${
                  isDark ? 'bg-slate-805 hover:bg-slate-755' : 'bg-slate-100 hover:bg-slate-200 text-slate-755'
                }`}
              >
                Bekor qilish
              </button>
              <button
                type="submit"
                id="form-teacher-submit"
                className="px-5 py-2.5 bg-emerald-500 rounded-xl text-xs font-semibold text-white hover:bg-emerald-600 cursor-pointer shadow-md"
              >
                {editingTeacher ? 'Ma‘lumotlarni saqlash' : 'O\'qituvchini qo\'shish'}
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}
