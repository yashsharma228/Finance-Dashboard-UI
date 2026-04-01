import RoleSwitcher from './RoleSwitcher';
import ThemeToggle from './ThemeToggle';

const navItems = [
  { label: 'Dashboard', value: 'dashboard' },
  { label: 'Transactions', value: 'transactions' },
  { label: 'Insights', value: 'insights' },
];

export default function Topbar({ currentPage, onNavigate }) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-slate-950 shadow-soft-lg">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent" />
      <div className="relative flex flex-col gap-3 px-4 py-3 md:h-[4.25rem] md:flex-row md:items-center md:justify-between md:gap-4 md:px-8 md:py-0">
        <div className="flex w-full items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-sm font-bold text-white shadow-lg shadow-emerald-900/30">
              ◈
            </div>
            <div className="min-w-0">
              <span className="font-display text-lg font-semibold tracking-tight text-white md:text-xl">
                Finance
              </span>
              <p className="hidden truncate text-xs text-slate-400 sm:block">Personal dashboard</p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle />
            <RoleSwitcher />
          </div>
        </div>

        <nav
          aria-label="Primary"
          className="topbar-mobile-nav flex w-full items-center justify-between gap-1 rounded-xl bg-slate-900/60 p-1 ring-1 ring-slate-800 md:hidden"
        >
          {navItems.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => onNavigate(item.value)}
              className={`min-w-0 flex-1 rounded-lg px-2 py-2 text-center text-[11px] font-semibold leading-tight transition sm:text-xs ${
                currentPage === item.value
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'text-slate-400 hover:bg-slate-800/80 hover:text-slate-200'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
