/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  CheckCircle, 
  Code, 
  Database, 
  Cpu, 
  Users, 
  Layers, 
  Clock, 
  Percent, 
  Building,
  ShieldAlert,
  GraduationCap
} from 'lucide-react';

interface LandingPageProps {
  onLogin: (passcode: string) => void;
  isDark: boolean;
  loginError: string;
}

export default function LandingPage({ onLogin, isDark, loginError }: LandingPageProps) {
  const [passcode, setPasscode] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(passcode);
  };

  const handleQuickFill = (code: string) => {
    setPasscode(code);
    onLogin(code);
  };

  const courses = [
    {
      title: 'Frontend Dasturlash',
      desc: 'Zamonaviy mukammal veb-ilovalarni noldan yaratish. HTML, CSS, JavaScript, TypeScript, React hamda Next.js darslari.',
      price: '800 000 UZS / oy',
      duration: '10 oy',
      icon: Code,
      badge: 'TOP',
      features: ['HTML5, CSS3, Flexbox, Grid', 'Tailwind CSS, Bootstrap', 'React.js, Next.js, Redux', 'Portfolio uchun 8 ta real loyiha']
    },
    {
      title: 'Backend Dasturlash',
      desc: 'Yuqori yuklamali tizimlar arxitekturasi. Ma’lumotlar bazasi, API va murakkab dasturiy serverlar yaratish.',
      price: '800 000 UZS / oy',
      duration: '6 oy',
      icon: Database,
      badge: 'YUKSAK TALAB',
      features: ['Python, OOP asoslari', 'Django Framework, Django REST', 'PostgreSQL, SQLite, SQL', 'Docker, Git va Serverga joylash']
    },
    {
      title: 'Fullstack Dasturlash',
      desc: 'Ham mijoz, ham server qismini professional boshqaruvchi universal dasturchilar tayyorlash kursi.',
      price: '1 200 000 UZS / oy',
      duration: '10 oy',
      icon: Layers,
      badge: 'KARYERA',
      features: ['MERN Stack (MongoDB, React)', 'Python Django + React Integration', 'REST API & WebSockets', 'DevOps, CI/CD, Cloud Run hosting']
    }
  ];

  return (
    <div className={`min-h-screen font-sans ${isDark ? 'bg-[#090d16] text-slate-100' : 'bg-slate-50 text-slate-800'}`}>
      
      {/* Dynamic Grid Overlay Background for IT academy look */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none" />

      {/* Landing Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md border-b border-slate-205/10 bg-[#090d16]/80 flex items-center justify-between px-6 py-4 max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-2">
          <div>
            <span className="font-display font-black text-xl text-white tracking-tight">
              TI academy
            </span>
            <span className="block text-[9px] font-mono tracking-widest text-emerald-400 leading-none mt-0.5">O'QUV MARKAZI</span>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-slate-300">
          <a href="#kurslar" className="hover:text-emerald-400 transition-colors">Bizning Kurslar</a>
          <a href="#mentorlar" className="hover:text-emerald-400 transition-colors">Mentorlar</a>
          <a href="#ustunliklar" className="hover:text-emerald-400 transition-colors">Nega Biz?</a>
          <a 
            href="#portal-kirish" 
            className="px-4 py-2 bg-emerald-500 text-white rounded-xl text-xs font-bold hover:bg-emerald-600 shadow transition-all"
          >
            Portalga Kirish
          </a>
        </nav>
      </header>

      {/* Hero Interactive Area */}
      <section className="relative pt-12 pb-20 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 flex flex-col gap-6 text-left">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/10 w-fit">
            <Sparkles className="h-3.5 w-3.5" />
            Kelajak Kasbini Biz Bilan Boshlang
          </span>
          <h1 className="text-4xl md:text-5xl font-black font-display tracking-tight text-white leading-tight">
            Noldan Professional <br />
            <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-indigo-400 bg-clip-text text-transparent">
              IT Mutaxassisi bo'ling
            </span>
          </h1>
          <p className="text-sm md:text-base text-slate-400 max-w-xl leading-relaxed">
            Bizning zamonaviy o‘quv markazimizda faqat amaliy dasturlash bilimlari beriladi. Har bir guruh maksimal 12-16 kishidan iborat, shinam dars xonalari va tajribali amaliyotchi mentorlar sizga yordam beradi.
          </p>

          {/* Core metrics floating inside Hero */}
          <div className="grid grid-cols-3 gap-4 border border-slate-800/40 bg-slate-900/10 p-4.5 rounded-2xl max-w-lg mt-2">
            <div>
              <span className="block text-2xl font-black text-white font-mono">100%</span>
              <span className="block text-[10px] text-slate-400 mt-1 uppercase tracking-wider">Amaliy ish uchrashuvi</span>
            </div>
            <div className="border-l border-slate-800 pl-4">
              <span className="block text-2xl font-black text-emerald-400 font-mono">12+</span>
              <span className="block text-[10px] text-slate-400 mt-1 uppercase tracking-wider">Tayyor Portfoliolar</span>
            </div>
            <div className="border-l border-slate-800 pl-4">
              <span className="block text-2xl font-black text-indigo-400 font-mono">24/7</span>
              <span className="block text-[10px] text-slate-400 mt-1 uppercase tracking-wider">Co-working xona</span>
            </div>
          </div>
        </div>
        {/* Unified Authentication Portal Side Card */}
        <div id="portal-kirish" className="lg:col-span-5 relative">
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-emerald-500/30 to-indigo-500/30 blur opacity-75" />
          <div className="relative bg-[#0d1525]/90 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl flex flex-col gap-5 text-left">
            <div>
              <h3 className="text-lg font-bold font-display text-white mb-1 flex items-center gap-2">
                <ShieldAlert className="h-5 w-5 text-emerald-400 animate-pulse" />
                Super Admin Tizimiga Kirish
              </h3>
              <p className="text-xs text-slate-400">TI academy to'liq boshqaruv va moliya nazorati kabineti</p>
            </div>

            {loginError && (
              <div className="bg-rose-500/10 text-rose-400 p-3 rounded-xl text-xs font-semibold border border-rose-500/20 text-center">
                {loginError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-xs">
              <div>
                <label className="text-slate-400 font-bold mb-1.5 block tracking-wide">SUPER ADMIN PAROLI (KOD)</label>
                <input
                  type="password"
                  required
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="Masalan: superadmin1234"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-emerald-500 placeholder-slate-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-emerald-500 text-white rounded-xl text-xs font-bold hover:bg-emerald-600 transition-all cursor-pointer shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-1.5"
              >
                Super Admin bo'lib kirish
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            <div className="border-t border-slate-800/80 pt-4.5">
              <span className="text-[10px] text-slate-450 uppercase font-black tracking-widest block mb-2 text-center">Tezkor Kirish (Super Admin)</span>
              <button
                type="button"
                onClick={() => handleQuickFill('superadmin1234')}
                className="w-full p-3.5 border border-[#1b263b] bg-[#111c30]/50 text-amber-400 hover:bg-[#111c30] rounded-xl font-bold text-xs transition flex items-center justify-center gap-2"
              >
                <span>Super Admin Sifatida Kirish:</span>
                <code className="text-white font-mono bg-slate-900 px-2 py-0.5 rounded text-[10px]">superadmin1234</code>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Pricing and Monthly duration sections strictly IT */}
      <section id="kurslar" className="py-20 bg-[#070b12]/80 border-t border-b border-slate-900 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-widest">AKADEMIK YO‘NALISHLAR</span>
          <h2 className="text-3xl font-black font-display text-white mt-2 mb-4">
            IT Kurslarimiz va Narxlari
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-xs md:text-sm">
            Tizimda guruh nomlari <code className="text-emerald-400 bg-emerald-500/10 px-1 py-0.5 rounded font-mono">g1</code>, <code className="text-emerald-400 bg-emerald-500/10 px-1 py-0.5 rounded font-mono">g2</code> ko‘rinishida boshqariladi. O‘quv rejamizda narx va muddatlar muvofiqlashtirilgan.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 text-left">
            {courses.map((course, index) => {
              const IconComp = course.icon;
              return (
                <div 
                  key={index}
                  className="p-6.5 rounded-3xl border border-slate-805 bg-[#0b111e]/90 flex flex-col justify-between hover:border-emerald-500/30 transition shadow-xl"
                >
                  <div>
                    <div className="flex justify-between items-center mb-5">
                      <div className="h-11 w-11 rounded-1.5xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/10 flex items-center justify-center">
                        <IconComp className="h-5 w-5" />
                      </div>
                      <span className="text-[9px] font-bold bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded-full border border-indigo-500/10">
                        {course.badge}
                      </span>
                    </div>

                    <h3 className="text-lg font-black font-display text-white">{course.title}</h3>
                    <p className="text-xs text-slate-400 mt-2 line-clamp-3 leading-relaxed">{course.desc}</p>
                    
                    {/* Course Features list */}
                    <div className="space-y-2 mt-5 text-[11px] text-slate-300">
                      {course.features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-center gap-2">
                          <CheckCircle className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Pricing and duration layout */}
                  <div className="mt-8 pt-5 border-t border-slate-800/80 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-slate-450 block uppercase tracking-wider font-semibold">Dars Davomiyligi</span>
                      <span className="text-xs font-bold text-white flex items-center gap-1 mt-1 font-mono">
                        <Clock className="h-3.5 w-3.5 text-indigo-400 inline shrink-0" />
                        {course.duration}
                      </span>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] text-slate-450 block uppercase tracking-wider font-semibold">Oylik Shartnoma</span>
                      <span className="text-sm font-black text-emerald-450 block mt-1 font-mono">{course.price}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Meet our professional IT mentors */}
      <section id="mentorlar" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 text-left flex flex-col gap-4">
            <span className="text-[11px] text-emerald-400 font-bold uppercase tracking-widest block font-mono">PROFESSINAL MENTORING</span>
            <h2 className="text-3xl font-black font-display text-white tracking-tight">Katta Tajribaga Suyuangan O‘quv Loyihalari</h2>
            <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
              Bizning mentorlarimiz doimiy ravishda real loyihalar ustida ishlovchi mutaxassislardir. Ular har haftalik amaliy topshiriqlarni tekshirib, o‘quvchilarni 1-5 ballik tizim bo‘yicha baholab borishadi. Talabalar shaxsiy kabinetga kirib, barcha baholarini ko‘ra oladilar.
            </p>

            <div className="flex gap-4 mt-2">
              <div className="p-3 bg-slate-900/50 border border-slate-800 rounded-2xl">
                <span className="font-bold text-lg font-mono text-white block">3 tadan</span>
                <span className="text-[10px] text-slate-400 uppercase tracking-widest block leading-none mt-1">Ko'p guruhlarsiz</span>
              </div>
              <div className="p-3 bg-slate-900/50 border border-slate-800 rounded-2xl">
                <span className="font-bold text-lg font-mono text-white block">1-5</span>
                <span className="text-[10px] text-slate-400 uppercase tracking-widest block leading-none mt-1">Baho Baholash tizim</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
            {[
              { name: 'Dilshod Raxmonov', subject: 'Frontend Mentor', spec: 'React, NextJS, TypeScript', exp: '5 yillik tajriba' },
              { name: 'Anvar Salimov', subject: 'Backend Mentor', spec: 'Python, Django Core, Postgres', exp: '6 yillik tajriba' },
              { name: 'Shahzoda Aliyeva', subject: 'Fullstack Mentor', spec: 'NodeJS, React & Django', exp: '4 yillik tajriba' }
            ].map((mentor, index) => (
              <div 
                key={index} 
                className="p-5 rounded-2xl border border-slate-800 bg-[#0b111e]/90 flex flex-col justify-between"
              >
                <div>
                  <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-indigo-500 flex items-center justify-center text-white text-base font-bold mb-4 font-display uppercase">
                    {mentor.name[0]}
                  </div>
                  <h4 className="font-bold text-white font-display text-sm leading-tight">{mentor.name}</h4>
                  <span className="text-[10.5px] font-bold text-emerald-450 block mt-1">{mentor.subject}</span>
                  <p className="text-[11px] text-slate-405 mt-3">{mentor.spec}</p>
                </div>
                <span className="text-[10.5px] text-slate-400 font-bold block mt-4 border-t border-slate-800/60 pt-2 font-mono">
                  {mentor.exp}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Area */}
      <footer className="border-t border-slate-900 bg-[#050810] py-10 px-6 mt-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-405">
          <div className="flex items-center gap-2">
            <span className="font-bold text-white font-display text-sm">TI academy CRM</span>
          </div>

          <p className="text-center font-mono text-[11px]">© 2026 TI academy IT learning center. Barcha huquqlar himoyalangan.</p>

          <div className="flex gap-4">
            <span className="text-xs text-slate-400">Tizim: <b>Online</b></span>
          </div>
        </div>
      </footer>

    </div>
  );
}
