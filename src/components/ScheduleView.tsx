/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  AlertTriangle, 
  Compass, 
  BookOpen, 
  ArrowRight,
  Info
} from 'lucide-react';
import { Group, Room, Teacher, Course } from '../types';

interface ScheduleViewProps {
  groups: Group[];
  rooms: Room[];
  teachers: Teacher[];
  courses: Course[];
  isDark: boolean;
}

export default function ScheduleView({
  groups,
  rooms,
  teachers,
  courses,
  isDark
}: ScheduleViewProps) {
  const [selectedDayTab, setSelectedDayTab] = useState<'all' | 'Dush' | 'Sesh' | 'Chor' | 'Pay' | 'Jum' | 'Shan'>('all');

  const availableDays: ('Dush' | 'Sesh' | 'Chor' | 'Pay' | 'Jum' | 'Shan')[] = [
    'Dush', 'Sesh', 'Chor', 'Pay', 'Jum', 'Shan'
  ];

  // Check conflicts
  const conflicts: { room: string; day: string; groups: string[]; time: string }[] = [];
  
  // Find anytime two groups overlap in the same room on the same day
  rooms.forEach(room => {
    availableDays.forEach(day => {
      const booked = groups.filter(g => g.roomId === room.id && g.days.includes(day as any) && g.isActive);
      
      // Compare overlaps
      for (let i = 0; i < booked.length; i++) {
        for (let j = i + 1; j < booked.length; j++) {
          const g1 = booked[i];
          const g2 = booked[j];

          // Check time overlap: simplified check
          // If startTime g1 is before endTime g2 AND startTime g2 is before endTime g1
          if (g1.startTime < g2.endTime && g2.startTime < g1.endTime) {
            conflicts.push({
              room: room.name,
              day,
              groups: [g1.name, g2.name],
              time: `${g1.startTime}-${g1.endTime} va ${g2.startTime}-${g2.endTime}`
            });
          }
        }
      }
    });
  });

  return (
    <div className="flex flex-col gap-6 w-full animate-fade-in">
      
      {/* Top conflicts warning and matrix description */}
      <div className={`p-5 rounded-3xl border flex flex-col gap-3.5 transition-all ${
        isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className={`text-base font-bold font-display ${isDark ? 'text-white' : 'text-slate-800'}`}>
              Haftalik Darslar va Xonalar Bandligi Matritsasi
            </h3>
            <p className="text-xs text-slate-400">Har bir sinfxonaning kunlar va soatbay darslar taqsimoti, jadvaldagi xatoliklarni avtomat aniqlash</p>
          </div>
          
          <div className="flex bg-slate-150 dark:bg-slate-800/80 p-0.5 rounded-xl text-xs w-fit">
            <button
              onClick={() => setSelectedDayTab('all')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                selectedDayTab === 'all' ? 'bg-emerald-500 text-white shadow' : 'text-slate-400'
              }`}
            >
              Barcha jurnallar
            </button>
            {availableDays.map(d => (
              <button
                key={d}
                onClick={() => setSelectedDayTab(d)}
                className={`px-2.5 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                  selectedDayTab === d ? 'bg-emerald-500 text-white shadow' : 'text-slate-400'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Conflicts list */}
        {conflicts.length > 0 ? (
          <div className="bg-rose-550/10 text-rose-500 p-4 rounded-2xl flex flex-col md:flex-row items-start md:items-center gap-3.5 border border-rose-500/20 text-xs font-semibold">
            <AlertTriangle className="h-5 w-5 shrink-0 animate-bounce" />
            <div>
              <p className="font-bold">Diqqat! Xonalar bandligida xatolik aniqlandi (Bron toʻqnashuvi):</p>
              {conflicts.map((c, i) => (
                <p key={i} className="text-slate-400 font-normal mt-0.5">
                  <span className="font-bold text-rose-400">{c.room}</span> xonasida <span className="font-bold text-slate-200">{c.day}</span> kuni {c.time} oralig'ida: <span className="underline">{c.groups.join(" va ")}</span> guruhlari o'rtasida dars vaqti bir-biriga to'g'ri kelib qolgan.
                </p>
              ))}
            </div>
          </div>
        ) : (
          <div className="bg-emerald-500/10 text-emerald-500 p-3 rounded-2xl flex items-center gap-2 border border-emerald-500/20 text-xs font-semibold">
            <Compass className="h-4.5 w-4.5 text-emerald-500" />
            <span>Ajoyib xabarlar! Jadvalda hech qanday xona yoki vaqtlar toʻqnashuvi aniqlanmadi. Xonalar bandligi xavfsiz holatda.</span>
          </div>
        )}
      </div>

      {/* Grid Calendat Matrix Room vs Days */}
      <div className={`rounded-3xl border overflow-hidden transition-all ${
        isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
      }`}>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className={`border-b font-bold ${isDark ? 'border-slate-800 text-slate-400 bg-slate-900/60' : 'border-slate-100 text-slate-500 bg-slate-50/10'}`}>
                <th className="py-4 px-5 w-44 font-display uppercase tracking-wider">Sinfxona nomi</th>
                {availableDays
                  .filter(day => selectedDayTab === 'all' || selectedDayTab === day)
                  .map(day => (
                    <th key={day} className="py-4 px-4 text-center font-display uppercase tracking-wider border-l border-slate-150 dark:border-slate-800">
                      {day} kunlik darslar
                    </th>
                  ))
                }
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-150 dark:divide-slate-800">
              {rooms.map(room => (
                <tr key={room.id} className="hover:bg-slate-50/15 transition-all">
                  
                  {/* Classroom cell */}
                  <td className="py-5 px-5 align-middle">
                    <span className="font-bold block text-sm dark:text-white text-slate-800 flex items-center gap-1">
                      <MapPin className="h-4 w-4 text-rose-500 shrink-0" />
                      {room.name.split(' ')[0]}
                    </span>
                    <span className="text-[10px] text-slate-400 block mt-1">
                      {room.name.includes('xona') ? room.name : `${room.name}`} • maks {room.capacity} kishi
                    </span>
                  </td>

                  {/* Days cells with group items mapping */}
                  {availableDays
                    .filter(day => selectedDayTab === 'all' || selectedDayTab === day)
                    .map(day => {
                      // Find active groups for this room on this day
                      const dayGroups = groups.filter(
                        g => g.roomId === room.id && g.days.includes(day as any) && g.isActive
                      );

                      return (
                        <td 
                          key={day} 
                          className="py-4 px-3 text-center align-top border-l border-slate-150 dark:border-slate-800 min-w-44"
                        >
                          <div className="flex flex-col gap-2">
                            {dayGroups.length === 0 ? (
                              <span className="text-[10px] text-slate-500 italic py-4 block">Bosh sinf xonasi</span>
                            ) : (
                              dayGroups.map(g => {
                                const teacher = teachers.find(t => t.id === g.teacherId);
                                const course = courses.find(c => c.id === g.courseId);

                                return (
                                  <div 
                                    key={g.id}
                                    className={`p-2.5 rounded-2xl border text-left text-[11px] font-semibold transition-all relative ${
                                      isDark 
                                        ? 'bg-slate-800/80 border-slate-700 text-slate-100 hover:bg-slate-800' 
                                        : 'bg-emerald-50/50 border-emerald-100 text-emerald-900 hover:bg-emerald-50'
                                    }`}
                                  >
                                    <span className="text-[9.5px] text-emerald-500 uppercase tracking-widest block font-bold">
                                      {course ? course.name.substring(0, 16) + '..' : 'Dars'}
                                    </span>
                                    <h5 className="font-bold font-display mt-0.5 text-slate-200 dark:text-white text-slate-800">
                                      {g.name}
                                    </h5>
                                    
                                    {/* Slot Timing */}
                                    <span className="inline-flex items-center gap-1.5 text-slate-400 text-[10px] mt-1.5 font-mono">
                                      <Clock className="h-3.5 w-3.5 text-indigo-400 shrink-0" />
                                      {g.startTime} - {g.endTime}
                                    </span>

                                    {/* Assigned Teacher */}
                                    <span className="block text-[10px] text-slate-400 mt-1 italic">
                                      Ustoz: {teacher ? teacher.name.split(' ')[0] : 'Biriktirilmagan'}
                                    </span>
                                  </div>
                                );
                              })
                            )}
                          </div>
                        </td>
                      );
                    })
                  }

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
