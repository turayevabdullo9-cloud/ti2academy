"use client";

import React from 'react';
import CrmShell from '../../components/CrmShell';
import { useCRMStore } from '../../store/useCRMStore';

export default function AuditPage() {
  const store = useCRMStore();

  return (
    <CrmShell activeTab="audit">
      <div className="p-6 rounded-3xl border flex flex-col gap-4 animate-fade-in bg-slate-900 border-slate-800 text-white">
        <h3 className="font-bold text-base font-display mb-1">Tizim Amallari Audit Jurnali (Audit Tracking)</h3>
        <p className="text-xs text-slate-400">Tizim administratorlari tomonidan amalga oshirilgan barcha talabalar qo'shish, o'chirish va to'lov kiritish ishlari ro'yxati</p>
        
        <div className="overflow-x-auto border border-slate-800 rounded-2xl overflow-hidden mt-2">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b font-semibold border-slate-800 text-slate-400 bg-slate-900/60">
                <th className="py-3 px-4">Tizim Foydalanuvchi</th>
                <th className="py-3 px-4">Kategoriya</th>
                <th className="py-3 px-4">Bajarilgan amal batafsil</th>
                <th className="py-3 px-4 text-right">Amal vaqti</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-850">
              {store.auditLogs.map(log => (
                <tr key={log.id} className="hover:bg-slate-800/30 text-slate-300">
                  <td className="py-3.5 px-4 font-bold text-emerald-400">{log.user}</td>
                  <td className="py-3.5 px-4">
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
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
    </CrmShell>
  );
}
