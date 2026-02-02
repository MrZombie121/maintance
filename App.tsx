
import React, { useState, useEffect } from 'react';
import { Shield, AlertTriangle, Cpu, Radio, ChevronRight, Github, ExternalLink, Activity, Clock } from 'lucide-react';
import { UPDATES } from './constants';

/**
 * =================================================================
 * НАЛАШТУВАННЯ ТЕХНІЧНИХ РОБІТ (РЕДАГУЙТЕ ТУТ)
 * =================================================================
 */
const CONFIG = {
  // Встановіть дату та час завершення (РРРР-ММ-ДДTHH:MM:SS)
  TARGET_DATE: "2026-02-03T12:00:00", 
  
  // Версія системи
  SYSTEM_VERSION: "v2.4.5-stable",
  
  // Назва проекту
  PROJECT_NAME: "SKYWATCH",
  PROJECT_SUFFIX: "UA"
};
/** ================================================================= */

const App: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isExpired: false
  });

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date().getTime();
      const target = new Date(CONFIG.TARGET_DATE).getTime();
      const difference = target - now;
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
          isExpired: false
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true });
      }
    };

    // Оновлюємо кожну секунду
    calculateTime();
    const timer = setInterval(calculateTime, 1000);
    
    return () => clearInterval(timer);
  }, []);

  const formatNum = (num: number) => num.toString().padStart(2, '0');

  return (
    <div className="min-h-screen relative flex flex-col items-center justify-center p-4 md:p-8 bg-[#0a0a0b] text-slate-100 selection:bg-emerald-500/30">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_rgba(16,185,129,0.05)_0%,_transparent_70%)]" />
        <div className="scanline" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      {/* Main Content */}
      <div className="w-full max-w-4xl z-10 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
        
        {/* Header Section */}
        <header className="flex flex-col md:flex-row items-center md:justify-between gap-6 border-b border-emerald-500/20 pb-8">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl relative">
              <Shield className="w-10 h-10 text-emerald-500" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse border-2 border-[#0a0a0b]" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
                {CONFIG.PROJECT_NAME}<span className="text-emerald-500">{CONFIG.PROJECT_SUFFIX}</span>
              </h1>
              <p className="text-xs md:text-sm mono text-emerald-500/70 font-medium tracking-widest uppercase mt-1">
                Система моніторингу повітряних загроз
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 px-4 py-2 bg-emerald-500/5 border border-emerald-500/20 rounded-full">
            <div className={`w-2 h-2 rounded-full ${timeLeft.isExpired ? 'bg-emerald-500' : 'bg-amber-500 animate-pulse'}`} />
            <span className="text-xs font-semibold uppercase tracking-tighter text-emerald-500 mono">
              {timeLeft.isExpired ? 'Розгортання завершено' : 'Технічне обслуговування'}
            </span>
          </div>
        </header>

        {/* Hero Section */}
        <main className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <section className="md:col-span-7 space-y-6">
            <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 md:p-8 backdrop-blur-md relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Clock className="w-24 h-24" />
              </div>
              
              <h2 className="text-2xl font-bold text-white mb-2">Зворотний відлік</h2>
              <p className="text-slate-400 leading-relaxed mb-8 text-sm">
                Ми оновлюємо інструменти відстеження та бази даних. Доступ до мапи буде відновлено згідно з таймером нижче.
              </p>

              {/* Tactical Countdown Timer */}
              <div className="flex flex-wrap gap-4 items-center justify-center md:justify-start mb-8">
                {[
                  { label: 'Дні', val: timeLeft.days },
                  { label: 'Год', val: timeLeft.hours },
                  { label: 'Хв', val: timeLeft.minutes },
                  { label: 'Сек', val: timeLeft.seconds },
                ].map((item, i) => (
                  <React.Fragment key={item.label}>
                    <div className="flex flex-col items-center">
                      <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3 min-w-[70px] flex items-center justify-center relative overflow-hidden shadow-2xl shadow-emerald-500/5">
                        <span className="text-3xl md:text-4xl font-bold text-white mono tracking-tighter z-10">
                          {formatNum(item.val)}
                        </span>
                        <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:4px_4px]" />
                        <div className="absolute bottom-0 left-0 h-[2px] bg-emerald-500/20 w-full" />
                      </div>
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-2 mono">
                        {item.label}
                      </span>
                    </div>
                    {i < 3 && (
                      <div className="hidden sm:block text-2xl font-bold text-emerald-500/20 mono mt-[-20px] animate-pulse">
                        :
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800">
                  <div className="flex items-center gap-2 text-emerald-500 mb-1">
                    <Cpu className="w-4 h-4" />
                    <span className="text-[10px] font-bold uppercase tracking-widest mono">Ядро</span>
                  </div>
                  <div className="text-lg font-bold text-white mono tracking-tighter uppercase">
                    {!timeLeft.isExpired ? 'Updating' : 'Operational'}
                  </div>
                </div>
                <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800">
                  <div className="flex items-center gap-2 text-blue-500 mb-1">
                    <Radio className="w-4 h-4" />
                    <span className="text-[10px] font-bold uppercase tracking-widest mono">Мапа</span>
                  </div>
                  <div className="text-lg font-bold text-white mono tracking-tighter uppercase">
                    {!timeLeft.isExpired ? 'Syncing' : 'Ready'}
                  </div>
                </div>
              </div>
            </div>

            {/* Emergency Info */}
            <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-6 flex items-start gap-4">
              <div className="p-2 bg-red-500/20 rounded-lg shrink-0">
                <AlertTriangle className="w-6 h-6 text-red-500" />
              </div>
              <div className="space-y-2">
                <h3 className="text-sm font-bold text-red-400 uppercase tracking-wide">Важливо</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Під час проведення робіт дані можуть бути неточними. Завжди орієнтуйтеся на офіційний канал Повітряних Сил.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  <a 
                    href="https://t.me/kpszsu" 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-1.5 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 rounded-lg text-[10px] font-bold text-red-400 uppercase transition-colors"
                  >
                    Повітряні Сили <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* ChangeLog Sidebar */}
          <aside className="md:col-span-5 space-y-6">
            <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 backdrop-blur-md h-full">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <Activity className="w-5 h-5 text-emerald-500" />
                  Останні зміни
                </h2>
                <span className="text-[10px] font-bold bg-emerald-500/10 text-emerald-500 px-2 py-1 rounded border border-emerald-500/20 mono">{CONFIG.SYSTEM_VERSION}</span>
              </div>
              
              <div className="space-y-4">
                {UPDATES.map((update) => (
                  <div key={update.id} className="group flex gap-3 p-3 bg-slate-950/30 hover:bg-slate-800/50 border border-slate-800 rounded-xl transition-all cursor-default">
                    <div className="mt-1">
                      {update.status === 'DONE' ? (
                        <div className="w-4 h-4 rounded-full border-2 border-emerald-500 flex items-center justify-center">
                          <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                        </div>
                      ) : (
                        <div className="w-4 h-4 rounded-full border-2 border-slate-600 flex items-center justify-center animate-pulse">
                          <div className="w-1.5 h-1.5 bg-slate-600 rounded-full" />
                        </div>
                      )}
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className={`text-[9px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded ${
                          update.category === 'RADAR' ? 'bg-blue-500/10 text-blue-400' :
                          update.category === 'CORE' ? 'bg-purple-500/10 text-purple-400' :
                          update.category === 'UI' ? 'bg-emerald-500/10 text-emerald-400' :
                          'bg-amber-500/10 text-amber-400'
                        }`}>
                          {update.category}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 group-hover:text-white transition-colors">{update.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-slate-800">
                <button className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold transition-all group">
                  Журнал на Github 
                  <Github className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                </button>
              </div>
            </div>
          </aside>
        </main>

        {/* Footer */}
        <footer className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-slate-500">
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] mono">
            &copy; {new Date().getFullYear()} {CONFIG.PROJECT_NAME} {CONFIG.PROJECT_SUFFIX} • DEFENSE CORE
          </p>
          <div className="flex items-center gap-8">
            <a href="#" className="text-xs hover:text-emerald-500 transition-colors flex items-center gap-1 group">
              Підтримка <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#" className="text-xs hover:text-emerald-500 transition-colors flex items-center gap-1 group">
              API <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </footer>
      </div>

      {/* Decorative Blur Orbs */}
      <div className="fixed -bottom-32 -left-32 w-96 h-96 bg-emerald-900/10 rounded-full blur-[128px] pointer-events-none" />
      <div className="fixed -top-32 -right-32 w-96 h-96 bg-blue-900/5 rounded-full blur-[128px] pointer-events-none" />
    </div>
  );
};

export default App;
