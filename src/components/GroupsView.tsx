/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Plus, 
  Trash2, 
  Edit3, 
  Calendar, 
  Clock, 
  MapPin, 
  User, 
  Layers, 
  FolderPlus,
  ArrowRight,
  Info
} from 'lucide-react';
import { Group, Teacher, Room, Course } from '../types';

interface GroupsViewProps {
  groups: Group[];
  teachers: Teacher[];
  rooms: Room[];
  courses: Course[];
  onAddGroup: (group: Omit<Group, 'id'>) => void;
  onUpdateGroup: (group: Group) => void;
  onDeleteGroup: (id: string) => void;
  isDark: boolean;
}

export default function GroupsView({
  groups,
  teachers,
  rooms,
  courses,
  onAddGroup,
  onUpdateGroup,
  onDeleteGroup,
  isDark
}: GroupsViewProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingGroup, setEditingGroup] = useState<Group | null>(null);

  // Form Fields
  const [groupName, setGroupName] = useState('');
  const [courseId, setCourseId] = useState('');
  const [teacherId, setTeacherId] = useState('');
  const [roomId, setRoomId] = useState('');
  const [days, setDays] = useState<Group['days']>(['Dush', 'Chor', 'Jum']);
  const [startTime, setStartTime] = useState('14:00');
  const [endTime, setEndTime] = useState('15:30');
  const [startDate, setStartDate] = useState('2026-06-01');
  const [endDate, setEndDate] = useState('2026-12-01');
  const [isActive, setIsActive] = useState(true);

  // Day list helper
  const availableDays: ('Dush' | 'Sesh' | 'Chor' | 'Pay' | 'Jum' | 'Shan' | 'Yak')[] = ['Dush', 'Sesh', 'Chor', 'Pay', 'Jum', 'Shan', 'Yak'];

  const toggleDay = (day: 'Dush' | 'Sesh' | 'Chor' | 'Pay' | 'Jum' | 'Shan' | 'Yak') => {
    if (days.includes(day as any)) {
      setDays(days.filter(d => d !== day) as any);
    } else {
      setDays([...days, day] as any);
    }
  };

  const openAddForm = () => {
    setEditingGroup(null);
    setGroupName('');
    setCourseId(courses[0]?.id || '');
    setTeacherId(teachers[0]?.id || '');
    setRoomId(rooms[0]?.id || '');
    setDays(['Dush', 'Chor', 'Jum']);
    setStartTime('14:00');
    setEndTime('15:30');
    setStartDate('2026-06-01');
    setEndDate('2026-12-01');
    setIsActive(true);
    setShowAddModal(true);
  };

  const openEditForm = (group: Group) => {
    setEditingGroup(group);
    setGroupName(group.name);
    setCourseId(group.courseId);
    setTeacherId(group.teacherId);
    setRoomId(group.roomId);
    setDays(group.days);
    setStartTime(group.startTime);
    setEndTime(group.endTime);
    setStartDate(group.startDate);
    setEndDate(group.endDate);
    setIsActive(group.isActive);
    setShowAddModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!groupName.trim()) return;

    const data = {
      name: groupName,
      courseId,
      teacherId,
      roomId,
      days,
      startTime,
      endTime,
      startDate,
      endDate,
      isActive
    };

    if (editingGroup) {
      onUpdateGroup({
        ...editingGroup,
        ...data
      });
    } else {
      onAddGroup(data);
    }
    setShowAddModal(false);
  };

  return (
    <div className="flex flex-col gap-6 w-full animate-fade-in">
      
      {/* Visual top filter bar */}
      <div className={`p-5 rounded-3xl border flex items-center justify-between transition-all ${
        isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
      }`}>
        <div>
          <h3 className={`text-base font-bold font-display ${isDark ? 'text-white' : 'text-slate-800'}`}>
            Guruhlar va Kurs Jadvali
          </h3>
          <p className="text-xs text-slate-400">Jami faol guruhlar ro‘yxati, xonalar bandligi va o‘qituvchilar taqsimoti</p>
        </div>
        
        <button
          id="btn-group-add"
          onClick={openAddForm}
          className="flex items-center gap-1.5 px-4.5 py-2.5 bg-emerald-500 text-white rounded-xl text-xs font-semibold hover:bg-emerald-600 transition-all cursor-pointer shadow-md"
        >
          <Plus className="h-4 w-4" />
          Yangi Guruh Yaratish
        </button>
      </div>

      {/* Grid count of structural groups cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {groups.map((group) => {
          const course = courses.find(c => c.id === group.courseId);
          const teacher = teachers.find(t => t.id === group.teacherId);
          const room = rooms.find(r => r.id === group.roomId);

          return (
            <div
              key={group.id}
              className={`p-6 rounded-3xl border transition-all hover:shadow-md flex flex-col justify-between relative ${
                group.isActive 
                  ? isDark 
                    ? 'bg-slate-900/40 border-slate-800 text-white' 
                    : 'bg-white border-slate-100 text-slate-800'
                  : 'bg-slate-100/40 opacity-60 border-slate-200'
              }`}
            >
              {/* Top Header Card */}
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-[10px] bg-emerald-500/10 text-emerald-500 px-2.5 py-1 rounded-full font-bold uppercase tracking-wider">
                      {course ? course.name : 'Noma`lum Kurs'}
                    </span>
                    <h4 className="font-bold text-lg font-display mt-2 dark:text-white text-slate-800 leading-tight">
                      {group.name}
                    </h4>
                  </div>
                  
                  <div className="flex gap-1">
                    <button
                      id={`group-edit-btn-${group.id}`}
                      onClick={() => openEditForm(group)}
                      className={`p-1.5 rounded-lg border hover:scale-105 transition-all cursor-pointer ${
                        isDark 
                          ? 'bg-slate-805 border-slate-700 text-slate-300 hover:bg-slate-700' 
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                      title="O`zgartirish"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      id={`group-delete-btn-${group.id}`}
                      onClick={() => onDeleteGroup(group.id)}
                      className="p-1.5 rounded-lg border border-rose-500/20 bg-rose-500/10 text-rose-500 hover:scale-105 transition-all cursor-pointer"
                      title="O`chirish"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Sub Metadata parameters */}
                <div className="grid grid-cols-2 gap-3 mb-4 text-xs">
                  <div className={`p-2.5 rounded-xl flex items-center gap-2 ${isDark ? 'bg-slate-800/40' : 'bg-slate-50'}`}>
                    <User className="h-4 w-4 text-emerald-500 shrink-0" />
                    <div>
                      <p className="text-[10px] text-slate-400 font-medium leading-none">O`qituvchi</p>
                      <span className="font-semibold block mt-1 leading-tight">{teacher ? teacher.name : 'Biriktirilmagan'}</span>
                    </div>
                  </div>

                  <div className={`p-2.5 rounded-xl flex items-center gap-2 ${isDark ? 'bg-slate-800/40' : 'bg-slate-50'}`}>
                    <MapPin className="h-4 w-4 text-blue-500 shrink-0" />
                    <div>
                      <p className="text-[10px] text-slate-400 font-medium leading-none">Sinf xona</p>
                      <span className="font-semibold block mt-1 leading-tight">{room ? room.name : 'Biriktirilmagan'}</span>
                    </div>
                  </div>
                </div>

                {/* Days Schedule Details */}
                <div className="flex flex-wrap items-center gap-1 mb-4 text-xs font-mono font-bold">
                  {availableDays.map(day => {
                    const hasDay = group.days.includes(day as any);
                    return (
                      <span
                        key={day}
                        className={`px-2 py-1 rounded-md text-[10.5px] uppercase ${
                          hasDay
                            ? 'bg-emerald-500 text-white'
                            : isDark 
                              ? 'bg-slate-800 text-slate-600' 
                              : 'bg-slate-100 text-slate-400'
                        }`}
                      >
                        {day}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Card Footer detail info */}
              <div className="pt-3.5 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-450 mt-2">
                <span className="flex items-center gap-1 font-semibold">
                  <Clock className="h-3.5 w-3.5 text-indigo-400" />
                  {group.startTime} <ArrowRight className="h-3 w-3" /> {group.endTime}
                </span>

                <span className="flex items-center gap-1 font-mono text-[10.5px]">
                  <Calendar className="h-3.5 w-3.5 text-amber-500" />
                  {group.startDate.split('-')[1]}.{group.startDate.split('-')[2]} - {group.endDate.split('-')[1]}.{group.endDate.split('-')[2]}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add / Edit Group Modal Form */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
          <form 
            onSubmit={handleSubmit}
            className={`w-full max-w-lg rounded-3xl p-6 relative shadow-2xl transition-all ${
              isDark ? 'bg-slate-900 text-white border border-slate-800' : 'bg-white text-slate-800'
            }`}
          >
            <h3 className="text-lg font-bold font-display mb-4 flex items-center gap-2">
              <FolderPlus className="h-5 w-5 text-emerald-500" />
              {editingGroup ? 'Guruh Ma‘lumotlarini O‘zgartirish' : 'Yangi Guruh Yaratish'}
            </h3>

            <div className="flex flex-col gap-4 mb-6">
              <div>
                <label className="text-xs font-semibold block mb-1 text-slate-400">Guruh nomi</label>
                <input
                  id="form-group-name"
                  type="text"
                  required
                  placeholder="Masalan: Python Django Pro 02"
                  value={groupName}
                  onChange={(e) => setGroupName(e.target.value)}
                  className={`w-full p-2.5 rounded-xl text-sm border focus:outline-none focus:ring-1 focus:ring-emerald-500 ${
                    isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200'
                  }`}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold block mb-1 text-slate-400">O‘quv kursi</label>
                  <select
                    id="form-group-course"
                    value={courseId}
                    onChange={(e) => setCourseId(e.target.value)}
                    className={`w-full p-2.5 rounded-xl text-sm border focus:outline-none focus:ring-1 focus:ring-emerald-500 ${
                      isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    {courses.map(c => (
                      <option key={c.id} value={c.id}>{c.name} ({c.price.toLocaleString('uz-UZ')} UZS)</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold block mb-1 text-slate-400">O‘qituvchi</label>
                  <select
                    id="form-group-teacher"
                    value={teacherId}
                    onChange={(e) => setTeacherId(e.target.value)}
                    className={`w-full p-2.5 rounded-xl text-sm border focus:outline-none focus:ring-1 focus:ring-emerald-500 ${
                      isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    {teachers.map(t => (
                      <option key={t.id} value={t.id}>{t.name} ({t.subject})</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold block mb-1 text-slate-400">Sinfxonalar</label>
                  <select
                    id="form-group-room"
                    value={roomId}
                    onChange={(e) => setRoomId(e.target.value)}
                    className={`w-full p-2.5 rounded-xl text-sm border focus:outline-none focus:ring-1 focus:ring-emerald-500 ${
                      isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    {rooms.map(r => (
                      <option key={r.id} value={r.id}>{r.name} (Bo‘sh {r.capacity} o‘rindiq)</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold block mb-1 text-slate-400">Guruh statusi</label>
                  <div className="flex items-center gap-3 h-10 mt-1">
                    <input
                      id="form-group-active-toggle"
                      type="checkbox"
                      checked={isActive}
                      onChange={(e) => setIsActive(e.target.checked)}
                      className="h-4.5 w-4.5 text-emerald-500 rounded border-slate-300 focus:ring-emerald-500"
                    />
                    <span className="text-xs font-semibold">Guruh o‘quv jarayonida faol</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold block mb-2 text-slate-400">Dars kunlari (Haftalik darslar)</label>
                <div className="flex flex-wrap items-center gap-1.5">
                  {availableDays.map(day => {
                    const hasDay = days.includes(day as any);
                    return (
                      <button
                        type="button"
                        key={day}
                        onClick={() => toggleDay(day as any)}
                        className={`px-3 py-2 rounded-xl text-xs font-bold cursor-pointer transition-all ${
                          hasDay
                            ? 'bg-emerald-500 text-white border border-emerald-500'
                            : isDark
                              ? 'bg-slate-800 border border-slate-700 text-slate-300 hover:bg-slate-700'
                              : 'bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold block mb-1 text-slate-400">Dars boshlanish vaqti</label>
                  <input
                    id="form-group-starttime"
                    type="text"
                    required
                    placeholder="Masalan: 14:00"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className={`w-full p-2.5 rounded-xl text-sm border focus:outline-none focus:ring-1 focus:ring-emerald-500 ${
                      isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold block mb-1 text-slate-400">Dars tugash vaqti</label>
                  <input
                    id="form-group-endtime"
                    type="text"
                    required
                    placeholder="Masalan: 15:30"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className={`w-full p-2.5 rounded-xl text-sm border focus:outline-none focus:ring-1 focus:ring-emerald-500 ${
                      isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold block mb-1 text-slate-400">Kurs Boshlanish Sanasi</label>
                  <input
                    id="form-group-startdate"
                    type="date"
                    required
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className={`w-full p-2.5 rounded-xl text-xs border focus:outline-none focus:ring-1 focus:ring-emerald-500 ${
                      isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200'
                    }`}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold block mb-1 text-slate-400">Kurs Tugash Sanasi</label>
                  <input
                    id="form-group-enddate"
                    type="date"
                    required
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className={`w-full p-2.5 rounded-xl text-xs border focus:outline-none focus:ring-1 focus:ring-emerald-500 ${
                      isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200'
                    }`}
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-2 justify-end">
              <button
                type="button"
                id="form-group-cancel"
                onClick={() => setShowAddModal(false)}
                className={`px-4 py-2.5 rounded-xl text-xs font-semibold cursor-pointer ${
                  isDark ? 'bg-slate-805 hover:bg-slate-755' : 'bg-slate-100 hover:bg-slate-200 text-slate-755'
                }`}
              >
                Bekor qilish
              </button>
              <button
                type="submit"
                id="form-group-submit"
                className="px-5 py-2.5 bg-emerald-500 rounded-xl text-xs font-semibold text-white hover:bg-emerald-600 cursor-pointer shadow-md"
              >
                {editingGroup ? 'Guruhni o‘zgartirish' : 'Yangi guruhni yaratish'}
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}
