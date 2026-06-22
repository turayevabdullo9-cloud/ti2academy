"use client";

import React from 'react';
import CrmShell from '../../components/CrmShell';
import AttendanceView from '../../components/AttendanceView';
import { useCRMStore } from '../../store/useCRMStore';

export default function AttendancePage() {
  const store = useCRMStore();

  return (
    <CrmShell activeTab="attendance">
      <AttendanceView
        groups={store.groups}
        students={store.students}
        attendanceRecords={store.attendanceRecords}
        onSaveAttendance={store.saveAttendance}
        onSendNotification={store.sendNotification}
        isDark={true}
      />
    </CrmShell>
  );
}
