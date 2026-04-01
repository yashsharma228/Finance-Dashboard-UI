import useFinanceStore from '../../store/useFinanceStore';

function previousCalendarMonth(yyyyMm) {
  const [y, m] = yyyyMm.split('-').map(Number);
  const d = new Date(y, m - 2, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

function getInsights(transactions) {
  if (!transactions.length)
    return {
      highestCategory: null,
      income: 0,
      expense: 0,
      monthIncome: 0,
      monthExpense: 0,
      prevMonthExpense: 0,
      diff: 0,
    };
  const catMap = {};
  let income = 0;
  let expense = 0;
  const now = new Date();
  const thisMonth = now.toISOString().slice(0, 7);
  const prevMonth = previousCalendarMonth(thisMonth);
  let monthIncome = 0;
  let monthExpense = 0;
  let prevMonthExpense = 0;
  for (const t of transactions) {
    if (t.type === 'expense') {
      catMap[t.category] = (catMap[t.category] || 0) + t.amount;
      expense += t.amount;
      if (t.date.startsWith(thisMonth)) monthExpense += t.amount;
      if (t.date.startsWith(prevMonth)) prevMonthExpense += t.amount;
    } else if (t.type === 'income') {
      income += t.amount;
      if (t.date.startsWith(thisMonth)) monthIncome += t.amount;
    }
  }
  const highestCategory = Object.entries(catMap).sort((a, b) => b[1] - a[1])[0]?.[0] || null;
  return {
    highestCategory,
    income,
    expense,
    monthIncome,
    monthExpense,
    prevMonthExpense,
    diff: monthIncome - monthExpense,
  };
}

function Stat({ label, value, hint, valueClass }) {
  return (
    <div className="rounded-xl border border-slate-100 bg-slate-50/80 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/50">
      <p className="text-xs font-medium uppercase tracking-wider text-slate-500">{label}</p>
      <p className={`mt-1 font-display text-lg font-semibold tabular-nums ${valueClass || 'text-slate-900 dark:text-white'}`}>
        {value}
      </p>
      {hint && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
    </div>
  );
}

export default function InsightsPanel() {
  const transactions = useFinanceStore((s) => s.transactions);
  const insights = getInsights(transactions);

  return (
    <div className="surface-card surface-card-dark overflow-hidden">
      <div className="p-5">
        {transactions.length === 0 ? (
          <div className="py-12 text-center text-sm text-slate-400">Add transactions to see insights.</div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            <Stat
              label="Top spending category"
              value={insights.highestCategory || '—'}
              hint="Largest share of expenses"
            />
            <Stat
              label="This month net"
              value={`₹${insights.diff.toLocaleString()}`}
              valueClass={
                insights.diff >= 0
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-rose-600 dark:text-rose-400'
              }
              hint="Income minus expenses (current month)"
            />
            <Stat label="Month income" value={`₹${insights.monthIncome.toLocaleString()}`} />
            <Stat
              label="Monthly comparison (expenses)"
              value={`This month ₹${insights.monthExpense.toLocaleString()} · Prior month ₹${insights.prevMonthExpense.toLocaleString()}`}
              hint="Current calendar month vs previous month totals"
            />
            <Stat label="All-time income" value={`₹${insights.income.toLocaleString()}`} />
            <Stat label="All-time expenses" value={`₹${insights.expense.toLocaleString()}`} />
          </div>
        )}
      </div>
    </div>
  );
}
