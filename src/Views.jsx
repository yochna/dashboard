import React, { useContext, useMemo, useState } from 'react';
import { FinanceContext } from './Context';
import { Wallet, ArrowUpRight, ArrowDownLeft, Search, Trash2, Plus, Info } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const StatCard = ({ label, val, color, icon }) => (
  <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm transition-transform hover:scale-[1.02]">
    <div className="flex justify-between mb-4">
      <span className="text-[9px] font-black uppercase text-slate-400 tracking-widest">{label}</span>
      <div className={`${color} p-2 rounded-lg text-white shadow-lg`}>{icon}</div>
    </div>
    <h3 className="text-2xl font-black">₹{val.toLocaleString()}</h3>
  </div>
);

export const DashboardHome = () => {
  const { transactions, stats, role, addTransaction, deleteTransaction } = useContext(FinanceContext);
  const [search, setSearch] = useState('');

  const filteredData = transactions.filter(t => 
    t.description.toLowerCase().includes(search.toLowerCase()) || 
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard label="Net Liquidity" val={stats.bal} color="bg-indigo-600" icon={<Wallet size={16}/>} />
        <StatCard label="Inflow" val={stats.inc} color="bg-emerald-500" icon={<ArrowUpRight size={16}/>} />
        <StatCard label="Outflow" val={stats.exp} color="bg-rose-500" icon={<ArrowDownLeft size={16}/>} />
      </div>

      <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl border border-slate-100 dark:border-slate-700 h-80 shadow-sm">
        <h3 className="text-[10px] font-black uppercase text-slate-400 mb-8 tracking-widest">Rupee Growth Trend</h3>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={[...transactions].reverse()}>
            <Tooltip contentStyle={{borderRadius: '12px', border: 'none', fontSize: '12px', fontWeight: 'bold'}} formatter={(v) => `₹${v}`} />
            <Area type="monotone" dataKey="amount" stroke="#6366f1" strokeWidth={3} fill="#6366f1" fillOpacity={0.1} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex flex-wrap gap-4 justify-between items-center">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
            <input 
              type="text" placeholder="Search ledger..." 
              className="pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-900 rounded-xl text-xs outline-none w-64 focus:ring-2 ring-indigo-500/20"
              value={search} onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          {role === 'Admin' && (
            <button 
              onClick={() => addTransaction({ date: '2024-03-20', amount: Math.floor(Math.random() * 5000), category: 'Misc', type: 'expense', description: 'New Entry' })}
              className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase flex items-center gap-2 hover:bg-indigo-700 shadow-md"
            >
              <Plus size={14} /> Add Transaction
            </button>
          )}
        </div>
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="text-slate-400 uppercase tracking-tighter border-b border-slate-100 dark:border-slate-700 bg-slate-50/30 dark:bg-slate-900/30">
              <th className="px-6 py-4 font-bold">Details</th>
              <th className="px-6 py-4 font-bold">Category</th>
              <th className="px-6 py-4 font-bold text-right">Amount</th>
              {role === 'Admin' && <th className="px-6 py-4 font-bold text-center">Action</th>}
            </tr>
          </thead>
          <tbody>
            {filteredData.map(t => (
              <tr key={t.id} className="border-b border-slate-50 dark:border-slate-700/50 hover:bg-slate-50/50 dark:hover:bg-slate-900/50">
                <td className="px-6 py-4">
                  <p className="font-bold">{t.description}</p>
                  <p className="text-[10px] text-slate-400">{t.date}</p>
                </td>
                <td className="px-6 py-4">
                  <span className="bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-[10px] font-medium">{t.category}</span>
                </td>
                <td className={`px-6 py-4 font-black text-right ${t.type === 'income' ? 'text-emerald-500' : 'text-rose-500'}`}>
                  {t.type === 'income' ? '+' : '-'} ₹{t.amount.toLocaleString()}
                </td>
                {role === 'Admin' && (
                  <td className="px-6 py-4 text-center">
                    <button onClick={() => deleteTransaction(t.id)} className="text-slate-300 hover:text-rose-500">
                      <Trash2 size={16} />
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const CalendarView = () => {
  const { transactions } = useContext(FinanceContext);
  const days = Array.from({ length: 31 }, (_, i) => i + 1);

  const getDayTransactions = (day) => {
    const dateStr = `2024-03-${day.toString().padStart(2, '0')}`;
    return transactions.filter(t => t.date === dateStr);
  };

  return (
    <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm animate-in zoom-in-95 duration-500">
      <div className="flex justify-between items-center mb-10">
        <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 italic">March 2024 Ledger</h3>
        <div className="flex gap-4">
           <div className="flex items-center gap-1.5 text-[9px] font-black uppercase text-slate-400">
             <div className="w-2 h-2 rounded-full bg-emerald-500"></div> Inflow
           </div>
           <div className="flex items-center gap-1.5 text-[9px] font-black uppercase text-slate-400">
             <div className="w-2 h-2 rounded-full bg-rose-500"></div> Outflow
           </div>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-3">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
          <div key={d} className="text-center text-[10px] font-black text-slate-300 uppercase mb-4">{d}</div>
        ))}
        {days.map(day => {
          const daily = getDayTransactions(day);
          return (
            <div key={day} className="h-20 border border-slate-50 dark:border-slate-700/50 rounded-2xl p-3 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all cursor-default">
              <span className="text-[10px] font-black text-slate-400">{day}</span>
              <div className="mt-2 flex flex-col gap-1">
                {daily.some(t => t.type === 'income') && <div className="h-1 w-full bg-emerald-500 rounded-full" />}
                {daily.some(t => t.type === 'expense') && <div className="h-1 w-full bg-rose-500 rounded-full" />}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const AnalyticsView = () => {
  const { transactions } = useContext(FinanceContext);
  const data = useMemo(() => {
    const map = transactions.filter(t => t.type === 'expense').reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [transactions]);

  const topCategory = data.length > 0 ? data.reduce((p, c) => (p.value > c.value ? p : c)) : null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in duration-700">
      <div className="lg:col-span-2 bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
        <h3 className="text-xs font-black uppercase mb-8 text-slate-400 tracking-widest">Expense Distribution</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} />
              <Tooltip cursor={{fill: 'transparent'}} contentStyle={{borderRadius: '12px', border: 'none'}} />
              <Bar dataKey="value" fill="#6366f1" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="bg-indigo-600 p-8 rounded-3xl text-white shadow-xl flex flex-col justify-between overflow-hidden relative group">
        <div className="relative z-10">
          <Info className="mb-4 opacity-50" size={20} />
          <h3 className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60 mb-2">Smart Insights</h3>
          <p className="text-xl font-medium leading-tight tracking-tight">
            {topCategory ? `Your primary outflow is concentrated in ${topCategory.name}.` : "Collecting data..."}
          </p>
        </div>
        <div className="relative z-10 pt-6 border-t border-white/20">
          <p className="text-[9px] uppercase font-black opacity-60 mb-1">Top Spend</p>
          <p className="text-3xl font-black italic">₹{topCategory?.value.toLocaleString() || 0}</p>
        </div>
        <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all" />
      </div>
    </div>
  );
};