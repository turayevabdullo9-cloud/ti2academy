/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  Student, 
  Group, 
  Course, 
  Teacher, 
  Room, 
  Payment, 
  Expense, 
  SalaryPayment, 
  NotificationLog, 
  AuditLog, 
  AttendanceRecord,
  GradeRecord,
  UserRole
} from './types';

// Zustand Global Store Integration
import { useCRMStore } from './store/useCRMStore';

// View components
import Sidebar, { SIDEBAR_ITEMS } from './components/Sidebar';
import Header from './components/Header';
import DashboardView from './components/DashboardView';
import StudentsView from './components/StudentsView';
import GroupsView from './components/GroupsView';
import AttendanceView from './components/AttendanceView';
import FinanceView from './components/FinanceView';
import TeachersView from './components/TeachersView';
import ScheduleView from './components/ScheduleView';
import LandingPage from './components/LandingPage';

export default function App() {
  // Theme state
  const [isDark, setIsDark] = useState<boolean>(true);

  // Authentication State
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [currentRole, setCurrentRole] = useState<UserRole>('SuperAdmin');
  const [loginError, setLoginError] = useState<string>('');

  // Active navigation tab
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  // Zustand global state management and database synchronization
  const store = useCRMStore();
  const {
    courses,
    rooms,
    teachers,
    groups,
    students,
    payments,
    expenses,
    salaryPayments,
    notifications,
    auditLogs,
    attendanceRecords,
    grades,
    fetchDatabase,
    isLoading
  } = store;

  useEffect(() => {
    fetchDatabase();
  }, [fetchDatabase]);

  // State for backups feedback
  const [backupSuccess, setBackupSuccess] = useState(false);

  // Adjust routing tab automatically if role changes to unauthorized views
  useEffect(() => {
    if (isLoggedIn) {
      const currentItem = SIDEBAR_ITEMS.find(item => item.id === activeTab);
      if (currentItem && !currentItem.roles.includes(currentRole)) {
        setActiveTab('dashboard'); // fallback
      }
    }
  }, [currentRole, isLoggedIn]);

  // General Log creator
  const logAuditAction = (user: string, action: string, details: string) => {
    store.logAuditAction(user, action, details);
  };

  // ----------------------------------------------------
  // AUTHENTICATION HANDLERS
  // ----------------------------------------------------
  const handleLogin = (passcode: string) => {
    const trimmed = passcode.trim();
    if (trimmed === 'superadmin1234') {
      setCurrentRole('SuperAdmin');
      setIsLoggedIn(true);
      setActiveTab('dashboard');
      setLoginError('');
      logAuditAction('Tizim', 'Portal Kirish', 'Asoschi (Super Admin) to‘liq nazorat rejimiga kirdi.');
    } else {
      setLoginError('Xato kirish kodi! Iltimos, Super Admin paroli: superadmin1234 kodini kiriting.');
    }
  };

  const handleLogout = () => {
    logAuditAction(currentRole, 'Tizimdan Chiqish', 'Foydalanuvchi seansni tugatdi.');
    setIsLoggedIn(false);
    setLoginError('');
  };

  // ----------------------------------------------------
  // CRUD ACTIONS (Safe for Admin and SuperAdmin roles)
  // ----------------------------------------------------

  // Students CRUD
  const handleAddStudent = (newS: Omit<Student, 'id' | 'balance'>) => {
    store.addStudent(newS, currentRole);
  };

  const handleUpdateStudent = (updated: Student) => {
    store.updateStudent(updated, currentRole);
  };

  const handleDeleteStudent = (id: string) => {
    store.deleteStudent(id, currentRole);
  };

  // Groups CRUD
  const handleAddGroup = (newG: Omit<Group, 'id'>) => {
    store.addGroup(newG, currentRole);
  };

  const handleUpdateGroup = (updated: Group) => {
    store.updateGroup(updated, currentRole);
  };

  const handleDeleteGroup = (id: string) => {
    store.deleteGroup(id, currentRole);
  };

  // Teachers CRUD
  const handleAddTeacher = (newT: Omit<Teacher, 'id'>) => {
    store.addTeacher(newT);
  };

  const handleUpdateTeacher = (updated: Teacher) => {
    store.updateTeacher(updated);
  };

  const handleDeleteTeacher = (id: string) => {
    store.deleteTeacher(id);
  };

  // Finance Transactions
  const handleAddPayment = (newP: Omit<Payment, 'id'>) => {
    store.addPayment(newP);
  };

  const handleAddExpense = (newEx: Omit<Expense, 'id'>) => {
    store.addExpense(newEx, currentRole === 'SuperAdmin' ? 'Super Admin' : 'Administrator');
  };

  const handleAddSalaryPayment = (newSal: Omit<SalaryPayment, 'id'>) => {
    store.addSalaryPayment(newSal);
  };

  // Attendance logger mapping (manual entry as expected)
  const handleSaveAttendance = (records: AttendanceRecord[]) => {
    store.saveAttendance(records);
  };

  // SMS Warning Logs creator
  const handleSendNotification = (newNotif: Omit<NotificationLog, 'id' | 'sentAt'>) => {
    store.sendNotification(newNotif);
  };

  // Grades management CRUD (Teacher scope)
  const handleAddGrade = (newGr: Omit<GradeRecord, 'id' | 'gradedBy'>) => {
    store.addGrade(newGr);
  };

  const handleDeleteGrade = (gradeId: string) => {
    store.deleteGrade(gradeId);
  };

  // Backups simulation
  const handleTriggerBackup = () => {
    setBackupSuccess(true);
    logAuditAction('Super Admin', 'Zaxira nusxa (Backup)', 'Tizim ma‘lumotlari bazasi xavfsiz zaxiralandi (backup_ti_academy_2026.zip).');
    setTimeout(() => setBackupSuccess(false), 3000);
  };

  // ----------------------------------------------------
  // NAVIGATION ROUTER MAPPING
  // ----------------------------------------------------
  const renderTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <DashboardView
            students={students}
            groups={groups}
            teachers={teachers}
            payments={payments}
            expenses={expenses}
            salaryPayments={salaryPayments}
            auditLogs={auditLogs}
            isDark={isDark}
            onNavigate={setActiveTab}
            triggerBackup={handleTriggerBackup}
            backupSuccess={backupSuccess}
            currentRole={currentRole}
          />
        );
      case 'students':
        return (
          <StudentsView
            students={students}
            groups={groups}
            courses={courses}
            onAddStudent={handleAddStudent}
            onUpdateStudent={handleUpdateStudent}
            onDeleteStudent={handleDeleteStudent}
            isDark={isDark}
          />
        );
      case 'groups':
        return (
          <GroupsView
            groups={groups}
            teachers={teachers}
            rooms={rooms}
            courses={courses}
            onAddGroup={handleAddGroup}
            onUpdateGroup={handleUpdateGroup}
            onDeleteGroup={handleDeleteGroup}
            isDark={isDark}
          />
        );
      case 'attendance':
        return (
          <AttendanceView
            groups={groups}
            students={students}
            attendanceRecords={attendanceRecords}
            onSaveAttendance={handleSaveAttendance}
            onSendNotification={handleSendNotification}
            isDark={isDark}
          />
        );
      case 'finance':
        return (
          <FinanceView
            students={students}
            payments={payments}
            expenses={expenses}
            teachers={teachers}
            salaryPayments={salaryPayments}
            onAddPayment={handleAddPayment}
            onAddExpense={handleAddExpense}
            onAddSalaryPayment={handleAddSalaryPayment}
            isDark={isDark}
          />
        );
      case 'teachers':
        return (
          <TeachersView
            teachers={teachers}
            onAddTeacher={handleAddTeacher}
            onUpdateTeacher={handleUpdateTeacher}
            onDeleteTeacher={handleDeleteTeacher}
            isDark={isDark}
          />
        );
      case 'schedule':
        return (
          <ScheduleView
            groups={groups}
            rooms={rooms}
            teachers={teachers}
            courses={courses}
            isDark={isDark}
          />
        );
      case 'audit':
        return (
          <div className={`p-6 rounded-3xl border flex flex-col gap-4 animate-fade-in ${
            isDark ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-100 text-slate-800'
          }`}>
            <h3 className="font-bold text-base font-display mb-1">Tizim Amallari Audit Jurnali (Audit Tracking)</h3>
            <p className="text-xs text-slate-400">Tizim administratorlari tomonidan amalga oshirilgan barcha talabalar qo'shish, o'chirish va to'lov kiritish ishlari ro'yxati</p>
            
            <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden mt-2">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className={`border-b font-semibold ${isDark ? 'border-slate-800 text-slate-400 bg-slate-900/60' : 'border-slate-100 text-slate-500 bg-slate-50'}`}>
                    <th className="py-3 px-4">Tizim Foydalanuvchi</th>
                    <th className="py-3 px-4">Kategoriya</th>
                    <th className="py-3 px-4">Bajarilgan amal batafsil</th>
                    <th className="py-3 px-4 text-right">Amal vaqti</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-150 dark:divide-slate-850">
                  {auditLogs.map(log => (
                    <tr key={log.id} className="hover:bg-slate-50/10 text-slate-300">
                      <td className="py-3.5 px-4 font-bold text-emerald-400">{log.user}</td>
                      <td className="py-3.5 px-4">
                        <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-slate-800 text-slate-405">
                          {log.action}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-medium">{log.details}</td>
                      <td className="py-3.5 px-4 text-right font-mono text-slate-400">{log.timestamp}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  // When user is not logged in, show the comprehensive landing page and student login gateway
  if (!isLoggedIn) {
    return (
      <LandingPage 
        onLogin={handleLogin} 
        isDark={isDark} 
        loginError={loginError} 
      />
    );
  }

  // Get current active tab Uzbek label
  const activeLabel = SIDEBAR_ITEMS.find(item => item.id === activeTab)?.label || 'Boshqaruv Paneli';

  return (
    <div className={`min-h-screen flex transition-colors duration-305 ${
      isDark ? 'bg-[#0b111e] text-slate-150' : 'bg-slate-50 text-slate-800'
    }`}>
      
      {/* Dynamic Navigation Sidebar on the Left */}
      <Sidebar 
        currentRole={currentRole}
        isDark={isDark} 
        onLogout={handleLogout}
      />

      {/* Main Container Area on the Right */}
      <div className="flex-1 flex flex-col max-h-screen overflow-y-auto">
        <Header 
          currentTab={activeTab}
          tabLabel={activeLabel} 
          currentRole={currentRole} 
          isDark={isDark} 
          setIsDark={setIsDark}
          notifications={notifications}
          onLogout={handleLogout}
        />

        {/* Primary view content mapped area */}
        <main className="flex-1 p-6 max-w-7xl w-full mx-auto">
          {renderTabContent()}
        </main>
      </div>

    </div>
  );
}
