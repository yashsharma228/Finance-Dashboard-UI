import useFinanceStore from '../../store/useFinanceStore';

export default function RoleSwitcher() {
  const role = useFinanceStore((s) => s.role);
  const setRole = useFinanceStore((s) => s.setRole);

  return (
    <div className="flex items-center gap-2 rounded-lg bg-slate-800/80 px-2 py-1.5 ring-1 ring-slate-700/80">
      <span className="hidden text-[10px] font-medium uppercase tracking-wider text-slate-500 sm:inline">
        Role
      </span>
      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className="max-w-[5.5rem] cursor-pointer rounded-md border-0 bg-transparent py-0.5 pl-1 pr-6 text-xs font-semibold text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 sm:max-w-none"
      >
        <option value="admin" className="bg-slate-900 text-slate-100">
          Admin
        </option>
        <option value="viewer" className="bg-slate-900 text-slate-100">
          Viewer
        </option>
      </select>
    </div>
  );
}
