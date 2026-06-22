import { NextResponse } from 'next/server';
import path from 'path';
import fs from 'fs';
import {
  INITIAL_COURSES,
  INITIAL_ROOMS,
  INITIAL_TEACHERS,
  INITIAL_GROUPS,
  INITIAL_STUDENTS,
  INITIAL_PAYMENTS,
  INITIAL_EXPENSES,
  INITIAL_SALARY_PAYMENTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_AUDIT_LOGS,
  INITIAL_ATTENDANCE,
  INITIAL_GRADES,
} from '../../../initialData';

const DB_PATH = path.join(process.cwd(), 'db.json');

const INITIAL_DATABASE = {
  courses: INITIAL_COURSES,
  rooms: INITIAL_ROOMS,
  teachers: INITIAL_TEACHERS,
  groups: INITIAL_GROUPS,
  students: INITIAL_STUDENTS,
  payments: INITIAL_PAYMENTS,
  expenses: INITIAL_EXPENSES,
  salaryPayments: INITIAL_SALARY_PAYMENTS,
  notifications: INITIAL_NOTIFICATIONS,
  auditLogs: INITIAL_AUDIT_LOGS,
  attendanceRecords: INITIAL_ATTENDANCE,
  grades: INITIAL_GRADES,
};

export async function GET() {
  try {
    if (!fs.existsSync(DB_PATH)) {
      fs.writeFileSync(DB_PATH, JSON.stringify(INITIAL_DATABASE, null, 2), 'utf-8');
    }
    const data = fs.readFileSync(DB_PATH, 'utf-8');
    return NextResponse.json(JSON.parse(data));
  } catch (error: any) {
    // If the file is somehow empty or invalid JSON, seed it again
    try {
      fs.writeFileSync(DB_PATH, JSON.stringify(INITIAL_DATABASE, null, 2), 'utf-8');
      return NextResponse.json(INITIAL_DATABASE);
    } catch (writeError: any) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
  }
}

