const navItems = [
  { label: 'Dashboard', value: 'dashboard', icon: '◆' },
  { label: 'Transactions', value: 'transactions', icon: '◇' },
  { label: 'Insights', value: 'insights', icon: '○' },
];

export default function Sidebar({ current, onChange }) {
  return (
    <aside className="layout-sidebar relative hidden w-64 flex-col border-r border-slate-200/80 bg-white/70 py-8 pl-6 pr-4 backdrop-blur-md md:flex dark:border-slate-800 dark:bg-slate-950/50">
      <div className="absolute inset-y-8 right-0 w-px bg-gradient-to-b from-transparent via-emerald-500/20 to-transparent" />
      <div className="mb-10 pr-2">
        <p className="font-display text-xs font-semibold uppercase tracking-widest text-slate-400">Menu</p>
      </div>
      <nav className="flex flex-col gap-1">
        {navItems.map((item) => (
          <button
            key={item.value}
            type="button"
            className={`group flex items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition-all ${
              current === item.value
                ? 'bg-slate-900 text-white shadow-md shadow-slate-900/15 dark:bg-emerald-600 dark:shadow-emerald-900/30'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/80'
            }`}
            onClick={() => onChange(item.value)}
          >
            <span
              className={`text-xs opacity-70 transition group-hover:opacity-100 ${
                current === item.value ? 'text-emerald-300 dark:text-white' : 'text-slate-400'
              }`}
            >
              {item.icon}
            </span>
            {item.label}
          </button>
        ))}
      </nav>
      <div className="mt-auto pt-12 pr-2">
        <p className="text-xs leading-relaxed text-slate-400">
          Track income, spending, and trends in one calm view.
        </p>
      </div>
    </aside>
  );
}
