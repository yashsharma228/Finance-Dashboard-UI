import useFinanceStore from '../../store/useFinanceStore';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';

function getBalanceTrend(transactions) {
  const sorted = [...transactions].sort((a, b) => a.date.localeCompare(b.date));
  let balance = 0;
  const trend = [];
  for (const t of sorted) {
    if (t.type === 'income') balance += t.amount;
    else if (t.type === 'expense') balance -= t.amount;
    trend.push({ date: t.date, balance });
  }
  const unique = [];
  let lastDate = null;
  for (const t of trend) {
    if (t.date !== lastDate) unique.push(t);
    else unique[unique.length - 1] = t;
    lastDate = t.date;
  }
  return unique;
}

const tooltipStyle = {
  backgroundColor: 'rgba(15, 23, 42, 0.92)',
  border: '1px solid rgba(51, 65, 85, 0.6)',
  borderRadius: '12px',
  fontSize: '12px',
  padding: '10px 12px',
};

export default function BalanceTrendChart() {
  const transactions = useFinanceStore((s) => s.transactions);
  const data = getBalanceTrend(transactions);

  return (
    <div className="surface-card surface-card-dark overflow-hidden">
      <div className="p-5 pt-5">
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={data} margin={{ left: 4, right: 12, top: 8, bottom: 4 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" className="dark:stroke-slate-700" />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 11, fill: '#64748b' }}
              axisLine={false}
              tickLine={false}
              dy={6}
            />
            <YAxis
              tick={{ fontSize: 11, fill: '#64748b' }}
              axisLine={false}
              tickLine={false}
              width={48}
              tickFormatter={(v) => `₹${v >= 1000 ? `${(v / 1000).toFixed(1)}k` : v}`}
            />
            <Tooltip contentStyle={tooltipStyle} labelStyle={{ color: '#94a3b8' }} />
            <Line
              type="monotone"
              dataKey="balance"
              stroke="#059669"
              strokeWidth={2.5}
              dot={{ r: 3, fill: '#059669', strokeWidth: 0 }}
              activeDot={{ r: 5, fill: '#10b981', stroke: '#fff', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
