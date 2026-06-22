"use client";

import React from 'react';
import CrmShell from '../../components/CrmShell';
import FinanceView from '../../components/FinanceView';
import { useCRMStore } from '../../store/useCRMStore';
import { Payment, Expense, SalaryPayment } from '../../types';

export default function FinancePage() {
  const store = useCRMStore();

  const handleAddPayment = (newP: Omit<Payment, 'id'>) => {
    store.addPayment(newP);
  };

  const handleAddExpense = (newEx: Omit<Expense, 'id'>) => {
    store.addExpense(newEx, store.currentRole === 'SuperAdmin' ? 'Super Admin' : 'Administrator');
  };

  const handleAddSalaryPayment = (newSal: Omit<SalaryPayment, 'id'>) => {
    store.addSalaryPayment(newSal);
  };

  return (
    <CrmShell activeTab="finance">
      <FinanceView
        students={store.students}
        payments={store.payments}
        expenses={store.expenses}
        teachers={store.teachers}
        salaryPayments={store.salaryPayments}
        onAddPayment={handleAddPayment}
        onAddExpense={handleAddExpense}
        onAddSalaryPayment={handleAddSalaryPayment}
        isDark={true}
      />
    </CrmShell>
  );
}
