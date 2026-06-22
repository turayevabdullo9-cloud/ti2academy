"use client";

import React, { useState } from 'react';
import CrmShell from '../components/CrmShell';
import DashboardView from '../components/DashboardView';
import { useCRMStore } from '../store/useCRMStore';
import { useRouter } from 'next/navigation';

export default function Home() {
  const store = useCRMStore();
  const router = useRouter();
  const [backupSuccess, setBackupSuccess] = useState(false);

  // Backup simulation requested by UI
  const handleTriggerBackup = () => {
    setBackupSuccess(true);
    store.logAuditAction('SuperAdmin', 'Zaxira Ko\'chirish', 'Tizim ma\'lumotlar bazasining zaxira nusxasi muvaffaqiyatli saqlandi.');
    setTimeout(() => {
      setBackupSuccess(false);
    }, 3500);
  };

  // Modern navigation handle corresponding to Next.js route folders
  const handleNavigate = (tabId: string) => {
    const route = tabId === 'dashboard' ? '/' : `/${tabId}`;
    router.push(route);
  };

  return (
    <CrmShell activeTab="dashboard">
      <DashboardView
        students={store.students}
        groups={store.groups}
        teachers={store.teachers}
        payments={store.payments}
        expenses={store.expenses}
        salaryPayments={store.salaryPayments}
        auditLogs={store.auditLogs}
        isDark={true} // Hardcoded beautiful dark mode UI theme
        onNavigate={handleNavigate}
        triggerBackup={handleTriggerBackup}
        backupSuccess={backupSuccess}
        currentRole={store.currentRole}
      />
    </CrmShell>
  );
}
