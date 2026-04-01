import React, { useState, useMemo } from 'react';
import useFinanceStore from '../../store/useFinanceStore';
import { downloadTransactionsCsv, downloadTransactionsJson } from '../../utils/exportData';

import TransactionForm from './TransactionForm';

const typeBadge = {
  income:
    'bg-emerald-50 text-emerald-800 ring-emerald-600/20 dark:bg-emerald-950/50 dark:text-emerald-300 dark:ring-emerald-500/30',
  expense:
    'bg-rose-50 text-rose-800 ring-rose-600/15 dark:bg-rose-950/40 dark:text-rose-300 dark:ring-rose-500/25',
};

function applyFilters(transactions, { search, type, dateFrom, dateTo }) {
  let filtered = transactions;
  if (type !== 'all') filtered = filtered.filter((t) => t.type === type);
  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(
      (t) =>
        t.category.toLowerCase().includes(q) ||
        t.date.includes(search) ||
        (t.note && t.note.toLowerCase().includes(q))
    );
  }
  if (dateFrom) filtered = filtered.filter((t) => t.date >= dateFrom);
  if (dateTo) filtered = filtered.filter((t) => t.date <= dateTo);
  return filtered;
}

function sortList(list, sortBy, sortDir) {
  if (!sortBy) return list;
  return [...list].sort((a, b) => {
    if (sortBy === 'amount') return sortDir === 'asc' ? a.amount - b.amount : b.amount - a.amount;
    if (sortBy === 'date') return sortDir === 'asc' ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date);
    return 0;
  });
}

function groupRows(list, groupBy) {
  if (!groupBy || groupBy === 'none') return [{ key: null, items: list }];
  const m = new Map();
  for (const t of list) {
    const key = groupBy === 'category' ? t.category : groupBy === 'date' ? t.date : t.type;
    if (!m.has(key)) m.set(key, []);
    m.get(key).push(t);
  }
  const keys = [...m.keys()].sort((a, b) => String(a).localeCompare(String(b)));
  return keys.map((k) => ({ key: k, items: m.get(k) }));
}

function groupHeading(groupBy, key) {
  if (key == null) return '';
  if (groupBy === 'category') return `Category · ${key}`;
  if (groupBy === 'date') return `Date · ${key}`;
  return `Type · ${key}`;
}

function TransactionCard({ t, role, onEdit, onDelete }) {
  return (
    <article className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900/80">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-xs tabular-nums text-slate-500 dark:text-slate-400">{t.date}</p>
          <p className="mt-1 truncate font-semibold text-slate-900 dark:text-slate-100">{t.category}</p>
        </div>
        <p className="shrink-0 text-right font-display text-lg font-semibold tabular-nums text-slate-900 dark:text-white">
          ₹{t.amount.toLocaleString()}
        </p>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span
          className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize ring-1 ${typeBadge[t.type]}`}
        >
          {t.type}
        </span>
        {t.note ? (
          <p className="w-full text-sm leading-snug text-slate-600 dark:text-slate-400">{t.note}</p>
        ) : null}
      </div>
      {role === 'admin' && (
        <div className="mt-4 flex gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
          <button
            type="button"
            className="min-h-[44px] flex-1 rounded-xl border border-slate-200 py-2.5 text-sm font-semibold text-emerald-700 transition active:bg-emerald-50 dark:border-slate-600 dark:text-emerald-400 dark:active:bg-slate-800"
            onClick={() => onEdit(t)}
          >
            Edit
          </button>
          <button
            type="button"
            className="min-h-[44px] flex-1 rounded-xl border border-rose-200 py-2.5 text-sm font-semibold text-rose-600 transition active:bg-rose-50 dark:border-rose-900/50 dark:text-rose-400 dark:active:bg-slate-800"
            onClick={() => onDelete(t.id)}
          >
            Remove
          </button>
        </div>
      )}
    </article>
  );
}

export default function TransactionsTable() {
  const transactions = useFinanceStore((s) => s.transactions);
  const filters = useFinanceStore((s) => s.filters);
  const setFilters = useFinanceStore((s) => s.setFilters);
  const role = useFinanceStore((s) => s.role);
  const deleteTransaction = useFinanceStore((s) => s.deleteTransaction);

  const [sortBy, setSortBy] = useState('date');
  const [sortDir, setSortDir] = useState('desc');
  const [showForm, setShowForm] = useState(false);
  const [transactionToEdit, setTransactionToEdit] = useState(null);

  const closeForm = () => {
    setShowForm(false);
    setTransactionToEdit(null);
  };

  const openAdd = () => {
    setTransactionToEdit(null);
    setShowForm(true);
  };

  const openEdit = (t) => {
    setTransactionToEdit(t);
    setShowForm(true);
  };

  const filtered = useMemo(() => {
    const f = applyFilters(transactions, filters);
    return sortList(f, sortBy, sortDir);
  }, [transactions, filters, sortBy, sortDir]);

  const grouped = useMemo(
    () => groupRows(filtered, filters.groupBy),
    [filtered, filters.groupBy]
  );

  const colCount = role === 'admin' ? 6 : 5;

  const sortBtn = (active) =>
    `min-h-[40px] flex-1 rounded-lg px-2 py-2 text-xs font-semibold transition sm:min-h-0 sm:flex-none sm:px-3 sm:py-1.5 ${
      active
        ? 'bg-slate-900 text-white dark:bg-emerald-600'
        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
    }`;

  const clearAdvanced = () =>
    setFilters({ dateFrom: '', dateTo: '', groupBy: 'none' });

  return (
    <div className="surface-card surface-card-dark overflow-hidden">
      {/* Toolbar: mobile-first padding and stacking */}
      <div className="flex flex-col gap-4 border-b border-slate-100 px-3 py-4 sm:px-5 dark:border-slate-800">
        <div className="flex min-w-0 flex-col gap-3">
          {role === 'admin' && (
            <button
              type="button"
              className="flex min-h-[44px] w-full items-center justify-center rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 active:scale-[0.99] dark:focus:ring-offset-slate-900 sm:w-auto"
              onClick={openAdd}
            >
              Add transaction
            </button>
          )}
          <input
            type="search"
            placeholder="Search category, date, or note…"
            value={filters.search}
            onChange={(e) => setFilters({ search: e.target.value })}
            className="min-h-[44px] w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 sm:text-sm"
            enterKeyHint="search"
          />
          <select
            value={filters.type}
            onChange={(e) => setFilters({ type: e.target.value })}
            className="min-h-[44px] w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-base focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-950 sm:w-auto sm:text-sm"
          >
            <option value="all">All types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Sort
          </p>
          <div className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:gap-2">
            <button type="button" className={sortBtn(sortBy === 'date')} onClick={() => setSortBy('date')}>
              Date
            </button>
            <button type="button" className={sortBtn(sortBy === 'amount')} onClick={() => setSortBy('amount')}>
              Amount
            </button>
            <button
              type="button"
              className="min-h-[40px] rounded-lg border border-slate-200 px-2 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-800 sm:min-h-0 sm:px-3 sm:py-1.5"
              onClick={() => setSortDir(sortDir === 'asc' ? 'desc' : 'asc')}
              aria-label="Toggle sort direction"
            >
              <span className="hidden sm:inline">{sortDir === 'asc' ? 'Ascending' : 'Descending'}</span>
              <span className="sm:hidden">{sortDir === 'asc' ? 'Asc' : 'Desc'}</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Date range
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="flex min-w-0 flex-col gap-1">
              <span className="text-xs text-slate-500 dark:text-slate-400">From</span>
              <input
                type="date"
                value={filters.dateFrom}
                onChange={(e) => setFilters({ dateFrom: e.target.value })}
                className="min-h-[44px] w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2 text-base focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-950 sm:text-sm"
              />
            </label>
            <label className="flex min-w-0 flex-col gap-1">
              <span className="text-xs text-slate-500 dark:text-slate-400">To</span>
              <input
                type="date"
                value={filters.dateTo}
                onChange={(e) => setFilters({ dateTo: e.target.value })}
                className="min-h-[44px] w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2 text-base focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-950 sm:text-sm"
              />
            </label>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-end sm:gap-3">
            <label className="flex min-w-0 flex-1 flex-col gap-1">
              <span className="text-xs text-slate-500 dark:text-slate-400">Group by</span>
              <select
                value={filters.groupBy}
                onChange={(e) => setFilters({ groupBy: e.target.value })}
                className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-base focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-950 sm:text-sm"
              >
                <option value="none">None</option>
                <option value="category">Category</option>
                <option value="date">Date</option>
                <option value="type">Type</option>
              </select>
            </label>
            <button
              type="button"
              onClick={clearAdvanced}
              className="min-h-[44px] w-full shrink-0 rounded-lg px-3 py-2 text-center text-sm font-semibold text-slate-600 underline decoration-slate-300 underline-offset-2 hover:text-emerald-700 dark:text-slate-400 dark:hover:text-emerald-400 sm:min-h-0 sm:w-auto sm:py-3 sm:text-xs"
            >
              Clear dates &amp; grouping
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-slate-100 pt-4 dark:border-slate-800 sm:flex-row sm:flex-wrap sm:items-center">
          <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Export (filtered)
          </span>
          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-2">
            <button
              type="button"
              onClick={() => downloadTransactionsCsv(filtered)}
              className="min-h-[44px] rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-emerald-500 hover:bg-emerald-50 active:bg-emerald-50 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              CSV
            </button>
            <button
              type="button"
              onClick={() => downloadTransactionsJson(filtered)}
              className="min-h-[44px] rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-emerald-500 hover:bg-emerald-50 active:bg-emerald-50 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              JSON
            </button>
          </div>
          <span className="text-center text-xs text-slate-500 dark:text-slate-400 sm:ml-auto sm:text-left">
            {filtered.length} row{filtered.length === 1 ? '' : 's'}
          </span>
        </div>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/60 p-0 backdrop-blur-sm sm:items-center sm:p-4">
          <div className="surface-card max-h-[min(92dvh,720px)] w-full max-w-lg overflow-y-auto overscroll-contain rounded-t-2xl rounded-b-none p-4 pb-[max(1rem,env(safe-area-inset-bottom))] shadow-soft-lg sm:rounded-2xl sm:p-6 sm:pb-6 dark:bg-slate-900">
            <TransactionForm transactionToEdit={transactionToEdit} onClose={closeForm} />
          </div>
        </div>
      )}

      {/* Mobile / tablet: card list (lg and below) */}
      <div className="lg:hidden">
        {filtered.length === 0 ? (
          <p className="px-4 py-12 text-center text-sm text-slate-400">No transactions match your filters.</p>
        ) : (
          <div className="flex flex-col gap-3 px-3 py-4 sm:px-5">
            {grouped.flatMap((group) => {
              const blocks = [];
              if (group.key != null && filters.groupBy !== 'none') {
                blocks.push(
                  <div
                    key={`mgrp-${group.key}`}
                    className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-bold uppercase tracking-wide text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                  >
                    {groupHeading(filters.groupBy, group.key)}
                  </div>
                );
              }
              group.items.forEach((t) => {
                blocks.push(
                  <TransactionCard
                    key={t.id}
                    t={t}
                    role={role}
                    onEdit={openEdit}
                    onDelete={deleteTransaction}
                  />
                );
              });
              return blocks;
            })}
          </div>
        )}
      </div>

      {/* Desktop: table */}
      <div className="hidden lg:block">
        <div className="overflow-x-auto overscroll-x-contain [-webkit-overflow-scrolling:touch]">
          <table className="min-w-[720px] w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/90 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-400">
                <th className="whitespace-nowrap px-4 py-3">Date</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Type</th>
                <th className="whitespace-nowrap px-4 py-3 tabular-nums">Amount</th>
                <th className="min-w-[8rem] px-4 py-3">Note</th>
                {role === 'admin' && <th className="px-4 py-3 text-right">Actions</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={colCount} className="px-4 py-12 text-center text-slate-400">
                    No transactions match your filters.
                  </td>
                </tr>
              ) : (
                grouped.flatMap((group, gi) => {
                  const rows = [];
                  if (group.key != null && filters.groupBy !== 'none') {
                    rows.push(
                      <tr
                        key={`grp-${group.key}`}
                        className="bg-slate-100/95 dark:bg-slate-800/90"
                      >
                        <td
                          colSpan={colCount}
                          className="px-4 py-2.5 text-xs font-bold uppercase tracking-wide text-slate-600 dark:text-slate-300"
                        >
                          {groupHeading(filters.groupBy, group.key)}
                        </td>
                      </tr>
                    );
                  }
                  group.items.forEach((t, i) => {
                    rows.push(
                      <tr
                        key={t.id}
                        style={{ animationDelay: `${Math.min(gi * 40 + i, 400)}ms` }}
                        className="table-row-enter bg-white/50 transition-colors hover:bg-slate-50/90 dark:bg-transparent dark:hover:bg-slate-800/40"
                      >
                        <td className="whitespace-nowrap px-4 py-3 tabular-nums text-slate-600 dark:text-slate-300">
                          {t.date}
                        </td>
                        <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">{t.category}</td>
                        <td className="px-3 py-3">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ring-1 ${typeBadge[t.type]}`}
                          >
                            {t.type}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 tabular-nums font-medium text-slate-900 dark:text-slate-100">
                          ₹{t.amount.toLocaleString()}
                        </td>
                        <td className="max-w-[min(12rem,20vw)] truncate px-4 py-3 text-slate-600 dark:text-slate-400">
                          {t.note}
                        </td>
                        {role === 'admin' && (
                          <td className="px-4 py-3 text-right">
                            <div className="flex flex-wrap items-center justify-end gap-2">
                              <button
                                type="button"
                                className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 dark:text-emerald-400"
                                onClick={() => openEdit(t)}
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                className="text-xs font-semibold text-rose-600 hover:text-rose-700 dark:text-rose-400"
                                onClick={() => deleteTransaction(t.id)}
                              >
                                Remove
                              </button>
                            </div>
                          </td>
                        )}
                      </tr>
                    );
                  });
                  return rows;
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
