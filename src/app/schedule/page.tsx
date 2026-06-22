"use client";

import React from 'react';
import CrmShell from '../../components/CrmShell';
import ScheduleView from '../../components/ScheduleView';
import { useCRMStore } from '../../store/useCRMStore';

export default function SchedulePage() {
  const store = useCRMStore();

  return (
    <CrmShell activeTab="schedule">
      <ScheduleView
        groups={store.groups}
        rooms={store.rooms}
        teachers={store.teachers}
        courses={store.courses}
        isDark={true}
      />
    </CrmShell>
  );
}
