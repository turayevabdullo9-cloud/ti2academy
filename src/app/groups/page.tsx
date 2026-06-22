"use client";

import React from 'react';
import CrmShell from '../../components/CrmShell';
import GroupsView from '../../components/GroupsView';
import { useCRMStore } from '../../store/useCRMStore';

export default function GroupsPage() {
  const store = useCRMStore();

  return (
    <CrmShell activeTab="groups">
      <GroupsView
        groups={store.groups}
        teachers={store.teachers}
        rooms={store.rooms}
        courses={store.courses}
        onAddGroup={(newG) => store.addGroup(newG, store.currentRole)}
        onUpdateGroup={(updated) => store.updateGroup(updated, store.currentRole)}
        onDeleteGroup={(id) => store.deleteGroup(id, store.currentRole)}
        isDark={true}
      />
    </CrmShell>
  );
}
