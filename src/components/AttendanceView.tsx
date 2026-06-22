/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  CheckCircle, 
  XCircle, 
  AlertCircle, 
  Calendar, 
  Users, 
  Save, 
  Send, 
  Check, 
  Sparkles,
  Search,
  MessageSquare
} from 'lucide-react';
import { Group, Student, AttendanceRecord, AttendanceStatus, NotificationLog } from '../types';

interface AttendanceViewProps {
  groups: Group[];
  students: Student[];
  attendanceRecords: AttendanceRecord[];
  onSaveAttendance: (records: AttendanceRecord[]) => void;
  onSendNotification: (notif: Omit<NotificationLog, 'id' | 'sentAt'>) => void;
  isDark: boolean;
}

export default function AttendanceView({
  groups,
  students,
  attendanceRecords,
  onSaveAttendance,
  onSendNotification,
  isDark
}: AttendanceViewProps) {
  const [selectedGroupId, setSelectedGroupId] = useState(groups[0]?.id || '');
  const [selectedDate, setSelectedDate] = useState('2026-06-06'); // Default to current system date
  
  // Local state for taking attendance
  type AttendanceLocal = { [studentId: string]: AttendanceStatus };
  const [localAttendance, setLocalAttendance] = useState<AttendanceLocal>({});
  const [isSaved, setIsSaved] = useState(false);
  const [smsFeedback, setSmsFeedback] = useState<{ [studentId: string]: string }>({});

  // Filter students for the selected group
  const groupStudents = students.filter(s => s.groupId === selectedGroupId);

  // Load existing attendance if any for this group + date, or reset
  useEffect(() => {
    const existing = attendanceRecords.filter(
      r => r.groupId === selectedGroupId && r.date === selectedDate
    );

    const initial: AttendanceLocal = {};
    groupStudents.forEach(st => {
      const rec = existing.find(r => r.studentId === st.id);
      initial[st.id] = rec ? rec.status : 'Kelgan'; // Default is 'Kelgan' if not logged
    });

    setLocalAttendance(initial);
    setIsSaved(false);
  }, [selectedGroupId, selectedDate, attendanceRecords, students]);

  const handleStatusChange = (studentId: string, status: AttendanceStatus) => {
    setLocalAttendance(prev => ({
      ...prev,
      [studentId]: status
    }));
    setIsSaved(false);
  };

  const handleSave = () => {
    const recordsToSave: AttendanceRecord[] = groupStudents.map(student => ({
      id: `at_gen_${student.id}_${selectedDate}`,
      groupId: selectedGroupId,
      studentId: student.id,
      date: selectedDate,
      status: localAttendance[student.id] || 'Kelgan',
      markedBy: 'Administrator',
      timestamp: `${selectedDate} ${new Date().toTimeString().split(' ')[0].substring(0, 5)}`
    }));

    onSaveAttendance(recordsToSave);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const handleSendParentSMS = (student: Student, status: AttendanceStatus) => {
    const parentPhone = student.parentPhone;
    const message = status === 'Kelmagan'
      ? `Hurmatli ota-ona! Farzandingiz ${student.name} bugun, ${selectedDate} kuni, darsda ishtirok etmadi.`
      : `Hurmatli ota-ona! Farzandingiz ${student.name} bugun darsga kechikib (soat ${new Date().toTimeString().substring(0, 5)} da) keldi.`;

    onSendNotification({
      type: 'SMS',
      recipient: parentPhone,
      message,
      status: 'Yuborildi',
      category: 'Davomat Warning'
    });

    setSmsFeedback(prev => ({
      ...prev,
      [student.id]: 'SMS Ota-onaga yuborildi!'
    }));

    setTimeout(() => {
      setSmsFeedback(prev => {
        const copy = { ...prev };
        delete copy[student.id];
        return copy;
      });
    }, 3000);
  };

  const statuses: { value: AttendanceStatus; label: string; color: string; border: string; bg: string }[] = [
    { value: 'Kelgan', label: 'Kelgan', color: 'text-emerald-500', border: 'border-emerald-500/20', bg: 'bg-emerald-500/10' },
    { value: 'Kelmagan', label: 'Kelmadi', color: 'text-rose-500', border: 'border-rose-500/20', bg: 'bg-rose-500/10' },
    { value: 'Sababli', label: 'Sababli', color: 'text-indigo-400', border: 'border-indigo-400/20', bg: 'bg-indigo-500/10' },
    { value: 'Kechikkan', label: 'Kechikdi', color: 'text-amber-500', border: 'border-amber-500/20', bg: 'bg-amber-500/10' }
  ];

  return (
    <div className="flex flex-col gap-6 w-full animate-fade-in">
      
      {/* Date & Group Selector Panel */}
      <div className={`p-5 rounded-3xl border flex flex-col sm:flex-row items-stretch sm:items-center gap-4 transition-all ${
        isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
      }`}>
        {/* Selector fields */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold block mb-1 text-slate-400">Guruhni tanlang</label>
            <select
              id="attendance-group-select"
              value={selectedGroupId}
              onChange={(e) => setSelectedGroupId(e.target.value)}
              className={`w-full p-2.5 rounded-xl text-sm border focus:outline-none focus:ring-1 focus:ring-emerald-500 ${
                isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-700'
              }`}
            >
              {groups.map(g => (
                <option key={g.id} value={g.id}>{g.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold block mb-1 text-slate-400">Dars sanasi</label>
            <input
              id="attendance-date"
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className={`w-full p-2.5 rounded-xl text-sm border focus:outline-none focus:ring-1 focus:ring-emerald-500 ${
                isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200'
              }`}
            />
          </div>
        </div>

        {/* Save indicator button */}
        <div className="flex items-end justify-start sm:justify-end">
          <button
            id="attendance-save-btn"
            onClick={handleSave}
            className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-6 py-3 bg-emerald-500 text-white rounded-xl text-xs font-semibold hover:bg-emerald-600 transition-all cursor-pointer shadow-md"
          >
            <Save className="h-4 w-4" />
            Saqlash va Tasdiqlash
          </button>
        </div>
      </div>

      {isSaved && (
        <div className="bg-emerald-500/10 text-emerald-500 p-3.5 rounded-2xl flex items-center gap-2 border border-emerald-500/10 text-xs font-bold">
          <Check className="h-4 w-4 animate-bounce" />
          Davomat muvaffaqiyatli saqlandi! SMS xabarnomalar xavfsiz jo'natishga tayyorlandi.
        </div>
      )}

      {/* Roster of Students for logging */}
      <div className={`rounded-3xl border overflow-hidden transition-all ${
        isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
      }`}>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className={`border-b font-semibold ${isDark ? 'border-slate-800 text-slate-400 bg-slate-900/60' : 'border-slate-100 text-slate-500 bg-slate-50/10'}`}>
                <th className="py-4 px-5">T/r</th>
                <th className="py-4 px-4">Talaba F.I.O</th>
                <th className="py-4 px-4 text-center">Davomat Holatni Belgilang</th>
                <th className="py-4 px-4 text-right">Ota-ona kontakt eslatma triggers</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-150 dark:divide-slate-800">
              {groupStudents.length === 0 ? (
                <tr>
                  <td colSpan={4} className="text-center py-10 text-slate-400 font-medium font-display">
                    Ushbu tanlangan guruhda hozircha roʻyxatdan oʻtgan talabalar mavjud emas.
                  </td>
                </tr>
              ) : (
                groupStudents.map((student, index) => {
                  const currentStatus = localAttendance[student.id] || 'Kelgan';
                  const feedbackText = smsFeedback[student.id];

                  return (
                    <tr key={student.id} className="hover:bg-slate-50/15 transition-all text-[12.5px]">
                      <td className="py-4 px-5 font-mono text-slate-400">{index + 1}</td>
                      <td className="py-4 px-4">
                        <span className="font-bold block text-slate-200 dark:text-slate-100">{student.name}</span>
                        <span className="text-[10px] text-slate-400">{student.phone}</span>
                      </td>
                      
                      {/* Attendance choice selectors */}
                      <td className="py-4 px-4">
                        <div className="flex items-center justify-center gap-1.5 flex-wrap">
                          {statuses.map(st => {
                            const isSelect = currentStatus === st.value;
                            return (
                              <button
                                type="button"
                                key={st.value}
                                id={`att-btn-${student.id}-${st.value}`}
                                onClick={() => handleStatusChange(student.id, st.value)}
                                className={`px-3 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                                  isSelect
                                    ? st.border + ' ' + st.bg + ' ' + st.color + ' ring-1 ring-emerald-400/20 scale-103'
                                    : isDark
                                      ? 'border-slate-800 bg-slate-800/20 text-slate-400 hover:text-slate-200'
                                      : 'border-slate-200 bg-slate-50/50 text-slate-500 hover:bg-slate-100'
                                }`}
                              >
                                {st.label}
                              </button>
                            );
                          })}
                        </div>
                      </td>

                      {/* Parent automated trigger actions */}
                      <td className="py-4 px-4 text-right">
                        {feedbackText ? (
                          <span className="text-emerald-500 font-bold text-xs animate-pulse font-display">
                            {feedbackText}
                          </span>
                        ) : (currentStatus === 'Kelmagan' || currentStatus === 'Kechikkan') ? (
                          <button
                            type="button"
                            id={`parent-notify-btn-${student.id}`}
                            onClick={() => handleSendParentSMS(student, currentStatus)}
                            className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1.5 rounded-lg border border-indigo-500/10 bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20 hover:scale-103 transition-all cursor-pointer"
                          >
                            <Send className="h-3 w-3 text-indigo-400" />
                            Ota-onasiga SMS yuborish
                          </button>
                        ) : (
                          <span className="text-slate-500 text-[10px] italic">Davomat holati normal</span>
                        )}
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
  );
}
