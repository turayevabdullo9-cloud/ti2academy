"use client";

import React from 'react';
import CrmShell from '../../components/CrmShell';
import StudentsView from '../../components/StudentsView';
import { useCRMStore } from '../../store/useCRMStore';

export default function StudentsPage() {
  const store = useCRMStore();

  return (
    <CrmShell activeTab="students">
      <StudentsView
        students={store.students}
        groups={store.groups}
        courses={store.courses}
        onAddStudent={(newS) => store.addStudent(newS, store.currentRole)}
        onUpdateStudent={(updated) => store.updateStudent(updated, store.currentRole)}
        onDeleteStudent={(id) => store.deleteStudent(id, store.currentRole)}
        isDark={true}
      />
    </CrmShell>
  );
}
