/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Plus, 
  CircleDollarSign, 
  ArrowUpRight, 
  ArrowDownRight, 
  Download, 
  Check, 
  Sparkles, 
  Trash2,
  Calendar,
  Wallet,
  Coins,
  Receipt,
  PiggyBank
} from 'lucide-react';
import { Student, Payment, Expense, Teacher, SalaryPayment } from '../types';

interface FinanceViewProps {
  students: Student[];
  payments: Payment[];
  expenses: Expense[];
  teachers: Teacher[];
  salaryPayments: SalaryPayment[];
  onAddPayment: (payment: Omit<Payment, 'id'>) => void;
  onAddExpense: (expense: Omit<Expense, 'id'>) => void;
  onAddSalaryPayment: (salary: Omit<SalaryPayment, 'id'>) => void;
  isDark: boolean;
}

export default function FinanceView({
  students,
  payments,
  expenses,
  teachers,
  salaryPayments,
  onAddPayment,
  onAddExpense,
  onAddSalaryPayment,
  isDark
}: FinanceViewProps) {
  const [activeFinanceTab, setActiveFinanceTab] = useState<'payments' | 'expenses' | 'salaries'>('payments');
  
  // Modals toggling
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showExpenseModal, setShowExpenseModal] = useState(false);
  const [showSalaryModal, setShowSalaryModal] = useState(false);

  // New Payment Fields
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [paymentAmount, setPaymentAmount] = useState(500000);
  const [paymentMethod, setPaymentMethod] = useState<Payment['method']>('Click');
  const [paymentNotes, setPaymentNotes] = useState('');

  // New Expense Fields
  const [expenseTitle, setExpenseTitle] = useState('');
  const [expenseAmount, setExpenseAmount] = useState(100000);
  const [expenseCategory, setExpenseCategory] = useState<Expense['category']>('Boshqa');
  const [expenseNotes, setExpenseNotes] = useState('');

  // Teacher payout state
  const [selectedTeacherId, setSelectedTeacherId] = useState('');
  const [salaryBonus, setSalaryBonus] = useState(0);
  const [salaryFine, setSalaryFine] = useState(0);
  const [salaryNotes, setSalaryNotes] = useState('');

  // Download export state
  const [exportMsg, setExportMsg] = useState('');

  // Math totals
  const totalReceived = payments.reduce((sum, p) => sum + p.amount, 0);
  const totalOutExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  const totalPaidSalaries = salaryPayments.reduce((sum, sp) => sum + sp.totalPaid, 0);
  const totalExpenses = totalOutExpenses + totalPaidSalaries;
  const netProfit = totalReceived - totalExpenses;

  const handleMakePayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudentId || paymentAmount <= 0) return;

    onAddPayment({
      studentId: selectedStudentId,
      amount: Number(paymentAmount),
      date: new Date().toISOString().split('T')[0],
      method: paymentMethod,
      notes: paymentNotes || "Oylik to‘lov"
    });

    setShowPaymentModal(false);
    setSelectedStudentId('');
    setPaymentNotes('');
  };

  const handleMakeExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!expenseTitle.trim() || expenseAmount <= 0) return;

    onAddExpense({
      title: expenseTitle,
      category: expenseCategory,
      amount: Number(expenseAmount),
      date: new Date().toISOString().split('T')[0],
      notes: expenseNotes
    });

    setShowExpenseModal(false);
    setExpenseTitle('');
    setExpenseNotes('');
  };

  const handlePayoutSalary = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTeacherId) return;

    const teacher = teachers.find(t => t.id === selectedTeacherId);
    if (!teacher) return;

    const baseAmount = teacher.baseSalary;
    const finalAmount = baseAmount + Number(salaryBonus) - Number(salaryFine);

    onAddSalaryPayment({
      teacherId: selectedTeacherId,
      baseAmount,
      bonus: Number(salaryBonus),
      fine: Number(salaryFine),
      totalPaid: finalAmount,
      date: new Date().toISOString().split('T')[0],
      notes: salaryNotes || "Maol paid via portal"
    });

    setShowSalaryModal(false);
    setSelectedTeacherId('');
    setSalaryBonus(0);
    setSalaryFine(0);
    setSalaryNotes('');
  };

  const triggerExport = (reportType: string) => {
    setExportMsg(`"${reportType}" hisoboti generatsiya qilinmoqda...`);
    setTimeout(() => {
      setExportMsg(`Yuborildi! "${reportType}.xlsx" muvaffaqiyatli saqlab olindi.`);
      setTimeout(() => setExportMsg(''), 3000);
    }, 1500);
  };

  return (
    <div className="flex flex-col gap-6 w-full animate-fade-in">
      
      {/* Top Total Accounting indicators */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Income Card */}
        <div className={`p-5 rounded-2xl border flex items-center gap-4 transition-all ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-emerald-500/10 border-emerald-50'
        }`}>
          <div className="p-3.5 bg-emerald-500 text-white rounded-xl">
            <ArrowUpRight className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[11px] text-slate-400 font-semibold block uppercase tracking-wider">Tushumlar (Kirim)</span>
            <h4 className="text-lg font-bold font-mono text-emerald-500 mt-1">
              +{totalReceived.toLocaleString('uz-UZ')} UZS
            </h4>
            <span className="text-[10px] text-slate-400 block mt-0.5">Talabalar to'lovlari</span>
          </div>
        </div>

        {/* Expense Card */}
        <div className={`p-5 rounded-2xl border flex items-center gap-4 transition-all ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-rose-500/10 border-rose-50'
        }`}>
          <div className="p-3.5 bg-rose-500 text-white rounded-xl">
            <ArrowDownRight className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[11px] text-slate-400 font-semibold block uppercase tracking-wider">Chiqimlar (Xarajatlar)</span>
            <h4 className="text-lg font-bold font-mono text-rose-500 mt-1">
              -{totalExpenses.toLocaleString('uz-UZ')} UZS
            </h4>
            <span className="text-[10px] text-slate-400 block mt-0.5">Ofis + Xodim oyliklari</span>
          </div>
        </div>

        {/* Net Profit Card */}
        <div className={`p-5 rounded-2xl border flex items-center gap-4 transition-all ${
          isDark ? 'bg-slate-900 border-slate-900' : 'bg-indigo-50 border-indigo-100/40'
        }`}>
          <div className="p-3.5 bg-indigo-500 text-white rounded-xl">
            <PiggyBank className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[11px] text-slate-400 font-semibold block uppercase tracking-wider">Sof Foyda</span>
            <h4 className={`text-lg font-bold font-mono mt-1 ${netProfit >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
              {netProfit.toLocaleString('uz-UZ')} UZS
            </h4>
            <span className="text-[10px] text-slate-400 block mt-0.5">Markaziy oylik balans</span>
          </div>
        </div>
      </div>

      {/* Selector sub tabs & action buttons */}
      <div className={`p-4 rounded-3xl border flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all ${
        isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
      }`}>
        {/* Toggle Pills */}
        <div className="flex gap-1.5 bg-slate-100 dark:bg-slate-800/60 p-1 rounded-2xl w-fit">
          <button
            id="fin-tab-pay"
            onClick={() => setActiveFinanceTab('payments')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeFinanceTab === 'payments'
                ? 'bg-emerald-500 text-white shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Talabalar To'lovlari
          </button>
          <button
            id="fin-tab-exp"
            onClick={() => setActiveFinanceTab('expenses')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeFinanceTab === 'expenses'
                ? 'bg-emerald-500 text-white shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Markaz Chiqimlari
          </button>
          <button
            id="fin-tab-sal"
            onClick={() => setActiveFinanceTab('salaries')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeFinanceTab === 'salaries'
                ? 'bg-emerald-500 text-white shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            O‘qituvchilar Maoshlari
          </button>
        </div>

        {/* Modal activation triggers based on active tab */}
        <div className="flex items-center gap-2">
          {activeFinanceTab === 'payments' && (
            <button
              id="fin-add-payment-btn"
              onClick={() => setShowPaymentModal(true)}
              className="px-4 py-2.5 bg-emerald-500 text-white font-semibold text-xs rounded-xl flex items-center gap-1 hover:bg-emerald-600 shadow-md transition-all cursor-pointer"
            >
              <Plus className="h-4 w-4" /> To'lov kiritish
            </button>
          )}

          {activeFinanceTab === 'expenses' && (
            <button
              id="fin-add-expense-btn"
              onClick={() => setShowExpenseModal(true)}
              className="px-4 py-2.5 bg-rose-500 text-white font-semibold text-xs rounded-xl flex items-center gap-1 hover:bg-rose-655 shadow-md transition-all cursor-pointer"
            >
              <Plus className="h-4 w-4" /> Xarajat kiritish
            </button>
          )}

          {activeFinanceTab === 'salaries' && (
            <button
              id="fin-add-salary-btn"
              onClick={() => setShowSalaryModal(true)}
              className="px-4 py-2.5 bg-indigo-500 text-white font-semibold text-xs rounded-xl flex items-center gap-1 hover:bg-indigo-600 shadow-md transition-all cursor-pointer"
            >
              <Coins className="h-4 w-4" /> Oylik hisob-kitob
            </button>
          )}

          {/* Excel spreadsheet export triggers */}
          <button
            id="finance-export-btn"
            onClick={() => triggerExport(`EduCRM_Moliya_${activeFinanceTab}`)}
            className={`p-2 rounded-xl border hover:scale-103 transition-all cursor-pointer ${
              isDark 
                ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700' 
                : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
            }`}
            title="Hisobotni Excel yuklab olish"
          >
            <Download className="h-4 w-4" />
          </button>
        </div>
      </div>

      {exportMsg && (
        <div className="bg-emerald-500/10 text-emerald-500 p-3.5 rounded-2xl border border-emerald-500/10 text-xs font-bold animate-pulse">
          <Check className="h-4 w-4 inline mr-1 animate-bounce" /> {exportMsg}
        </div>
      )}

      {/* Tab Data Panels */}
      <div className={`rounded-3xl border overflow-hidden transition-all ${
        isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
      }`}>
        
        {/* SUBTAB 1: STUDENT PAYMENT LIST LOGS */}
        {activeFinanceTab === 'payments' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className={`border-b font-semibold ${isDark ? 'border-slate-800 text-slate-400 bg-slate-900/60' : 'border-slate-100 text-slate-500 bg-slate-50/10'}`}>
                  <th className="py-4 px-5">O'quvchi F.I.O</th>
                  <th className="py-4 px-4">Sana</th>
                  <th className="py-4 px-4 text-center">To'lov Turi</th>
                  <th className="py-4 px-4 text-center">Tushum Miqdori (UZS)</th>
                  <th className="py-4 px-5 text-right">Izoh</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-150 dark:divide-slate-800">
                {payments.map(pay => {
                  const student = students.find(s => s.id === pay.studentId);
                  return (
                    <tr key={pay.id} className="hover:bg-slate-50/10 transition-colors text-[12px]">
                      <td className="py-3 px-5 font-bold dark:text-slate-100 text-slate-800">
                        {student ? student.name : 'O‘chirilgan talaba'}
                      </td>
                      <td className="py-3 px-4 font-mono text-slate-400">{pay.date}</td>
                      <td className="py-3 px-4 text-center">
                        <span className="text-[10px] bg-emerald-500/10 text-emerald-500 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                          {pay.method}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-center font-bold font-mono text-emerald-500">
                        +{pay.amount.toLocaleString('uz-UZ')} UZS
                      </td>
                      <td className="py-3 px-5 text-right text-slate-400 italic mt-0.5">{pay.notes || '-'}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* SUBTAB 2: OUTGOING CENTER EXPENSES LEDGER */}
        {activeFinanceTab === 'expenses' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className={`border-b font-semibold ${isDark ? 'border-slate-800 text-slate-400 bg-slate-900/60' : 'border-slate-100 text-slate-500 bg-slate-50/10'}`}>
                  <th className="py-4 px-5">Xarajat Nomi</th>
                  <th className="py-4 px-4">Sana</th>
                  <th className="py-4 px-4 text-center">Kategoriya</th>
                  <th className="py-4 px-4 text-center">Xarajat Miqdori (UZS)</th>
                  <th className="py-4 px-5 text-right">Batafsil izoh</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-150 dark:divide-slate-800">
                {expenses.map(exp => (
                  <tr key={exp.id} className="hover:bg-slate-50/10 transition-colors text-[12px]">
                    <td className="py-3 px-5 font-bold dark:text-slate-100 text-slate-800">{exp.title}</td>
                    <td className="py-3 px-4 font-mono text-slate-400">{exp.date}</td>
                    <td className="py-3 px-4 text-center">
                      <span className="text-[10px] bg-amber-500/10 text-amber-500 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                        {exp.category}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center font-bold font-mono text-rose-500">
                      -{exp.amount.toLocaleString('uz-UZ')} UZS
                    </td>
                    <td className="py-3 px-5 text-right text-slate-450 italic">{exp.notes || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* SUBTAB 3: TEACHER SALARY PAYOUTS STATS */}
        {activeFinanceTab === 'salaries' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className={`border-b font-semibold ${isDark ? 'border-slate-800 text-slate-400 bg-slate-900/60' : 'border-slate-100 text-slate-500 bg-slate-50/10'}`}>
                  <th className="py-4 px-5 text-left">O‘qituvchi ism-sharif</th>
                  <th className="py-4 px-4 text-center">Asosiy maosh</th>
                  <th className="py-4 px-4 text-center">Bonus + To‘lovlar</th>
                  <th className="py-4 px-4 text-center">Jarima (- sum)</th>
                  <th className="py-4 px-4 text-center">Jami To‘langan sum</th>
                  <th className="py-4 px-5 text-right">To‘lov Sanasi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-150 dark:divide-slate-800">
                {salaryPayments.map(sp => {
                  const teacher = teachers.find(t => t.id === sp.teacherId);
                  return (
                    <tr key={sp.id} className="hover:bg-slate-50/11 transition-colors text-[12px]">
                      <td className="py-3.5 px-5 font-bold text-slate-200 dark:text-slate-100">
                        {teacher ? teacher.name : 'O‘chirib yuborilgan teacher'}
                      </td>
                      <td className="py-3.5 px-4 text-center font-mono text-slate-400">
                        {sp.baseAmount.toLocaleString('uz-UZ')} UZS
                      </td>
                      <td className="py-3.5 px-4 text-center font-mono text-emerald-500 font-semibold">
                        +{sp.bonus.toLocaleString('uz-UZ')} UZS
                      </td>
                      <td className="py-3.5 px-4 text-center font-mono text-rose-500">
                        -{sp.fine.toLocaleString('uz-UZ')} UZS
                      </td>
                      <td className="py-3.5 px-4 text-center font-bold font-mono text-indigo-400">
                        {sp.totalPaid.toLocaleString('uz-UZ')} UZS
                      </td>
                      <td className="py-3.5 px-5 text-right font-mono text-slate-400">{sp.date}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

      </div>

      {/* Add Payment Modal Form */}
      {showPaymentModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
          <form 
            onSubmit={handleMakePayment}
            className={`w-full max-w-md rounded-3xl p-6 relative shadow-2xl transition-all ${
              isDark ? 'bg-slate-900 text-white border border-slate-800' : 'bg-white text-slate-800'
            }`}
          >
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-2">
              <CircleDollarSign className="h-4 w-4 text-emerald-500 animate-pulse" />
              Kiruvchi To‘lov kiritish
            </h3>

            <div className="flex flex-col gap-4 mb-6 text-xs">
              <div>
                <label className="text-xs font-semibold block mb-1 text-slate-450">Talabani tanlang</label>
                <select
                  id="pay-student-id"
                  required
                  value={selectedStudentId}
                  onChange={(e) => setSelectedStudentId(e.target.value)}
                  className={`w-full p-2.5 rounded-xl text-sm border focus:outline-none focus:ring-1 focus:ring-emerald-500 ${
                    isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <option value="">Talabani tanlang...</option>
                  {students.map(s => (
                    <option key={s.id} value={s.id}>{s.name} ({s.balance < 0 ? `Qarzdor: -${Math.abs(s.balance)} UZS` : `Balans: +${s.balance} UZS`})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold block mb-1 text-slate-450">To'lov miqdori (sumda)</label>
                <input
                  id="pay-amount"
                  type="number"
                  required
                  value={paymentAmount}
                  onChange={(e) => setPaymentAmount(Number(e.target.value))}
                  className={`w-full p-2.5 rounded-xl text-sm border focus:outline-none focus:ring-1 focus:ring-emerald-500 ${
                    isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                />
              </div>

              <div>
                <label className="text-xs font-semibold block mb-1.5 text-slate-450">To'lov usuli</label>
                <div className="grid grid-cols-5 gap-1.5">
                  {(['Click', 'Payme', 'Uzum', 'Naqd', 'Karta'] as Payment['method'][]).map(method => (
                    <button
                      type="button"
                      key={method}
                      onClick={() => setPaymentMethod(method)}
                      className={`p-2 rounded-lg border text-[10px] font-bold text-center cursor-pointer transition-all ${
                        paymentMethod === method
                          ? 'bg-emerald-500 text-white border-emerald-500'
                          : isDark
                            ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                            : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold block mb-1 text-slate-455">To'lov izohi (Majburiy emas)</label>
                <input
                  id="pay-notes"
                  type="text"
                  placeholder="Masalan: Iyun oyi o'quv darslari uchun to'lov"
                  value={paymentNotes}
                  onChange={(e) => setPaymentNotes(e.target.value)}
                  className={`w-full p-2.5 rounded-xl text-sm border focus:outline-none focus:ring-1 focus:ring-emerald-500 ${
                    isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200'
                  }`}
                />
              </div>
            </div>

            <div className="flex gap-2 justify-end">
              <button
                type="button"
                id="pay-cancel-btn"
                onClick={() => setShowPaymentModal(false)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer ${
                  isDark ? 'bg-slate-800 hover:bg-slate-755' : 'bg-slate-100 hover:bg-slate-200 text-slate-755'
                }`}
              >
                Yopish
              </button>
              <button
                type="submit"
                id="pay-submit-btn"
                className="px-5 py-2 bg-emerald-500 text-white rounded-xl text-xs font-bold hover:bg-emerald-600 shadow-md cursor-pointer"
              >
                Kiruvchini saqlash
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Add Outgoing Expense Modal */}
      {showExpenseModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
          <form 
            onSubmit={handleMakeExpense}
            className={`w-full max-w-md rounded-3xl p-6 relative shadow-2xl transition-all ${
              isDark ? 'bg-slate-900 text-white border border-slate-800' : 'bg-white text-slate-800'
            }`}
          >
            <h3 className="text-sm font-bold uppercase tracking-wider text-rose-500 mb-4 flex items-center gap-2">
              <Receipt className="h-4 w-4 text-rose-500" />
              Chiquvchi Xarajat kiritish
            </h3>

            <div className="flex flex-col gap-4 mb-6 text-xs">
              <div>
                <label className="text-xs font-semibold block mb-1 text-slate-450">Xarajat nomi (Maqsadi)</label>
                <input
                  id="exp-title"
                  type="text"
                  required
                  placeholder="Masalan: Yangi partalar uchun yoki Target reklama..."
                  value={expenseTitle}
                  onChange={(e) => setExpenseTitle(e.target.value)}
                  className={`w-full p-2.5 rounded-xl text-sm border focus:outline-none focus:ring-1 focus:ring-rose-500 ${
                    isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200'
                  }`}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold block mb-1 text-slate-450">Kategoriya</label>
                  <select
                    id="exp-category"
                    value={expenseCategory}
                    onChange={(e) => setExpenseCategory(e.target.value as any)}
                    className={`w-full p-2.5 rounded-xl text-sm border focus:outline-none focus:ring-1 focus:ring-rose-500 ${
                      isDark ? 'bg-slate-805 border-slate-700 text-white' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <option value="Ijara">Ijara</option>
                    <option value="Kommunal">Kommunal</option>
                    <option value="Reklama">Reklama</option>
                    <option value="Jihozlar">Jihozlar</option>
                    <option value="Maosh">Maosh</option>
                    <option value="Boshqa">Boshqa xarajatlar</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold block mb-1 text-slate-450">Summa (UZS)</label>
                  <input
                    id="exp-amount"
                    type="number"
                    required
                    value={expenseAmount}
                    onChange={(e) => setExpenseAmount(Number(e.target.value))}
                    className={`w-full p-2.5 rounded-xl text-sm border focus:outline-none focus:ring-1 focus:ring-rose-500 ${
                      isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold block mb-1 text-slate-450">Qo'shimcha tafsif</label>
                <textarea
                  id="exp-notes"
                  rows={2}
                  placeholder="Xarajat bo'yicha chek, to'lov topshiriqnomasi va hokazo..."
                  value={expenseNotes}
                  onChange={(e) => setExpenseNotes(e.target.value)}
                  className={`w-full p-2.5 rounded-xl text-xs border focus:outline-none focus:ring-1 focus:ring-rose-500 ${
                    isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200'
                  }`}
                />
              </div>
            </div>

            <div className="flex gap-2 justify-end">
              <button
                type="button"
                id="exp-cancel-btn"
                onClick={() => setShowExpenseModal(false)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer ${
                  isDark ? 'bg-slate-800 hover:bg-slate-755' : 'bg-slate-100 hover:bg-slate-200 text-slate-755'
                }`}
              >
                Yopish
              </button>
              <button
                type="submit"
                id="exp-submit-btn"
                className="px-5 py-2 bg-rose-500 text-white rounded-xl text-xs font-bold hover:bg-rose-655 shadow-md cursor-pointer"
              >
                Xarajatni kiritish
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Teacher Salary Payout Modal */}
      {showSalaryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
          <form 
            onSubmit={handlePayoutSalary}
            className={`w-full max-w-md rounded-3xl p-6 relative shadow-2xl transition-all ${
              isDark ? 'bg-slate-900 text-white border border-slate-800' : 'bg-white text-slate-800'
            }`}
          >
            <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-400 mb-4 flex items-center gap-2">
              <Coins className="h-4 w-4 text-indigo-450" />
              O‘qituvchi Maoshi Hisob Simulyatori
            </h3>

            <div className="flex flex-col gap-4 mb-6 text-xs">
              <div>
                <label className="text-xs font-semibold block mb-1 text-slate-450">O‘qituvchini tanlang</label>
                <select
                  id="sal-teacher-id"
                  required
                  value={selectedTeacherId}
                  onChange={(e) => setSelectedTeacherId(e.target.value)}
                  className={`w-full p-2.5 rounded-xl text-sm border focus:outline-none focus:ring-1 focus:ring-indigo-550 ${
                    isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <option value="">O‘qituvchini tanlang...</option>
                  {teachers.map(t => (
                    <option key={t.id} value={t.id}>{t.name} (Asosiy oylik: {t.baseSalary.toLocaleString('uz-UZ')} UZS)</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold block mb-1 text-slate-454">Bonus / Mukofot miqdori</label>
                  <input
                    id="sal-bonus"
                    type="number"
                    value={salaryBonus}
                    onChange={(e) => setSalaryBonus(Number(e.target.value))}
                    className={`w-full p-2.5 rounded-xl text-sm border focus:outline-none focus:ring-1 focus:ring-indigo-500 ${
                      isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold block mb-1 text-slate-454">Jarima / Ushlab qolishlar</label>
                  <input
                    id="sal-fine"
                    type="number"
                    value={salaryFine}
                    onChange={(e) => setSalaryFine(Number(e.target.value))}
                    className={`w-full p-2.5 rounded-xl text-sm border focus:outline-none focus:ring-1 focus:ring-indigo-500 ${
                      isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold block mb-1 text-slate-450 font-mono">
                  Maosh Hisobi: (Asosiy oylik) + (Bonus) - (Jarima) =
                </label>
                <div className="p-3.5 bg-slate-850 dark:bg-slate-900 border border-slate-800 text-center font-bold text-base text-emerald-400 font-mono rounded-xl">
                  {((teachers.find(t => t.id === selectedTeacherId)?.baseSalary || 0) + Number(salaryBonus) - Number(salaryFine)).toLocaleString('uz-UZ')} UZS
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold block mb-1 text-slate-455">To'lov hujjati izohi</label>
                <input
                  id="sal-notes"
                  type="text"
                  placeholder="Masalan: Iyun oyi to'liq o'g'ituvchilik ishi uchun"
                  value={salaryNotes}
                  onChange={(e) => setSalaryNotes(e.target.value)}
                  className={`w-full p-2.5 rounded-xl text-sm border focus:outline-none focus:ring-1 focus:ring-indigo-500 ${
                    isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200'
                  }`}
                />
              </div>
            </div>

            <div className="flex gap-2 justify-end">
              <button
                type="button"
                id="sal-cancel"
                onClick={() => setShowSalaryModal(false)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer ${
                  isDark ? 'bg-slate-800 hover:bg-slate-755' : 'bg-slate-100 hover:bg-slate-200 text-slate-755'
                }`}
              >
                Bekor qilish
              </button>
              <button
                type="submit"
                id="sal-submit"
                className="px-5 py-2 bg-indigo-500 text-white rounded-xl text-xs font-bold hover:bg-indigo-600 shadow-md cursor-pointer"
              >
                Maoshni o`tkazish
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}
