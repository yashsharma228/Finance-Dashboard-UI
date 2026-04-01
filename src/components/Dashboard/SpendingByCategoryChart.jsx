import useFinanceStore from '../../store/useFinanceStore';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const COLORS = ['#059669', '#0d9488', '#6366f1', '#f59e0b', '#ec4899', '#8b5cf6', '#14b8a6', '#64748b'];

function getCategoryData(transactions) {
  const map = {};
  for (const t of transactions) {
    if (t.type === 'expense') {
      map[t.category] = (map[t.category] || 0) + t.amount;
    }
  }
  return Object.entries(map).map(([name, value]) => ({ name, value }));
}

const tooltipStyle = {
  backgroundColor: 'rgba(15, 23, 42, 0.92)',
  border: '1px solid rgba(51, 65, 85, 0.6)',
  borderRadius: '12px',
  fontSize: '12px',
  padding: '10px 12px',
};

export default function SpendingByCategoryChart() {
  const transactions = useFinanceStore((s) => s.transactions);
  const data = getCategoryData(transactions);

  return (
    <div className="surface-card surface-card-dark overflow-hidden">
      <div className="p-5 pt-5">
        {data.length === 0 ? (
          <div className="py-14 text-center text-sm text-slate-400">No expenses recorded yet.</div>
        ) : (
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={78}
                innerRadius={48}
                paddingAngle={2}
                stroke="none"
              >
                {data.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`₹${Number(v).toLocaleString()}`, '']} />
              <Legend
                verticalAlign="bottom"
                height={48}
                formatter={(value) => <span className="text-xs text-slate-600 dark:text-slate-300">{value}</span>}
              />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
