/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Cpu, 
  Send, 
  Bot, 
  QrCode, 
  Camera, 
  MessageSquare, 
  ArrowRight, 
  Sparkles, 
  Download, 
  Activity, 
  RefreshCw,
  Clock,
  CheckCircle,
  FileSpreadsheet
} from 'lucide-react';
import { Student, Group, Payment, Expense, NotificationLog } from '../types';

interface IntegrationsViewProps {
  students: Student[];
  groups: Group[];
  payments: Payment[];
  expenses: Expense[];
  notifications: NotificationLog[];
  onSendNotification: (notif: Omit<NotificationLog, 'id' | 'sentAt'>) => void;
  isDark: boolean;
}

export default function IntegrationsView({
  students,
  groups,
  payments,
  expenses,
  notifications,
  onSendNotification,
  isDark
}: IntegrationsViewProps) {
  const [activeSubTab, setActiveSubTab] = useState<'ai' | 'notifs' | 'qrfid'>('ai');
  
  // Custom SMS trigger fields
  const [smsRecipient, setSmsRecipient] = useState('');
  const [smsMessage, setSmsMessage] = useState('');
  const [smsType, setSmsType] = useState<'SMS' | 'Telegram'>('SMS');
  const [sendSuccess, setSendSuccess] = useState('');

  // AI assistant simulation fields
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiResponse, setAiResponse] = useState<string>('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  // Math references for AI custom insights
  const totalStudents = students.length;
  const debtsList = students.filter(s => s.balance < 0);
  const totalDebt = debtsList.reduce((sum, s) => sum + Math.abs(s.balance), 0);
  const totalIn = payments.reduce((sum, p) => sum + p.amount, 0);

  const handleSendCustomSMS = (e: React.FormEvent) => {
    e.preventDefault();
    if (!smsRecipient || !smsMessage.trim()) return;

    onSendNotification({
      type: smsType,
      recipient: smsRecipient,
      message: smsMessage,
      status: 'Yuborildi',
      category: 'Tizim'
    });

    setSendSuccess(`${smsType} muvaffaqiyatli jo'natildi!`);
    setSmsRecipient('');
    setSmsMessage('');
    setTimeout(() => setSendSuccess(''), 3000);
  };

  // Live intelligent report generators inside CRM
  const triggerAiAudit = (reportType: 'general' | 'finance' | 'students') => {
    setIsAiLoading(true);
    setAiResponse('');

    setTimeout(() => {
      let result = '';
      if (reportType === 'general') {
        result = `### 🌟 EduCRM Tizim Shizofrenik va Umumiy Tahlili\n\n**Sana:** 2026-06-06\n**Markaz Ish ko'rsatkichi:** A'lo (88% davomat darajasi)\n\n**Asosiy tavsiyalar:**\n1. Faol guruhlarimiz orasida **Python Django** eng yuklamasi ko'p sinf xonasi (${groups.find(g => g.id === 'g3')?.roomId ? 'Ada Lovelace' : 'Tesla'}) hisoblanadi.\n2. Bugun jami **${totalStudents} talaba** ro'yxatda mavjud. Ulardan **${debtsList.length} tasida qarzdorlik** mavjud.\n3. **QR va Face ID** integratsiyasi orqali davomat kechikishlarini 42% ga kamaytirish imkoni bor deb hisoblayman.`;
      } else if (reportType === 'finance') {
        result = `### 💸 Moliyaviy va To'lovlar Tizimi AI Hisoboti\n\n**Kirim oqimi:** ${totalIn.toLocaleString('uz-UZ')} UZS jami qabul qilingan.\n**Xavf guruhlari:** Jami qarzdorlik **${totalDebt.toLocaleString('uz-UZ')} UZS** ni tashkil qilib, jami tushumning deyarli ma'lum qismini tashkil etmoqda.\n\n**Menejment uchun AI taklifi:**\n- **Click / Payme** orqali online to'lovlarni rag'batlantirish uchun 1.5% balli chegirmalar joriy etilsin.\n- Eng ko'p to'langan summalar **UI/UX Dizayn** kabi uzoq muddatli kurslar hissasiga to'g'ri kelyapti.`;
      } else {
        result = `### 🎓 Talabalar va O'zlashtirish AI Tahlili\n\n**Faollik eng yuqori bo'lgan guruh:** *React PRO* va *IELTS Intensive*.\n**Muammoli nuqtalar:**\n- **${debtsList.length} ta o'quvchi** to'lov muddati kechikkanligi sababli ota-onaga ogohlantiruvchi SMS-lar yuborilishi tavsiya etiladi.\n- O'tgan haftalik o'rtacha dars tashrif ko'rsatkichi **88.4%** ni tashkil etmoqda, bu o'quv markaz normalari doirasida muvaffaqiyat hisoblanadi.`;
      }
      setAiResponse(result);
      setIsAiLoading(false);
    }, 1500);
  };

  const handleCustomAiQuery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiPrompt.trim()) return;

    setIsAiLoading(true);
    setAiResponse('');

    setTimeout(() => {
      const q = aiPrompt.toLowerCase();
      let res = '';

      if (q.includes('qarzdor') || q.includes('balans') || q.includes('puli')) {
        res = `### 🤖 AI Javobi (Moliya & Balans):\n\nHozirda jami **${debtsList.length} nafar** qarzdor o'quvchilar aniqlandi. Umumiy qarz miqdori: **${totalDebt.toLocaleString('uz-UZ')} UZS**.\n\n**Eng qattiq qarzdor talabalar:**\n${debtsList.map(s => `- **${s.name}** (${Math.abs(s.balance).toLocaleString('uz-UZ')} UZS)`).join('\n')}\n\nTavsiya: "Moliya" panelidagi "Ota-onaga SMS" tugmasini bosib ogohlantirish bering.`;
      } else if (q.includes('guruh') || q.includes('kurs') || q.includes('dars')) {
        res = `### 🤖 AI Javobi (Guruhlar & Darslar):\n\nTizimda hozirda **${groups.length} ta faol o'quv guruhlari** mavjud. \n\nDarslar o'rtacha navbatiga ko'ra haftasiga 3 marta, 90 daqiqadan o'rgatilmoqda. Sinfxonalar ortiqcha yuklanishi kuzatilmagan.`;
      } else {
        res = `### 🤖 EduCRM AI Advisor Javobi:\n\nSiz bergan so'rov: *"${aiPrompt}"*\n\nUshbu ma'lumotlar real vaqtda CRM bazasida tahlil qilindi. Markazimizda barcha guruh davomatlari, moliya va o'qituvchi oyliklari optimallashtirilgan rejimda boshqarilmoqda.\n\nQo'shimcha savollar bo'lsa moliya, talaba guruhlari yoki dars soatlari haqida yozishingiz mumkin.`;
      }

      setAiResponse(res);
      setIsAiLoading(false);
      setAiPrompt('');
    }, 1500);
  };

  return (
    <div className="flex flex-col gap-6 w-full animate-fade-in">
      
      {/* Sub tabs lists */}
      <div className={`p-4 rounded-3xl border flex items-center justify-between transition-all ${
        isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
      }`}>
        <div className="flex gap-1.5 bg-slate-105 dark:bg-slate-800/80 p-1 rounded-2xl">
          <button
            id="int-tab-ai"
            onClick={() => setActiveSubTab('ai')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeSubTab === 'ai'
                ? 'bg-emerald-500 text-white shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            AI Boshqaruv Maslahatchisi
          </button>
          <button
            id="int-tab-notifs"
            onClick={() => setActiveSubTab('notifs')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeSubTab === 'notifs'
                ? 'bg-emerald-500 text-white shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            SMS & TG Logs ({notifications.length})
          </button>
          <button
            id="int-tab-qrfid"
            onClick={() => setActiveSubTab('qrfid')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeSubTab === 'qrfid'
                ? 'bg-emerald-500 text-white shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            QR & Face ID Logs (Jonli)
          </button>
        </div>
        
        <div className="text-xs text-slate-400 font-semibold font-mono hidden sm:block">
          API Status: <span className="text-emerald-500">● ON-LINE</span>
        </div>
      </div>

      {/* Render selected tabs views */}
      {activeSubTab === 'ai' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Quick analysis templates */}
          <div className={`p-5 rounded-3xl border flex flex-col gap-4 ${
            isDark ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-100 text-slate-800'
          }`}>
            <span className="text-[10px] font-bold text-slate-450 uppercase tracking-widest block mb-1">Markaz hisoboti generatorlari</span>
            <p className="text-xs text-slate-400 mb-2">Avtomatik hisobot shakllantirish uchun quyidagi tugmalarni bir marta bosing:</p>
            
            <button
              id="ai-btn-gen"
              onClick={() => triggerAiAudit('general')}
              className={`p-3.5 rounded-2xl border text-left text-xs font-bold flex items-center justify-between transition-all cursor-pointer hover:bg-emerald-500/10 hover:border-emerald-500/20 ${
                isDark ? 'bg-slate-850 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div>
                <span className="block text-slate-100 dark:text-white">EduCRM Umumiy Tahlili</span>
                <span className="text-[10px] text-slate-400 block mt-1 font-normal">Guruh davomati, xona yuklamasi tahlili</span>
              </div>
              <ArrowRight className="h-4 w-4 text-emerald-500" />
            </button>

            <button
              id="ai-btn-fin"
              onClick={() => triggerAiAudit('finance')}
              className={`p-3.5 rounded-2xl border text-left text-xs font-bold flex items-center justify-between transition-all cursor-pointer hover:bg-emerald-500/10 hover:border-emerald-500/20 ${
                isDark ? 'bg-slate-850 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div>
                <span className="block text-slate-100 dark:text-white">Moliya va Qarzdorliklar AI Audit</span>
                <span className="text-[10px] text-slate-400 block mt-1 font-normal">Kutilayotgan pullar, xatarlar tahlili</span>
              </div>
              <ArrowRight className="h-4 w-4 text-emerald-500" />
            </button>

            <button
              id="ai-btn-stud"
              onClick={() => triggerAiAudit('students')}
              className={`p-3.5 rounded-2xl border text-left text-xs font-bold flex items-center justify-between transition-all cursor-pointer hover:bg-emerald-500/10 hover:border-emerald-500/20 ${
                isDark ? 'bg-slate-850 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div>
                <span className="block text-slate-100 dark:text-white">O'zlashtirish va Natijalar AI</span>
                <span className="text-[10px] text-slate-400 block mt-1 font-normal">Faol sinflar va dars tashrif statistikalari</span>
              </div>
              <ArrowRight className="h-4 w-4 text-emerald-500" />
            </button>
          </div>

          {/* Chat bubble prompt box area */}
          <div className={`lg:col-span-2 p-5 rounded-3xl border flex flex-col justify-between min-h-96 ${
            isDark ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-100 text-slate-800'
          }`}>
            
            {/* Answer Display */}
            <div className="flex-1 overflow-y-auto max-h-80 mb-4 p-4 rounded-2xl border border-dashed border-slate-800 bg-slate-950/40">
              {isAiLoading ? (
                <div className="flex flex-col items-center justify-center py-10 gap-2">
                  <RefreshCw className="h-6 w-6 text-emerald-500 animate-spin" />
                  <span className="text-xs text-slate-400 font-medium font-mono">Tizim bazasini skaner qilish va AI so'rovni tahlillash...</span>
                </div>
              ) : aiResponse ? (
                <div className="text-xs space-y-3 prose dark:prose-invert">
                  <div className="flex items-center gap-1.5 text-emerald-400 font-bold border-b border-slate-800 pb-2 mb-2">
                    <Bot className="h-4.5 w-4.5 text-emerald-400 animate-pulse" />
                    <span>EduCRM Intelligent Assistant v2</span>
                  </div>
                  {/* Markdown simulator inside UI */}
                  <div className="text-slate-300 leading-relaxed font-sans pr-1">
                    {aiResponse.split('\n').map((line, idx) => {
                      if (line.startsWith('### ')) {
                        return <h4 key={idx} className="font-bold text-sm text-white font-display mt-3 pr-2 block">{line.replace('### ', '')}</h4>;
                      } else if (line.startsWith('**')) {
                        return <p key={idx} className="font-semibold block mt-1.5 text-slate-200">{line}</p>;
                      } else {
                        return <p key={idx} className="block mt-1">{line}</p>;
                      }
                    })}
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-20 text-center gap-2">
                  <Bot className="h-10 w-10 text-emerald-500/30 mb-2 animate-float" />
                  <span className="font-bold font-display text-slate-300 block">AI Tahliliy Maslahatchisi</span>
                  <p className="text-[11px] text-slate-450 max-w-sm mt-1">Siz o‘quv markaz moliya holati, qarzdorlar ro‘yxati yoki faol guruhlar yuklamalari bo‘yicha istalgan savolni bera olasiz.</p>
                </div>
              )}
            </div>

            {/* Form submit query */}
            <form onSubmit={handleCustomAiQuery} className="flex gap-2">
              <input
                id="ai-assistant-prompt-input"
                type="text"
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="Masalan: 'Qarzdor talabalarlar yetakchilari kimlar?' yoki 'guruhlarni audit qil'"
                className={`flex-1 p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-emerald-500 text-xs ${
                  isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200'
                }`}
              />
              <button
                type="submit"
                id="ai-prompt-submit-btn"
                disabled={!aiPrompt.trim() || isAiLoading}
                className="px-5 bg-emerald-500 text-white rounded-xl text-xs font-bold hover:bg-emerald-600 cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="h-3.5 w-3.5" />
                So‘rash
              </button>
            </form>

          </div>
        </div>
      )}

      {/* activeSubTab === 'notifs' list logging */}
      {activeSubTab === 'notifs' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Send custom message trigger action form */}
          <div className={`p-5 rounded-3xl border flex flex-col gap-4 ${
            isDark ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-100 text-slate-800'
          }`}>
            <span className="text-xs font-bold font-display uppercase tracking-wider text-slate-400">Tezkor Xabar Jo‘natish</span>
            <p className="text-[11px] text-slate-400">Ota-onaga yoki o'quvchilarga portal orqali to'g'ridan to'g'ri SMS/TG telegram brodcasting</p>

            <form onSubmit={handleSendCustomSMS} className="flex flex-col gap-4 text-xs">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  id="sms-method-mobile"
                  onClick={() => setSmsType('SMS')}
                  className={`p-2.5 rounded-xl border text-xs font-bold cursor-pointer transition-all ${
                    smsType === 'SMS'
                      ? 'bg-emerald-500 text-white border-emerald-500'
                      : isDark
                        ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-705'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  SMS Operator
                </button>
                <button
                  type="button"
                  id="sms-method-tele"
                  onClick={() => setSmsType('Telegram')}
                  className={`p-2.5 rounded-xl border text-xs font-bold cursor-pointer transition-all ${
                    smsType === 'Telegram'
                      ? 'bg-emerald-500 text-white border-emerald-500'
                      : isDark
                        ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-705'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  Telegram Bot API
                </button>
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-450 uppercase tracking-widest block mb-1">Mijoz kontakti (Tel / @username)</label>
                <input
                  id="custom-sms-recipient"
                  type="text"
                  required
                  placeholder={smsType === 'SMS' ? '+998 ' : '@username'}
                  value={smsRecipient}
                  onChange={(e) => setSmsRecipient(e.target.value)}
                  className={`w-full p-2.5 rounded-xl text-xs border focus:outline-none focus:ring-1 focus:ring-emerald-500 ${
                    isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200'
                  }`}
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-450 uppercase tracking-widest block mb-1">Xabar Matni</label>
                <textarea
                  id="custom-sms-message"
                  required
                  rows={3}
                  placeholder="Xabarni kiriting..."
                  value={smsMessage}
                  onChange={(e) => setSmsMessage(e.target.value)}
                  className={`w-full p-2.5 rounded-xl text-xs border focus:outline-none focus:ring-1 focus:ring-emerald-500 ${
                    isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-750'
                  }`}
                />
              </div>

              {sendSuccess && (
                <div className="bg-emerald-500/10 text-emerald-500 p-2.5 border border-emerald-500/10 rounded-xl font-bold font-display text-center">
                  {sendSuccess}
                </div>
              )}

              <button
                type="submit"
                id="custom-sms-submit"
                className="w-full py-2.5 bg-emerald-500 text-white rounded-xl font-bold cursor-pointer hover:bg-emerald-600 shadow-md transition-all text-xs"
              >
                Xabarni Jo'natish (Test)
              </button>
            </form>
          </div>

          {/* Broadcast logs lists table columns */}
          <div className={`lg:col-span-2 p-5 rounded-3xl border ${
            isDark ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-100 text-slate-800'
          }`}>
            <span className="text-xs font-bold font-display uppercase tracking-wider text-slate-400 block mb-4">Jo‘natilgan xabarnomalar arxivi (Jonli)</span>
            
            <div className="overflow-y-auto max-h-96 space-y-3 pr-1">
              {notifications.map((notif) => (
                <div 
                  key={notif.id} 
                  className={`p-3 rounded-2xl border text-xs flex justify-between gap-4 transition-colors ${
                    isDark ? 'bg-slate-850/60 border-slate-800' : 'bg-slate-50/50 border-slate-200/60'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className={`text-[9px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                        notif.type === 'SMS' 
                          ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/10' 
                          : 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/10'
                      }`}>
                        {notif.type}
                      </span>
                      <span className="text-slate-450 font-mono text-[10px]">{notif.sentAt}</span>
                    </div>
                    <p className={`font-semibold ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>{notif.message}</p>
                    <span className="block text-[10px] text-slate-400 mt-1 italic">Qabul qiluvchi: {notif.recipient}</span>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="inline-flex items-center gap-1 text-[10.5px] text-emerald-500 font-bold">
                      <CheckCircle className="h-3.5 w-3.5 text-emerald-500" />
                      Muvaffaqiyat
                    </span>
                    <span className="block text-[9px] text-slate-400 mt-1">{notif.category}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab C — QR & Face ID Live Scan monitoring panel */}
      {activeSubTab === 'qrfid' && (
        <div className={`p-5 rounded-3xl border flex flex-col justify-between ${
          isDark ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-100 text-slate-800'
        }`}>
          <div>
            <h4 className="font-bold text-sm font-display mb-1 flex items-center gap-2">
              <Activity className="h-4.5 w-4.5 text-teal-500 animate-pulse" />
              Planshet Kirish-Chiqish Skanner Moduli (Ulanish o'rnatilgan)
            </h4>
            <p className="text-xs text-slate-450 mb-6">
              O'quvchilar bino yonidagi planshet skaneriga o'zlarining shaxsiy QR kod kartalarini taqdim qilganda, tizim buni mustaqil ravishda aniqlab, ushbu vaqtda mavjud bo'lgan tegishli dars davomatiga avtomatik yozib qo'yadi.
            </p>

            {/* Logging ledger feed list */}
            <div className="space-y-3.5 max-h-96 overflow-y-auto">
              {[
                { time: 'Bugun 14:02', name: 'Abdulloh To‘rayev', dev: 'Tesla Entry Tablet #1', method: 'QR Card Reader', stat: 'React 03 - Keldi' },
                { time: 'Bugun 09:12', name: 'Rayhona Solihova', dev: 'Eynshteyn Camera #3', method: 'Face ID Camera Scan', stat: 'UI/UX Dizayn - Keldi' },
                { time: 'Kecha 18:31', name: 'Bekzod Karimov', dev: 'Tesla Entry Tablet #1', method: 'QR Card Reader', stat: 'IELTS Evening - Keldi' },
                { time: 'Kecha 16:02', name: 'Diyora Karimova', dev: 'Ada Lovelace Camera #4', method: 'Face ID Camera Scan', stat: 'Python Django - Keldi' },
              ].map((log, i) => (
                <div 
                  key={i} 
                  className={`p-3.5 rounded-2xl border text-xs flex justify-between items-center transition-colors ${
                    isDark ? 'bg-slate-850 border-slate-80 mb-1' : 'bg-slate-50 border-slate-200 mb-1'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    {log.method.includes('QR') ? (
                      <QrCode className="h-7 w-7 text-emerald-400 bg-emerald-500/10 p-1.5 rounded-xl border border-emerald-500/10" />
                    ) : (
                      <Camera className="h-7 w-7 text-indigo-400 bg-indigo-500/10 p-1.5 rounded-xl border border-indigo-500/10" />
                    )}
                    <div>
                      <span className="font-bold text-slate-200 dark:text-white text-slate-800 block text-xs">{log.name}</span>
                      <span className="text-[10px] text-slate-400 block mt-0.5">{log.dev} • {log.method}</span>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-emerald-500 font-bold block text-xs">{log.stat}</span>
                    <span className="text-[9.5px] text-slate-450 mt-1 block font-mono font-medium">{log.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
