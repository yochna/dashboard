import React, { useContext } from 'react';
import { LayoutDashboard, Wallet, Moon, Sun, Calendar, PieChart } from 'lucide-react';
import { FinanceProvider, FinanceContext } from './Context';
import { DashboardHome, CalendarView, AnalyticsView } from './Views';

const Sidebar = () => {
  const { activeView, setActiveView, isDarkMode, setIsDarkMode } = useContext(FinanceContext);
  const menu = [
    { id: 'dashboard', icon: LayoutDashboard },
    { id: 'calendar', icon: Calendar },
    { id: 'analytics', icon: PieChart },
  ];

  return (
    <nav className="fixed left-0 top-0 h-full w-20 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 flex flex-col items-center py-10 z-[60]">
      <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center mb-12 shadow-lg rotate-3">
        <Wallet className="text-white" size={20} />
      </div>
      <div className="flex flex-col items-center gap-8">
        {menu.map(item => (
          <button 
            key={item.id} onClick={() => setActiveView(item.id)} 
            className={`p-3 rounded-2xl transition-all duration-300 ${activeView === item.id ? 'bg-indigo-600 text-white shadow-xl scale-110' : 'text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-slate-700'}`}
          >
            <item.icon size={20} strokeWidth={2.5} />
          </button>
        ))}
      </div>
      <button onClick={() => setIsDarkMode(!isDarkMode)} className="mt-auto p-3 text-slate-400 hover:text-amber-500 transition-colors">
        {isDarkMode ? <Sun size={20}/> : <Moon size={20}/>}
      </button>
    </nav>
  );
};

const AppContent = () => {
  const { activeView, role, setRole } = useContext(FinanceContext);
  return (
    <div className="min-h-screen no-scrollbar bg-slate-50 dark:bg-slate-900 dark:text-white transition-colors duration-500 font-sans pb-20">
      <Sidebar />
      <main className="pl-32 pr-14 pt-12 max-w-7xl mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-6">
          <div>
            <h1 className="text-3xl font-black tracking-tighter italic">FinOS India<span className="text-indigo-600">.</span></h1>
            <p className="text-slate-400 font-bold text-[10px] uppercase tracking-[0.3em] mt-1">Institutional Asset Ledger</p>
          </div>
          <div className="flex bg-white dark:bg-slate-800 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
            {['Admin', 'Viewer'].map(r => (
              <button 
                key={r} onClick={() => setRole(r)} 
                className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase transition-all ${role === r ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'}`}
              >
                {r}
              </button>
            ))}
          </div>
        </header>

        {activeView === 'dashboard' && <DashboardHome />}
        {activeView === 'calendar' && <CalendarView />}
        {activeView === 'analytics' && <AnalyticsView />}
      </main>
    </div>
  );
};

export default function App() {
  return (
    <FinanceProvider>
      <AppContent />
    </FinanceProvider>
  );
}