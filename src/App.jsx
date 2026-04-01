import React, { useState } from 'react';
import Topbar from './components/UI/Topbar';
import Sidebar from './components/UI/Sidebar';
import SummaryCards from './components/Dashboard/SummaryCards';
import BalanceTrendChart from './components/Dashboard/BalanceTrendChart';
import SpendingByCategoryChart from './components/Dashboard/SpendingByCategoryChart';
import TransactionsTable from './components/Transactions/TransactionsTable';
import InsightsPanel from './components/Insights/InsightsPanel';

function App() {
  const [page, setPage] = useState('dashboard');

  return (
    <div className="app-shell dashboard-bg flex min-h-screen flex-col font-sans text-slate-900 dark:text-slate-100">
      <Topbar currentPage={page} onNavigate={setPage} />
      <div className="app-body flex flex-1">
        <Sidebar current={page} onChange={setPage} />
        <main className="flex-1 px-4 py-8 sm:px-8 md:py-10 lg:px-12 lg:py-12">
          <div className="mx-auto w-full max-w-6xl">
            {page === 'dashboard' && (
              <div className="fade-in space-y-10">
                <header className="space-y-2">
                  <h1 className="dashboard-title">
                    <span className="dashboard-title-accent">Finance</span>{' '}
                    <span className="text-slate-800 dark:text-slate-200">Dashboard</span>
                  </h1>
                  <p className="max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    Balances, cash flow, and spending at a glance.
                  </p>
                </header>
                <SummaryCards />
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                  <section>
                    <h2 className="dashboard-section-title">Balance trend</h2>
                    <BalanceTrendChart />
                  </section>
                  <section>
                    <h2 className="dashboard-section-title">Spending by category</h2>
                    <SpendingByCategoryChart />
                  </section>
                </div>
              </div>
            )}
            {page === 'transactions' && (
              <div className="fade-in space-y-8">
                <header className="space-y-2">
                  <h1 className="dashboard-title">
                    <span className="text-slate-800 dark:text-slate-200">Transactions</span>
                  </h1>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Search, sort, filter, export, and manage entries.</p>
                </header>
                <TransactionsTable />
              </div>
            )}
            {page === 'insights' && (
              <div className="fade-in space-y-8">
                <header className="space-y-2">
                  <h1 className="dashboard-title">
                    <span className="text-slate-800 dark:text-slate-200">Insights</span>
                  </h1>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Highlights from your activity.</p>
                </header>
                <InsightsPanel />
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
