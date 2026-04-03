import React, { createContext, useState, useEffect, useMemo } from 'react';

export const FinanceContext = createContext();

const INITIAL_DATA = [
  { id: 1, date: '2024-03-01', amount: 52000, category: 'Salary', type: 'income', description: 'Monthly Pay' },
  { id: 2, date: '2024-03-05', amount: 1200, category: 'Groceries', type: 'expense', description: 'Reliance Fresh' },
  { id: 3, date: '2024-03-10', amount: 15000, category: 'Rent', type: 'expense', description: 'Apartment' },
  { id: 4, date: '2024-03-15', amount: 8000, category: 'Freelance', type: 'income', description: 'Project Fee' },
];

export const FinanceProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('fin_v3_data');
    return saved ? JSON.parse(saved) : INITIAL_DATA;
  });
  
  const [isDarkMode, setIsDarkMode] = useState(() => localStorage.getItem('fin_v3_theme') === 'dark');
  const [activeView, setActiveView] = useState('dashboard'); 
  const [role, setRole] = useState('Admin');

  useEffect(() => {
    localStorage.setItem('fin_v3_data', JSON.stringify(transactions));
    localStorage.setItem('fin_v3_theme', isDarkMode ? 'dark' : 'light');
    if (isDarkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [transactions, isDarkMode]);

  const stats = useMemo(() => {
    const inc = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const exp = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    return { bal: inc - exp, inc, exp };
  }, [transactions]);

  const addTransaction = (t) => {
    setTransactions(prev => [{ ...t, id: Date.now(), amount: Number(t.amount) }, ...prev]);
  };

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  return (
    <FinanceContext.Provider value={{ 
      transactions, addTransaction, deleteTransaction, stats,
      isDarkMode, setIsDarkMode, activeView, setActiveView, role, setRole 
    }}>
      {children}
    </FinanceContext.Provider>
  );
};