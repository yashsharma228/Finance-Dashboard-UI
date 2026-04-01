
import { create } from 'zustand';

// Local storage keys
const STORAGE_KEY = 'finance_transactions';

// Load transactions from localStorage if available
function loadTransactions() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) return JSON.parse(data);
  } catch {}
  return null;
}

// Save transactions to localStorage
function saveTransactions(transactions) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  } catch {}
}

const defaultTransactions = [
  {
    id: '1',
    date: '2026-03-28',
    amount: 1200,
    category: 'Salary',
    type: 'income',
    note: 'March Salary',
  },
  {
    id: '2',
    date: '2026-03-29',
    amount: 80,
    category: 'Groceries',
    type: 'expense',
    note: 'Supermarket',
  },
  {
    id: '3',
    date: '2026-03-29',
    amount: 40,
    category: 'Transport',
    type: 'expense',
    note: 'Taxi',
  },
  {
    id: '4',
    date: '2026-03-30',
    amount: 200,
    category: 'Freelance',
    type: 'income',
    note: 'Side project',
  },
  {
    id: '5',
    date: '2026-03-30',
    amount: 60,
    category: 'Dining',
    type: 'expense',
    note: 'Restaurant',
  },
  {
    id: '6',
    date: '2026-03-31',
    amount: 100,
    category: 'Shopping',
    type: 'expense',
    note: 'Clothes',
  },
  {
    id: '7',
    date: '2026-03-31',
    amount: 50,
    category: 'Utilities',
    type: 'expense',
    note: 'Electricity bill',
  },
  {
    id: '8',
    date: '2026-04-01',
    amount: 150,
    category: 'Investment',
    type: 'income',
    note: 'Stock dividend',
  },
  {
    id: '9',
    date: '2026-04-01',
    amount: 30,
    category: 'Entertainment',
    type: 'expense',
    note: 'Movie',
  },
];

const useFinanceStore = create((set, get) => ({
  transactions: loadTransactions() || defaultTransactions,
  filters: {
    search: '',
    type: 'all',
    dateFrom: '',
    dateTo: '',
    groupBy: 'none',
  },
  role: 'viewer',
  setRole: (role) => set({ role }),
  setFilters: (filters) => set({ filters: { ...get().filters, ...filters } }),
  addTransaction: (tx) => {
    set((state) => {
      const updated = [...state.transactions, tx];
      saveTransactions(updated);
      return { transactions: updated };
    });
  },
  deleteTransaction: (id) => {
    set((state) => {
      const updated = state.transactions.filter((t) => t.id !== id);
      saveTransactions(updated);
      return { transactions: updated };
    });
  },
  updateTransaction: (id, updates) => {
    set((state) => {
      const updated = state.transactions.map((t) =>
        t.id === id
          ? {
              ...t,
              ...updates,
              amount: typeof updates.amount === 'number' ? updates.amount : Number(updates.amount),
            }
          : t
      );
      saveTransactions(updated);
      return { transactions: updated };
    });
  },
}));

export default useFinanceStore;
