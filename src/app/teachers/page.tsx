"use client";

import React from 'react';
import CrmShell from '../../components/CrmShell';
import TeachersView from '../../components/TeachersView';
import { useCRMStore } from '../../store/useCRMStore';

export default function TeachersPage() {
  const store = useCRMStore();

  return (
    <CrmShell activeTab="teachers">
      <TeachersView
        teachers={store.teachers}
        onAddTeacher={store.addTeacher}
        onUpdateTeacher={store.updateTeacher}
        onDeleteTeacher={store.deleteTeacher}
        isDark={true}
      />
    </CrmShell>
  );
}
