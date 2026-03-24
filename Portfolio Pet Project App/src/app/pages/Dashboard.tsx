import { useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Wallet,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  MoreHorizontal,
} from "lucide-react";
import { transactions, spendingTrend, categorySpending } from "../data/mockData";
import { motion } from "motion/react";

const fmt = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2 }).format(Math.abs(n));

const StatCard = ({
  label,
  value,
  change,
  positive,
  icon: Icon,
  gradient,
  delay,
}: {
  label: string;
  value: string;
  change: string;
  positive: boolean;
  icon: React.ElementType;
  gradient: string;
  delay: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.4 }}
    className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
  >
    <div className="flex items-start justify-between mb-4">
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${gradient}`}>
        <Icon size={20} className="text-white" />
      </div>
      <span
        className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold
        ${positive ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-500"}`}
      >
        {positive ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
        {change}
      </span>
    </div>
    <p className="text-slate-500 mb-1" style={{ fontSize: "13px" }}>{label}</p>
    <p className="text-slate-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "22px" }}>
      {value}
    </p>
  </motion.div>
);

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900 text-white px-4 py-3 rounded-xl shadow-xl border border-white/10">
        <p className="text-slate-300 mb-2" style={{ fontSize: "12px" }}>{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} className="flex items-center gap-2" style={{ fontSize: "13px", fontWeight: 600, color: p.color }}>
            <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
            {p.name}: {fmt(p.value)}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const PieTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900 text-white px-3 py-2 rounded-xl shadow-xl border border-white/10">
        <p style={{ fontSize: "13px", fontWeight: 600 }}>{payload[0].name}</p>
        <p style={{ fontSize: "13px", color: payload[0].payload.color }}>{fmt(payload[0].value)}</p>
      </div>
    );
  }
  return null;
};

export function Dashboard() {
  const [showAddModal, setShowAddModal] = useState(false);

  const totalBalance = 24562.80;
  const monthlyIncome = 7580;
  const monthlyExpenses = 2569.41;
  const savingsRate = 38;

  const recentTx = transactions.slice(0, 6);

  return (
    <div className="p-4 lg:p-8 space-y-6">
      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total Balance"
          value={fmt(totalBalance)}
          change="+4.2%"
          positive={true}
          icon={Wallet}
          gradient="bg-gradient-to-br from-indigo-500 to-indigo-600"
          delay={0}
        />
        <StatCard
          label="Monthly Income"
          value={fmt(monthlyIncome)}
          change="+12.5%"
          positive={true}
          icon={TrendingUp}
          gradient="bg-gradient-to-br from-emerald-500 to-emerald-600"
          delay={0.05}
        />
        <StatCard
          label="Monthly Expenses"
          value={fmt(monthlyExpenses)}
          change="-8.3%"
          positive={true}
          icon={DollarSign}
          gradient="bg-gradient-to-br from-amber-500 to-orange-500"
          delay={0.1}
        />
        <StatCard
          label="Savings Rate"
          value={`${savingsRate}%`}
          change="+5.1%"
          positive={true}
          icon={ArrowUpRight}
          gradient="bg-gradient-to-br from-violet-500 to-purple-600"
          delay={0.15}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Area Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="lg:col-span-2 bg-white rounded-2xl p-5 shadow-sm border border-slate-100"
        >
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-slate-800" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "15px" }}>
                Income vs Expenses
              </h3>
              <p className="text-slate-400" style={{ fontSize: "12px" }}>Last 6 months overview</p>
            </div>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5 text-slate-500" style={{ fontSize: "12px" }}>
                <span className="w-3 h-3 rounded-full bg-indigo-500" />Income
              </span>
              <span className="flex items-center gap-1.5 text-slate-500" style={{ fontSize: "12px" }}>
                <span className="w-3 h-3 rounded-full bg-amber-400" />Expenses
              </span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={spendingTrend}>
              <defs>
                <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="income" name="Income" stroke="#6366f1" strokeWidth={2.5} fill="url(#incomeGrad)" dot={{ fill: "#6366f1", r: 4 }} />
              <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#f59e0b" strokeWidth={2.5} fill="url(#expenseGrad)" dot={{ fill: "#f59e0b", r: 4 }} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Pie Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.4 }}
          className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100"
        >
          <div className="mb-4">
            <h3 className="text-slate-800" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "15px" }}>
              Spending Breakdown
            </h3>
            <p className="text-slate-400" style={{ fontSize: "12px" }}>March 2026</p>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie
                data={categorySpending}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={72}
                paddingAngle={3}
                dataKey="value"
              >
                {categorySpending.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<PieTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {categorySpending.slice(0, 4).map((c) => (
              <div key={c.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: c.color }} />
                  <span className="text-slate-600" style={{ fontSize: "12px" }}>{c.name}</span>
                </div>
                <span className="text-slate-700" style={{ fontSize: "12px", fontWeight: 600 }}>{fmt(c.value)}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Recent Transactions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.4 }}
        className="bg-white rounded-2xl shadow-sm border border-slate-100"
      >
        <div className="flex items-center justify-between p-5 border-b border-slate-50">
          <div>
            <h3 className="text-slate-800" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "15px" }}>
              Recent Transactions
            </h3>
            <p className="text-slate-400" style={{ fontSize: "12px" }}>Your latest activity</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl transition-colors shadow-md shadow-indigo-500/20"
            style={{ fontSize: "13px", fontWeight: 600 }}
          >
            <Plus size={15} />
            Add New
          </button>
        </div>
        <div className="divide-y divide-slate-50">
          {recentTx.map((tx, i) => (
            <motion.div
              key={tx.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.35 + i * 0.05 }}
              className="flex items-center justify-between px-5 py-3.5 hover:bg-slate-50/70 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-lg flex-shrink-0 group-hover:bg-slate-200 transition-colors">
                  {tx.icon}
                </div>
                <div>
                  <p className="text-slate-800" style={{ fontSize: "14px", fontWeight: 500 }}>{tx.title}</p>
                  <p className="text-slate-400" style={{ fontSize: "12px" }}>
                    {tx.category} · {new Date(tx.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`flex items-center gap-1 text-sm font-semibold ${tx.type === "income" ? "text-emerald-600" : "text-slate-700"}`}
                  style={{ fontSize: "14px", fontWeight: 600 }}
                >
                  {tx.type === "income" ? (
                    <ArrowUpRight size={14} className="text-emerald-500" />
                  ) : (
                    <ArrowDownRight size={14} className="text-red-400" />
                  )}
                  {tx.type === "income" ? "+" : "-"}{fmt(tx.amount)}
                </span>
                <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-200">
                  <MoreHorizontal size={15} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="p-4 border-t border-slate-50 text-center">
          <a
            href="/transactions"
            className="text-indigo-600 hover:text-indigo-700 transition-colors"
            style={{ fontSize: "13px", fontWeight: 600 }}
          >
            View all transactions →
          </a>
        </div>
      </motion.div>

      {/* Add Transaction Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6"
          >
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-slate-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "18px" }}>
                Add Transaction
              </h2>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-2 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                ✕
              </button>
            </div>
            <div className="space-y-4">
              <div className="flex gap-2">
                {["expense", "income"].map((t) => (
                  <button
                    key={t}
                    className={`flex-1 py-2 rounded-xl capitalize transition-colors ${t === "expense" ? "bg-red-50 text-red-600 border-2 border-red-200" : "bg-slate-50 text-slate-400 border-2 border-transparent"}`}
                    style={{ fontSize: "13px", fontWeight: 600 }}
                  >
                    {t}
                  </button>
                ))}
              </div>
              {[
                { label: "Title", placeholder: "e.g. Grocery shopping" },
                { label: "Amount", placeholder: "0.00" },
              ].map((f) => (
                <div key={f.label}>
                  <label className="block text-slate-600 mb-1.5" style={{ fontSize: "13px", fontWeight: 500 }}>{f.label}</label>
                  <input
                    type="text"
                    placeholder={f.placeholder}
                    className="w-full border border-slate-200 rounded-xl px-3 py-2.5 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-all text-slate-800"
                    style={{ fontSize: "14px" }}
                  />
                </div>
              ))}
              <div>
                <label className="block text-slate-600 mb-1.5" style={{ fontSize: "13px", fontWeight: 500 }}>Category</label>
                <select className="w-full border border-slate-200 rounded-xl px-3 py-2.5 outline-none focus:border-indigo-400 text-slate-800 bg-white" style={{ fontSize: "14px" }}>
                  <option>Food & Dining</option>
                  <option>Transport</option>
                  <option>Shopping</option>
                  <option>Entertainment</option>
                  <option>Housing</option>
                  <option>Healthcare</option>
                  <option>Utilities</option>
                </select>
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-2.5 border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 transition-colors"
                  style={{ fontSize: "14px", fontWeight: 500 }}
                >
                  Cancel
                </button>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-2.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-500/20"
                  style={{ fontSize: "14px", fontWeight: 600 }}
                >
                  Add Transaction
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
