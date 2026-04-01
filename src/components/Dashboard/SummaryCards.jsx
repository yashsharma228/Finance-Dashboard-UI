import useFinanceStore from '../../store/useFinanceStore';

function getSummary(transactions) {
  let income = 0;
  let expense = 0;
  for (const t of transactions) {
    if (t.type === 'income') income += t.amount;
    else if (t.type === 'expense') expense += t.amount;
  }
  return {
    income,
    expense,
    balance: income - expense,
  };
}

export default function SummaryCards() {
  const transactions = useFinanceStore((s) => s.transactions);
  const { income, expense, balance } = getSummary(transactions);

  return (
    <div className="stagger-fade grid grid-cols-1 gap-5 md:grid-cols-3">
      <div className="group relative overflow-hidden rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-emerald-600 to-teal-700 p-6 text-white shadow-soft-lg">
        <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10 blur-2xl transition group-hover:bg-white/15" />
        <div className="relative flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-emerald-100/90">Total balance</p>
            <p className="mt-2 font-display text-3xl font-semibold tracking-tight tabular-nums">
              ₹{balance.toLocaleString()}
            </p>
          </div>
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-lg backdrop-blur-sm">
            ◎
          </span>
        </div>
      </div>

      <div className="surface-card surface-card-dark group relative overflow-hidden p-6 transition hover:shadow-soft-lg">
        <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-emerald-500/10 blur-2xl" />
        <div className="relative flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Total income</p>
            <p className="mt-2 font-display text-2xl font-semibold tracking-tight text-slate-900 tabular-nums dark:text-white">
              ₹{income.toLocaleString()}
            </p>
          </div>
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400">
            ↑
          </span>
        </div>
      </div>

      <div className="surface-card surface-card-dark group relative overflow-hidden p-6 transition hover:shadow-soft-lg">
        <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-rose-500/10 blur-2xl" />
        <div className="relative flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Total expenses</p>
            <p className="mt-2 font-display text-2xl font-semibold tracking-tight text-slate-900 tabular-nums dark:text-white">
              ₹{expense.toLocaleString()}
            </p>
          </div>
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-50 text-rose-600 dark:bg-rose-950/50 dark:text-rose-400">
            ↓
          </span>
        </div>
      </div>
    </div>
  );
}
