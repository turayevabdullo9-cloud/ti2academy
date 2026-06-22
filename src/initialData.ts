/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Course, Room, Teacher, Group, Student, Payment, Expense, SalaryPayment, NotificationLog, AuditLog, AttendanceRecord, GradeRecord } from './types';

// Courses offered in the IT learning center
export const INITIAL_COURSES: Course[] = [
  { id: 'c1', name: 'Frontend', price: 800000, durationMonths: 10 },
  { id: 'c2', name: 'Backend', price: 800000, durationMonths: 6 },
  { id: 'c3', name: 'Fullstack', price: 1200000, durationMonths: 10 }
];

// Room list in IT Academy
export const INITIAL_ROOMS: Room[] = [
  { id: 'r1', name: 'Tesla (101-xona)', capacity: 16 },
  { id: 'r2', name: 'Eynshteyn (102-xona)', capacity: 12 },
  { id: 'r3', name: 'Algoritm (201-kompyuter xonasi)', capacity: 20 },
  { id: 'r4', name: 'Ada Lovelace (202-kompyuter xonasi)', capacity: 18 }
];

// IT Mentors
export const INITIAL_TEACHERS: Teacher[] = [
  { id: 't1', name: 'Dilshod Raxmonov', phone: '+998 90 123 45 67', subject: 'Frontend', baseSalary: 4500000, bonus: 500000, fine: 0 },
  { id: 't2', name: 'Anvar Salimov', phone: '+998 93 456 78 90', subject: 'Backend', baseSalary: 5000000, bonus: 300000, fine: 0 },
  { id: 't3', name: 'Shahzoda Aliyeva', phone: '+998 94 987 65 43', subject: 'Fullstack', baseSalary: 6000000, bonus: 800000, fine: 0 }
];

// Group Names strictly as requested: "g1", "g2", "g3", etc.
export const INITIAL_GROUPS: Group[] = [
  {
    id: 'grp_1',
    name: 'g1',
    courseId: 'c1',
    teacherId: 't1',
    roomId: 'r3',
    days: ['Sesh', 'Pay', 'Shan'],
    startTime: '14:00',
    endTime: '15:30',
    startDate: '2026-02-01',
    endDate: '2026-12-01',
    isActive: true
  },
  {
    id: 'grp_2',
    name: 'g2',
    courseId: 'c2',
    teacherId: 't2',
    roomId: 'r1',
    days: ['Dush', 'Chor', 'Jum'],
    startTime: '18:30',
    endTime: '20:00',
    startDate: '2026-03-10',
    endDate: '2026-09-10',
    isActive: true
  },
  {
    id: 'grp_3',
    name: 'g3',
    courseId: 'c3',
    teacherId: 't3',
    roomId: 'r4',
    days: ['Sesh', 'Pay', 'Shan'],
    startTime: '16:00',
    endTime: '17:30',
    startDate: '2026-01-15',
    endDate: '2026-11-15',
    isActive: true
  }
];

// IT Students mapped to groups g1, g2, g3
export const INITIAL_STUDENTS: Student[] = [
  { id: 's1', name: 'Abdulloh To‘rayev', phone: '+998 99 876 54 32', parentPhone: '+998 90 321 65 43', groupId: 'grp_1', courseId: 'c1', registeredDate: '2026-02-01', discount: 100000, balance: 100000 },
  { id: 's2', name: 'Rayhona Solihova', phone: '+998 97 111 22 33', parentPhone: '+998 97 444 55 66', groupId: 'grp_1', courseId: 'c1', registeredDate: '2026-02-03', discount: 0, balance: -450000 },
  { id: 's3', name: 'Bekzod Karimov', phone: '+998 93 333 22 11', parentPhone: '+998 93 555 66 77', groupId: 'grp_2', courseId: 'c2', registeredDate: '2026-03-11', discount: 0, balance: 50000 },
  { id: 's4', name: 'Jasur Umarov', phone: '+998 91 555 44 33', parentPhone: '+998 91 222 11 00', groupId: 'grp_2', courseId: 'c2', registeredDate: '2026-03-12', discount: 50000, balance: -700000 },
  { id: 's5', name: 'Diyora Karimova', phone: '+998 90 777 88 99', parentPhone: '+998 90 999 88 77', groupId: 'grp_3', courseId: 'c3', registeredDate: '2026-01-15', discount: 0, balance: 200000 },
  { id: 's6', name: 'Asadbek Mo‘minov', phone: '+998 95 666 55 44', parentPhone: '+998 95 777 88 99', groupId: 'grp_3', courseId: 'c3', registeredDate: '2026-01-16', discount: 150000, balance: 0 },
  { id: 's7', name: 'Sabina Yo‘ldosheva', phone: '+998 99 123 99 88', parentPhone: '+998 99 456 11 22', groupId: 'grp_1', courseId: 'c1', registeredDate: '2026-02-01', discount: 0, balance: 800000 },
  { id: 's8', name: 'Muzaffar Xoliqov', phone: '+998 93 999 00 11', parentPhone: '+998 93 111 00 22', groupId: 'grp_2', courseId: 'c2', registeredDate: '2026-03-02', discount: 0, balance: -800000 }
];

export const INITIAL_PAYMENTS: Payment[] = [
  { id: 'p1', studentId: 's1', amount: 700000, date: '2026-05-10', method: 'Click', notes: 'May oyi to‘lovi (chegirma bilan)' },
  { id: 'p2', studentId: 's3', amount: 800000, date: '2026-05-12', method: 'Payme', notes: 'Backend May oyi to‘liq to‘lovi' },
  { id: 'p3', studentId: 's5', amount: 1200000, date: '2026-05-14', method: 'Naqd', notes: 'Fullstack oylik to‘lov summasi' },
  { id: 'p4', studentId: 's7', amount: 1600000, date: '2026-05-15', method: 'Uzum', notes: 'Frontend 2 oylik to‘lov oldindan' }
];

export const INITIAL_EXPENSES: Expense[] = [
  { id: 'ex1', category: 'Ijara', title: 'IT Center binosi May oyi ijarasi', amount: 3500000, date: '2026-05-05', notes: 'Markaziy IT Hub' },
  { id: 'ex2', category: 'Kommunal', title: 'Kompyuterlar uchun elektr to‘lovlari va optik internet', amount:  1250000, date: '2026-05-07', notes: 'Sinfxonalar yuklamasi' },
  { id: 'ex3', category: 'Reklama', title: 'Target va IT kurslar uchun ijtimoiy tarmoqlar reklamasi', amount: 1800000, date: '2026-05-11', notes: 'Yangisiga frontend/backend qabul uchun' }
];

export const INITIAL_SALARY_PAYMENTS: SalaryPayment[] = [
  { id: 'sp1', teacherId: 't1', baseAmount: 4500000, bonus: 500000, fine: 0, totalPaid: 5000000, date: '2026-05-31', notes: 'May oyi frontend oyligi' },
  { id: 'sp2', teacherId: 't2', baseAmount: 5000000, bonus: 300000, fine: 0, totalPaid: 5300000, date: '2026-05-31', notes: 'May oyi backend oyligi' }
];

export const INITIAL_NOTIFICATIONS: NotificationLog[] = [
  { id: 'n1', type: 'SMS', recipient: '+998 97 444 55 66', message: 'Hurmatli ota-ona! Farzandingiz Rayhona bugun darsga kelmadi.', sentAt: '2026-06-04 14:30', status: 'Yuborildi', category: 'Davomat Warning' },
  { id: 'n2', type: 'Telegram', recipient: '@Bekzod_Karim', message: 'IT Center: Backend guruh darsingiz soat 18:30 da Eynshteyn xonasida boshlanadi.', sentAt: '2026-06-05 17:00', status: 'Yuborildi', category: 'To‘lov Eslatmasi' }
];

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  { id: 'al1', user: 'Admin', action: 'Moliya', details: 'Abdulloh To‘rayev uchun 700,000 UZS to‘lov kiritildi.', timestamp: '2026-06-05 15:30' },
  { id: 'al2', user: 'Super Admin', action: 'Guruh yaratish', details: 'Fullstack g3 yangi guruh faollashtirildi.', timestamp: '2026-06-05 11:20' }
];

export const INITIAL_ATTENDANCE: AttendanceRecord[] = [
  { id: 'at1', groupId: 'grp_1', studentId: 's1', date: '2026-06-04', status: 'Kelgan', markedBy: 'Dilshod Raxmonov', timestamp: '2026-06-04 14:05' },
  { id: 'at2', groupId: 'grp_1', studentId: 's2', date: '2026-06-04', status: 'Kelmagan', markedBy: 'Dilshod Raxmonov', timestamp: '2026-06-04 14:12' },
  { id: 'at3', groupId: 'grp_1', studentId: 's7', date: '2026-06-04', status: 'Kelgan', markedBy: 'Dilshod Raxmonov', timestamp: '2026-06-04 14:02' },
  { id: 'at4', groupId: 'grp_2', studentId: 's3', date: '2026-06-05', status: 'Kelgan', markedBy: 'Anvar Salimov', timestamp: '2026-06-05 18:25' },
  { id: 'at5', groupId: 'grp_2', studentId: 's4', date: '2026-06-05', status: 'Kelmagan', markedBy: 'Anvar Salimov', timestamp: '2026-06-05 18:40' }
];

// Initial Grades list
export const INITIAL_GRADES: GradeRecord[] = [
  { id: 'gr1', groupId: 'grp_1', studentId: 's1', date: '2026-06-01', lessonTitle: 'HTML5 Semantic taglari va CSS3 asoslari', score: 5, maxScore: 5, notes: 'Uy ishi to’liq to’g’ri bajarilgan', gradedBy: 'Dilshod Raxmonov' },
  { id: 'gr2', groupId: 'grp_1', studentId: 's1', date: '2026-06-03', lessonTitle: 'Responsive Layouts va Flexbox Flex-grow Flex-shrink', score: 4, maxScore: 5, notes: 'Ajoyib, ammo kichik xatolar bor', gradedBy: 'Dilshod Raxmonov' },
  { id: 'gr3', groupId: 'grp_1', studentId: 's2', date: '2026-06-01', lessonTitle: 'HTML5 Semantic taglari va CSS3 asoslari', score: 3, maxScore: 5, notes: 'Vazifa chala qilingan', gradedBy: 'Dilshod Raxmonov' },
  { id: 'gr4', groupId: 'grp_2', studentId: 's3', date: '2026-06-02', lessonTitle: 'Python Ma’lumotlar turlari va List Comprehension', score: 5, maxScore: 5, notes: 'Algoritmi juda to’g’ri tushunilgan', gradedBy: 'Anvar Salimov' },
  { id: 'gr5', groupId: 'grp_3', studentId: 's5', date: '2026-06-02', lessonTitle: 'React components, props va map', score: 5, maxScore: 5, notes: 'Mukammal darajada', gradedBy: 'Shahzoda Aliyeva' }
];
