# Finance Dashboard UI

A React + Vite frontend for tracking personal finance: dashboard charts, transactions, role-based UI, and insights. Built as a self-contained SPA using **mock/static data** with optional **localStorage** persistence.

## Quick start

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (typically `http://localhost:5173`).  
**Do not** open `index.html` directly from the file system; Vite is required to bundle styles and scripts.

### Production build

```bash
npm run build
npm run preview
```

## Tech stack

- **React 19** — UI
- **Vite 8** — Dev server and build
- **Tailwind CSS** — Styling
- **Zustand** — State (transactions, filters, role)
- **Recharts** — Balance trend (line) and spending by category (pie)

## Features (assignment mapping)

| Requirement | Implementation |
|-------------|------------------|
| **Dashboard** — balance, income, expenses | Summary cards on the main dashboard |
| **Time-based chart** | Balance trend (line chart over transaction dates) |
| **Categorical chart** | Spending by category (donut/pie) |
| **Transactions** — date, amount, category, type | Table with optional note column |
| **Filter / search / sort** | Search, type filter, date range, sort by date or amount, **group by** category/date/type |
| **Role-based UI** | **Viewer**: view-only. **Admin**: add, **edit**, delete transactions (role dropdown in header) |
| **Insights** | Top spending category, monthly expense comparison (this month vs prior month), month net, all-time totals |
| **State management** | Single Zustand store: `transactions`, `filters`, `role`; theme in a small theme store |
| **Responsive layout** | Sidebar on desktop, tab bar on small screens |
| **Empty states** | Charts, table, and insights show friendly copy when there is no data |

### Optional enhancements included

- **Dark mode** — Toggle in header; preference stored in `localStorage`
- **Persistence** — Transactions saved under `finance_transactions`
- **Export** — Download filtered transactions as **CSV** or **JSON**
- **Animations** — Page fade-in, staggered summary cards, subtle table row entrance

## Project structure

```
src/
  App.jsx                 # Routes by page (dashboard / transactions / insights)
  main.jsx
  index.css               # Tailwind + shared utilities
  layout-fallback.css     # Minimal layout resilience
  store/
    useFinanceStore.js    # Transactions, filters, role, CRUD + localStorage
    useThemeStore.js      # Dark/light theme
  components/
    Dashboard/            # Summary cards, charts
    Transactions/         # Table, form (add/edit)
    Insights/             # Insight cards
    UI/                   # Topbar, sidebar, role switcher, theme toggle
  utils/
    exportData.js         # CSV/JSON download helpers
```

## Assumptions

- Currency shown as **₹** (Indian Rupee); data is entirely client-side mock/demo.
- “Monthly comparison” uses the **current calendar month** vs the **immediately previous calendar month** from each transaction’s `date` field (`YYYY-MM-DD`).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with HMR |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Serve production build locally |
| `npm run lint` | Run ESLint |

---

Finance Dashboard UI — submission demo project.
