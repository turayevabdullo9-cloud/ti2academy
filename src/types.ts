/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Roles supported by the system
export type UserRole = 'SuperAdmin' | 'Administrator' | 'Teacher' | 'Student';

// User structure
export interface UserProfile {
  id: string;
  name: string;
  phone: string;
  role: UserRole;
  email?: string;
  avatarUrl?: string;
  studentId?: string; // If role is Student, links to a student record
  teacherId?: string; // If role is Teacher, links to a teacher record
}

// Course/Subject offered in the center
export interface Course {
  id: string;
  name: string;
  price: number; // Monthly price in UZS
  durationMonths: number;
}

// Room list in center
export interface Room {
  id: string;
  name: string;
  capacity: number;
}

// Teacher details
export interface Teacher {
  id: string;
  name: string;
  phone: string;
  subject: string;
  baseSalary: number; // in UZS
  bonus: number;
  fine: number;
}

// Group structure
export interface Group {
  id: string;
  name: string;
  courseId: string;
  teacherId: string;
  roomId: string;
  days: ('Dush' | 'Sesh' | 'Chor' | 'Pay' | 'Jum' | 'Shan' | 'Yak')[];
  startTime: string; // e.g. "14:00"
  endTime: string;   // e.g. "15:30"
  startDate: string;
  endDate: string;
  isActive: boolean;
}

export type AttendanceStatus = 'Kelgan' | 'Kelmagan' | 'Sababli' | 'Kechikkan';

// Single attendance node
export interface AttendanceRecord {
  id: string;
  groupId: string;
  studentId: string;
  date: string; // YYYY-MM-DD
  status: AttendanceStatus;
  markedBy: string; // Name of person who marked
  timestamp: string;
}

// Student structure
export interface Student {
  id: string;
  name: string;
  phone: string;
  parentPhone: string;
  groupId: string;
  courseId: string;
  registeredDate: string;
  discount: number; // monthly discount amount in UZS if any
  balance: number; // current balance in UZS positive means paid ahead, negative is debt
}

// Student payments
export interface Payment {
  id: string;
  studentId: string;
  amount: number;
  date: string;
  method: 'Payme' | 'Click' | 'Uzum' | 'Naqd' | 'Karta';
  notes?: string;
}

// Center expenses
export interface Expense {
  id: string;
  category: 'Ijara' | 'Kommunal' | 'Reklama' | 'Jihozlar' | 'Maosh' | 'Boshqa';
  title: string;
  amount: number;
  date: string;
  notes?: string;
}

// Teacher salaries record
export interface SalaryPayment {
  id: string;
  teacherId: string;
  baseAmount: number;
  bonus: number;
  fine: number;
  totalPaid: number;
  date: string;
  notes?: string;
}

// Notification log item
export interface NotificationLog {
  id: string;
  type: 'SMS' | 'Telegram';
  recipient: string; // Phone or handler
  message: string;
  sentAt: string;
  status: 'Yuborildi' | 'Xatolik' | 'Kutilmoqda';
  category: 'To‘lov Eslatmasi' | 'Davomat Warning' | 'Yangi Guruh' | 'Tizim';
}

// Audit logs
export interface AuditLog {
  id: string;
  user: string;
  action: string;
  details: string;
  timestamp: string;
}

// Grade structure for grading lessons
export interface GradeRecord {
  id: string;
  groupId: string;
  studentId: string;
  date: string; // YYYY-MM-DD
  lessonTitle: string; 
  score: number; // 1 to 5
  maxScore: number; // default 5 or as configured
  notes?: string;
  gradedBy: string; // e.g., name or 'Teacher'
}
