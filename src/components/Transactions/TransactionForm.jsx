import { useState, useEffect } from 'react';
import useFinanceStore from '../../store/useFinanceStore';

const categories = [
  'Salary',
  'Freelance',
  'Investment',
  'Groceries',
  'Transport',
  'Dining',
  'Shopping',
  'Utilities',
  'Entertainment',
  'Other',
];

const inputClass =
  'min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-base text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-600 dark:bg-slate-950 dark:text-slate-100 sm:min-h-0 sm:py-2 sm:text-sm';

function initialForm(transactionToEdit) {
  if (!transactionToEdit) {
    return {
      date: new Date().toISOString().slice(0, 10),
      amount: '',
      category: '',
      type: 'expense',
      note: '',
    };
  }
  return {
    date: transactionToEdit.date,
    amount: String(transactionToEdit.amount),
    category: transactionToEdit.category,
    type: transactionToEdit.type,
    note: transactionToEdit.note || '',
  };
}

export default function TransactionForm({ onClose, transactionToEdit }) {
  const addTransaction = useFinanceStore((s) => s.addTransaction);
  const updateTransaction = useFinanceStore((s) => s.updateTransaction);
  const isEdit = Boolean(transactionToEdit);

  const [form, setForm] = useState(() => initialForm(transactionToEdit));
  const [error, setError] = useState('');

  useEffect(() => {
    setForm(initialForm(transactionToEdit));
    setError('');
  }, [transactionToEdit]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.amount || !form.category || !form.date) {
      setError('Please fill all required fields.');
      return;
    }
    const payload = {
      ...form,
      amount: Number(form.amount),
    };
    if (isEdit) {
      updateTransaction(transactionToEdit.id, payload);
    } else {
      addTransaction({
        ...payload,
        id: Date.now().toString(),
      });
    }
    onClose?.();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
        <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
          {isEdit ? 'Edit transaction' : 'New transaction'}
        </h2>
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
          aria-label="Close"
        >
          ✕
        </button>
      </div>
      {error && (
        <div className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700 dark:bg-rose-950/50 dark:text-rose-300">
          {error}
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400">Date</label>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className={inputClass}
            required
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400">Amount (₹)</label>
          <input
            type="number"
            name="amount"
            value={form.amount}
            onChange={handleChange}
            className={inputClass}
            required
            min="1"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400">Category</label>
          <select name="category" value={form.category} onChange={handleChange} className={inputClass} required>
            <option value="">Select…</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400">Type</label>
          <select name="type" value={form.type} onChange={handleChange} className={inputClass} required>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>
      </div>
      <div>
        <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400">Note</label>
        <input
          type="text"
          name="note"
          value={form.note}
          onChange={handleChange}
          className={inputClass}
          placeholder="Optional"
        />
      </div>
      <div className="flex justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={onClose}
          className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
        >
          {isEdit ? 'Update' : 'Save'}
        </button>
      </div>
    </form>
  );
}
