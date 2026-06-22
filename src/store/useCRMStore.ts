import { create } from 'zustand';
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
} from '../types';

interface CRMStoreState {
  // State variables
  courses: Course[];
  rooms: Room[];
  teachers: Teacher[];
  groups: Group[];
  students: Student[];
  payments: Payment[];
  expenses: Expense[];
  salaryPayments: SalaryPayment[];
  notifications: NotificationLog[];
  auditLogs: AuditLog[];
  attendanceRecords: AttendanceRecord[];
  grades: GradeRecord[];
  isLoading: boolean;
  error: string | null;
  isLoggedIn: boolean;
  currentRole: UserRole;

  // Store Initialization
  fetchDatabase: () => Promise<void>;
  syncWithServer: () => Promise<void>;
  setIsLoggedIn: (val: boolean) => void;
  setCurrentRole: (role: UserRole) => void;

  // Log audit helper
  logAuditAction: (user: string, action: string, details: string) => void;

  // CRUD actions
  addStudent: (newS: Omit<Student, 'id' | 'balance'>, currentRole: UserRole) => void;
  updateStudent: (updated: Student, currentRole: UserRole) => void;
  deleteStudent: (id: string, currentRole: UserRole) => void;

  addGroup: (newG: Omit<Group, 'id'>, currentRole: UserRole) => void;
  updateGroup: (updated: Group, currentRole: UserRole) => void;
  deleteGroup: (id: string, currentRole: UserRole) => void;

  addTeacher: (newT: Omit<Teacher, 'id'>) => void;
  updateTeacher: (updated: Teacher) => void;
  deleteTeacher: (id: string) => void;

  addPayment: (newP: Omit<Payment, 'id'>) => void;
  addExpense: (newEx: Omit<Expense, 'id'>, caller?: string) => void;
  addSalaryPayment: (newSal: Omit<SalaryPayment, 'id'>) => void;

  saveAttendance: (records: AttendanceRecord[]) => void;
  sendNotification: (newNotif: Omit<NotificationLog, 'id' | 'sentAt'>) => void;

  addGrade: (newGr: Omit<GradeRecord, 'id' | 'gradedBy'>) => void;
  deleteGrade: (gradeId: string) => void;
}

export const useCRMStore = create<CRMStoreState>((set, get) => {
  // Local helper to synchronize current memory state to the Express backend db.json
  const persistState = async (updatedFields: Partial<CRMStoreState>) => {
    // Generate new complete state object
    const current = get();
    const cleanDB = {
      courses: updatedFields.courses ?? current.courses,
      rooms: updatedFields.rooms ?? current.rooms,
      teachers: updatedFields.teachers ?? current.teachers,
      groups: updatedFields.groups ?? current.groups,
      students: updatedFields.students ?? current.students,
      payments: updatedFields.payments ?? current.payments,
      expenses: updatedFields.expenses ?? current.expenses,
      salaryPayments: updatedFields.salaryPayments ?? current.salaryPayments,
      notifications: updatedFields.notifications ?? current.notifications,
      auditLogs: updatedFields.auditLogs ?? current.auditLogs,
      attendanceRecords: updatedFields.attendanceRecords ?? current.attendanceRecords,
      grades: updatedFields.grades ?? current.grades,
    };

    try {
      await fetch('/api/db/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cleanDB),
      });
    } catch (err) {
      console.error("Failed to sync store state with server-side db.json database file", err);
    }
  };

  return {
    courses: [],
    rooms: [],
    teachers: [],
    groups: [],
    students: [],
    payments: [],
    expenses: [],
    salaryPayments: [],
    notifications: [],
    auditLogs: [],
    attendanceRecords: [],
    grades: [],
    isLoading: false,
    error: null,
    isLoggedIn: false,
    currentRole: 'SuperAdmin',

    setIsLoggedIn: (val: boolean) => set({ isLoggedIn: val }),
    setCurrentRole: (role: UserRole) => set({ currentRole: role }),

    fetchDatabase: async () => {
      set({ isLoading: true });
      try {
        const res = await fetch('/api/db');
        if (!res.ok) throw new Error('API request failed to load db.json');
        const dbData = await res.json();
        set({
          courses: dbData.courses || [],
          rooms: dbData.rooms || [],
          teachers: dbData.teachers || [],
          groups: dbData.groups || [],
          students: dbData.students || [],
          payments: dbData.payments || [],
          expenses: dbData.expenses || [],
          salaryPayments: dbData.salaryPayments || [],
          notifications: dbData.notifications || [],
          auditLogs: dbData.auditLogs || [],
          attendanceRecords: dbData.attendanceRecords || [],
          grades: dbData.grades || [],
          isLoading: false
        });
      } catch (err: any) {
        set({ error: err.message, isLoading: false });
        console.error("Failed to fetch database: ", err);
      }
    },

    syncWithServer: async () => {
      const state = get();
      await persistState(state);
    },

    logAuditAction: (user: string, action: string, details: string) => {
      const newLog: AuditLog = {
        id: `al_${Date.now()}`,
        user,
        action,
        details,
        timestamp: `Bugun ${new Date().toTimeString().split(' ')[0].substring(0, 5)}`
      };
      
      const updatedLogs = [newLog, ...get().auditLogs];
      set({ auditLogs: updatedLogs });
      persistState({ auditLogs: updatedLogs });
    },

    addStudent: (newS: Omit<Student, 'id' | 'balance'>, currentRole: UserRole) => {
      const sId = `s_${Date.now()}`;
      const added: Student = {
        ...newS,
        id: sId,
        balance: 0
      };
      const updatedStudents = [added, ...get().students];
      set({ students: updatedStudents });

      // Append log
      const logUser = currentRole === 'SuperAdmin' ? 'Super Admin' : 'Administrator';
      const newLog: AuditLog = {
        id: `al_${Date.now()}`,
        user: logUser,
        action: 'Yangi Talaba',
        details: `Tizimga yangi o‘quvchi: ${added.name} qo‘shildi.`,
        timestamp: `Bugun ${new Date().toTimeString().split(' ')[0].substring(0, 5)}`
      };
      const updatedLogs = [newLog, ...get().auditLogs];
      set({ auditLogs: updatedLogs });

      persistState({ students: updatedStudents, auditLogs: updatedLogs });
    },

    updateStudent: (updated: Student, currentRole: UserRole) => {
      const updatedStudents = get().students.map(s => s.id === updated.id ? updated : s);
      set({ students: updatedStudents });

      const logUser = currentRole === 'SuperAdmin' ? 'Super Admin' : 'Administrator';
      const newLog: AuditLog = {
        id: `al_${Date.now()}`,
        user: logUser,
        action: 'Talaba Tahrirlash',
        details: `Talaba ${updated.name} ma‘lumotlari o‘zgartirildi.`,
        timestamp: `Bugun ${new Date().toTimeString().split(' ')[0].substring(0, 5)}`
      };
      const updatedLogs = [newLog, ...get().auditLogs];
      set({ auditLogs: updatedLogs });

      persistState({ students: updatedStudents, auditLogs: updatedLogs });
    },

    deleteStudent: (id: string, currentRole: UserRole) => {
      const student = get().students.find(s => s.id === id);
      if (!student) return;

      const updatedStudents = get().students.filter(s => s.id !== id);
      set({ students: updatedStudents });

      const logUser = currentRole === 'SuperAdmin' ? 'Super Admin' : 'Administrator';
      const newLog: AuditLog = {
        id: `al_${Date.now()}`,
        user: logUser,
        action: 'Talaba O‘chirish',
        details: `O‘quvchi ${student.name} tizimdan olib tashlandi.`,
        timestamp: `Bugun ${new Date().toTimeString().split(' ')[0].substring(0, 5)}`
      };
      const updatedLogs = [newLog, ...get().auditLogs];
      set({ auditLogs: updatedLogs });

      persistState({ students: updatedStudents, auditLogs: updatedLogs });
    },

    addGroup: (newG: Omit<Group, 'id'>, currentRole: UserRole) => {
      const gId = `g_${Date.now()}`;
      const added: Group = {
        ...newG,
        id: gId
      };
      const updatedGroups = [...get().groups, added];
      set({ groups: updatedGroups });

      const logUser = currentRole === 'SuperAdmin' ? 'Super Admin' : 'Administrator';
      const newLog: AuditLog = {
        id: `al_${Date.now()}`,
        user: logUser,
        action: 'Guruh Yaratish',
        details: `Tizimda yangi "${added.name}" guruhi ochildi.`,
        timestamp: `Bugun ${new Date().toTimeString().split(' ')[0].substring(0, 5)}`
      };
      const updatedLogs = [newLog, ...get().auditLogs];
      set({ auditLogs: updatedLogs });

      persistState({ groups: updatedGroups, auditLogs: updatedLogs });
    },

    updateGroup: (updated: Group, currentRole: UserRole) => {
      const updatedGroups = get().groups.map(g => g.id === updated.id ? updated : g);
      set({ groups: updatedGroups });

      const logUser = currentRole === 'SuperAdmin' ? 'Super Admin' : 'Administrator';
      const newLog: AuditLog = {
        id: `al_${Date.now()}`,
        user: logUser,
        action: 'Guruh Tahrirlash',
        details: `"${updated.name}" dars jadvali yangilandi.`,
        timestamp: `Bugun ${new Date().toTimeString().split(' ')[0].substring(0, 5)}`
      };
      const updatedLogs = [newLog, ...get().auditLogs];
      set({ auditLogs: updatedLogs });

      persistState({ groups: updatedGroups, auditLogs: updatedLogs });
    },

    deleteGroup: (id: string, currentRole: UserRole) => {
      const group = get().groups.find(g => g.id === id);
      if (!group) return;

      const updatedGroups = get().groups.filter(g => g.id !== id);
      set({ groups: updatedGroups });

      const logUser = currentRole === 'SuperAdmin' ? 'Super Admin' : 'Administrator';
      const newLog: AuditLog = {
        id: `al_${Date.now()}`,
        user: logUser,
        action: 'Guruh O‘chirish',
        details: `"${group.name}" guruhi faoliyati butunlay to‘xtatildi.`,
        timestamp: `Bugun ${new Date().toTimeString().split(' ')[0].substring(0, 5)}`
      };
      const updatedLogs = [newLog, ...get().auditLogs];
      set({ auditLogs: updatedLogs });

      persistState({ groups: updatedGroups, auditLogs: updatedLogs });
    },

    addTeacher: (newT: Omit<Teacher, 'id'>) => {
      const tId = `t_${Date.now()}`;
      const added: Teacher = {
        ...newT,
        id: tId
      };
      const updatedTeachers = [...get().teachers, added];
      set({ teachers: updatedTeachers });

      const newLog: AuditLog = {
        id: `al_${Date.now()}`,
        user: 'Super Admin',
        action: 'Yangi Ustoz',
        details: `Markazga yangi o‘qituvchi ${added.name} qo‘shildi.`,
        timestamp: `Bugun ${new Date().toTimeString().split(' ')[0].substring(0, 5)}`
      };
      const updatedLogs = [newLog, ...get().auditLogs];
      set({ auditLogs: updatedLogs });

      persistState({ teachers: updatedTeachers, auditLogs: updatedLogs });
    },

    updateTeacher: (updated: Teacher) => {
      const updatedTeachers = get().teachers.map(t => t.id === updated.id ? updated : t);
      set({ teachers: updatedTeachers });

      const newLog: AuditLog = {
        id: `al_${Date.now()}`,
        user: 'Super Admin',
        action: 'O‘qituvchi Tahriri',
        details: `${updated.name} maosh stavkasi o‘zgartirildi.`,
        timestamp: `Bugun ${new Date().toTimeString().split(' ')[0].substring(0, 5)}`
      };
      const updatedLogs = [newLog, ...get().auditLogs];
      set({ auditLogs: updatedLogs });

      persistState({ teachers: updatedTeachers, auditLogs: updatedLogs });
    },

    deleteTeacher: (id: string) => {
      const teacher = get().teachers.find(t => t.id === id);
      if (!teacher) return;

      const updatedTeachers = get().teachers.filter(t => t.id !== id);
      set({ teachers: updatedTeachers });

      const newLog: AuditLog = {
        id: `al_${Date.now()}`,
        user: 'Super Admin',
        action: 'O‘qituvchi o‘chirish',
        details: `Ustoz ${teacher.name} ma‘lumotlari arxivlandi.`,
        timestamp: `Bugun ${new Date().toTimeString().split(' ')[0].substring(0, 5)}`
      };
      const updatedLogs = [newLog, ...get().auditLogs];
      set({ auditLogs: updatedLogs });

      persistState({ teachers: updatedTeachers, auditLogs: updatedLogs });
    },

    addPayment: (newP: Omit<Payment, 'id'>) => {
      const payId = `p_${Date.now()}`;
      const added: Payment = {
        ...newP,
        id: payId
      };
      const updatedPayments = [added, ...get().payments];

      // Update student balance correspondingly
      const updatedStudents = get().students.map(s => {
        if (s.id === added.studentId) {
          return {
            ...s,
            balance: s.balance + added.amount
          };
        }
        return s;
      });

      set({ payments: updatedPayments, students: updatedStudents });

      const studentName = get().students.find(s => s.id === added.studentId)?.name || 'Talaba';
      const newLog: AuditLog = {
        id: `al_${Date.now()}`,
        user: 'Menejment',
        action: 'Kiruvchi To‘lov',
        details: `${studentName} oylik darslar to‘lovi uchun ${added.amount.toLocaleString()} UZS kiritildi.`,
        timestamp: `Bugun ${new Date().toTimeString().split(' ')[0].substring(0, 5)}`
      };
      const updatedLogs = [newLog, ...get().auditLogs];
      set({ auditLogs: updatedLogs });

      persistState({ payments: updatedPayments, students: updatedStudents, auditLogs: updatedLogs });
    },

    addExpense: (newEx: Omit<Expense, 'id'>, caller: string = 'Super Admin') => {
      const exId = `ex_${Date.now()}`;
      const added: Expense = {
        ...newEx,
        id: exId
      };
      const updatedExpenses = [added, ...get().expenses];
      set({ expenses: updatedExpenses });

      const newLog: AuditLog = {
        id: `al_${Date.now()}`,
        user: caller,
        action: 'Markaz Chiqimi',
        details: `Yangi xarajat kiritildi: ${added.title} (${added.amount.toLocaleString()} UZS).`,
        timestamp: `Bugun ${new Date().toTimeString().split(' ')[0].substring(0, 5)}`
      };
      const updatedLogs = [newLog, ...get().auditLogs];
      set({ auditLogs: updatedLogs });

      persistState({ expenses: updatedExpenses, auditLogs: updatedLogs });
    },

    addSalaryPayment: (newSal: Omit<SalaryPayment, 'id'>) => {
      const spId = `sp_${Date.now()}`;
      const added: SalaryPayment = {
        ...newSal,
        id: spId
      };
      const updatedSalaryPayments = [added, ...get().salaryPayments];

      // Insert corresponding expense for salary payout
      const teacher = get().teachers.find(t => t.id === added.teacherId);
      const expenseId = `ex_${Date.now()}`;
      const salaryExpense: Expense = {
        id: expenseId,
        title: `${teacher ? teacher.name : 'Ustoz'} oylik maosh (Oylik stavka + mukofot)`,
        category: 'Maosh',
        amount: added.totalPaid,
        date: added.date,
        notes: added.notes
      };
      const updatedExpenses = [salaryExpense, ...get().expenses];

      set({ salaryPayments: updatedSalaryPayments, expenses: updatedExpenses });

      const newLog: AuditLog = {
        id: `al_${Date.now()}`,
        user: 'Super Admin',
        action: 'Maosh To‘lovi',
        details: `${teacher ? teacher.name : 'Xodim'} oylik maoshi to‘liq to‘landi.`,
        timestamp: `Bugun ${new Date().toTimeString().split(' ')[0].substring(0, 5)}`
      };
      const updatedLogs = [newLog, ...get().auditLogs];
      set({ auditLogs: updatedLogs });

      persistState({ salaryPayments: updatedSalaryPayments, expenses: updatedExpenses, auditLogs: updatedLogs });
    },

    saveAttendance: (records: AttendanceRecord[]) => {
      if (records.length === 0) return;

      const previous = get().attendanceRecords;
      // Filter out existing records matching group + date + student
      const cleanPrevious = previous.filter(p => {
        const hasMatch = records.some(
          r => r.groupId === p.groupId && r.date === p.date && r.studentId === p.studentId
        );
        return !hasMatch;
      });

      const updatedRecords = [...cleanPrevious, ...records];
      set({ attendanceRecords: updatedRecords });

      const gName = get().groups.find(g => g.id === records[0]?.groupId)?.name || 'Guruh';
      const newLog: AuditLog = {
        id: `al_${Date.now()}`,
        user: 'Administrator',
        action: 'Davomat belgilash',
        details: `"${gName}" guruhi uchun ${records[0]?.date} davomati muvaffaqiyatli kiritildi.`,
        timestamp: `Bugun ${new Date().toTimeString().split(' ')[0].substring(0, 5)}`
      };
      const updatedLogs = [newLog, ...get().auditLogs];
      set({ auditLogs: updatedLogs });

      persistState({ attendanceRecords: updatedRecords, auditLogs: updatedLogs });
    },

    sendNotification: (newNotif: Omit<NotificationLog, 'id' | 'sentAt'>) => {
      const notId = `n_${Date.now()}`;
      const added: NotificationLog = {
        ...newNotif,
        id: notId,
        sentAt: `Bugun ${new Date().toTimeString().split(' ')[0].substring(0, 5)}`
      };
      const updatedNotifications = [added, ...get().notifications];
      set({ notifications: updatedNotifications });

      persistState({ notifications: updatedNotifications });
    },

    addGrade: (newGr: Omit<GradeRecord, 'id' | 'gradedBy'>) => {
      const gradeId = `gr_${Date.now()}`;
      const added: GradeRecord = {
        ...newGr,
        id: gradeId,
        gradedBy: 'Dilshod Raxmonov'
      };
      const updatedGrades = [added, ...get().grades];
      set({ grades: updatedGrades });

      const sName = get().students.find(s => s.id === added.studentId)?.name || 'Talaba';
      const newLog: AuditLog = {
        id: `al_${Date.now()}`,
        user: 'Dilshod (Ustoz)',
        action: 'Baholash',
        details: `${sName} ning "${added.lessonTitle}" darsi bo‘yicha bahosi (${added.score} ball) kiritildi.`,
        timestamp: `Bugun ${new Date().toTimeString().split(' ')[0].substring(0, 5)}`
      };
      const updatedLogs = [newLog, ...get().auditLogs];
      set({ auditLogs: updatedLogs });

      persistState({ grades: updatedGrades, auditLogs: updatedLogs });
    },

    deleteGrade: (gradeId: string) => {
      const target = get().grades.find(g => g.id === gradeId);
      if (!target) return;

      const updatedGrades = get().grades.filter(g => g.id !== gradeId);
      set({ grades: updatedGrades });

      const sName = get().students.find(s => s.id === target.studentId)?.name || 'Talaba';
      const newLog: AuditLog = {
        id: `al_${Date.now()}`,
        user: 'Dilshod (Ustoz)',
        action: 'Bahoni o‘chirish',
        details: `${sName} ning "${target.lessonTitle}" mavzusi bo‘yicha qo‘yilgan bahosi olib tashlandi.`,
        timestamp: `Bugun ${new Date().toTimeString().split(' ')[0].substring(0, 5)}`
      };
      const updatedLogs = [newLog, ...get().auditLogs];
      set({ auditLogs: updatedLogs });

      persistState({ grades: updatedGrades, auditLogs: updatedLogs });
    }
  };
});
