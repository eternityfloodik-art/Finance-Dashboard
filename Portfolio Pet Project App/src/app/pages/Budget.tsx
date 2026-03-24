import { useState } from "react";
import { budgets, Budget as BudgetType } from "../data/mockData";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";
import { Plus, AlertCircle, CheckCircle, TrendingUp, Target } from "lucide-react";
import { motion } from "motion/react";

const fmt = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0 }).format(n);

const fmtFull = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2 }).format(n);

function BudgetCard({ budget, index }: { budget: BudgetType; index: number }) {
  const pct = Math.min((budget.spent / budget.limit) * 100, 100);
  const remaining = budget.limit - budget.spent;
  const overspent = budget.spent > budget.limit;
  const nearLimit = pct >= 80 && !overspent;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
      className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
            style={{ background: `${budget.color}18` }}
          >
            {budget.icon}
          </div>
          <div>
            <p className="text-slate-800" style={{ fontSize: "14px", fontWeight: 600 }}>{budget.category}</p>
            <p className="text-slate-400" style={{ fontSize: "12px" }}>Monthly budget</p>
          </div>
        </div>
        {overspent ? (
          <div className="flex items-center gap-1 px-2 py-1 bg-red-50 rounded-full">
            <AlertCircle size={11} className="text-red-500" />
            <span className="text-red-600" style={{ fontSize: "11px", fontWeight: 600 }}>Over budget</span>
          </div>
        ) : nearLimit ? (
          <div className="flex items-center gap-1 px-2 py-1 bg-amber-50 rounded-full">
            <AlertCircle size={11} className="text-amber-500" />
            <span className="text-amber-600" style={{ fontSize: "11px", fontWeight: 600 }}>Near limit</span>
          </div>
        ) : (
          <div className="flex items-center gap-1 px-2 py-1 bg-emerald-50 rounded-full">
            <CheckCircle size={11} className="text-emerald-500" />
            <span className="text-emerald-600" style={{ fontSize: "11px", fontWeight: 600 }}>On track</span>
          </div>
        )}
      </div>

      {/* Progress bar */}
      <div className="mb-3">
        <div className="flex justify-between mb-1.5">
          <span className="text-slate-500" style={{ fontSize: "12px" }}>Spent: <span className="text-slate-800 font-semibold">{fmtFull(budget.spent)}</span></span>
          <span className="text-slate-500" style={{ fontSize: "12px" }}>Limit: <span className="text-slate-800 font-semibold">{fmt(budget.limit)}</span></span>
        </div>
        <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ delay: index * 0.06 + 0.3, duration: 0.8, ease: "easeOut" }}
            className="h-full rounded-full"
            style={{
              background: overspent
                ? "linear-gradient(90deg, #ef4444, #dc2626)"
                : nearLimit
                ? "linear-gradient(90deg, #f59e0b, #d97706)"
                : `linear-gradient(90deg, ${budget.color}, ${budget.color}cc)`,
            }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div
          className={`text-sm font-semibold ${overspent ? "text-red-500" : "text-slate-600"}`}
          style={{ fontSize: "13px", fontWeight: 600 }}
        >
          {overspent ? `${fmtFull(Math.abs(remaining))} overspent` : `${fmtFull(remaining)} remaining`}
        </div>
        <div className="text-slate-400" style={{ fontSize: "12px" }}>
          {pct.toFixed(0)}%
        </div>
      </div>
    </motion.div>
  );
}

const PieTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900 text-white px-3 py-2 rounded-xl shadow-xl">
        <p style={{ fontSize: "12px", fontWeight: 600 }}>{payload[0].name}</p>
        <p style={{ fontSize: "12px", color: payload[0].payload.color }}>{fmt(payload[0].value)}</p>
      </div>
    );
  }
  return null;
};

const BarTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900 text-white px-3 py-2 rounded-xl shadow-xl">
        <p className="text-slate-300 mb-1" style={{ fontSize: "11px" }}>{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} style={{ fontSize: "12px", fontWeight: 600, color: p.fill }}>
            {p.name}: {fmt(p.value)}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export function Budget() {
  const [showModal, setShowModal] = useState(false);
  const totalBudget = budgets.reduce((s, b) => s + b.limit, 0);
  const totalSpent = budgets.reduce((s, b) => s + b.spent, 0);
  const overBudgetCount = budgets.filter((b) => b.spent > b.limit).length;
  const utilization = (totalSpent / totalBudget) * 100;

  const barData = budgets.map((b) => ({
    name: b.category.split(" ")[0],
    Budget: b.limit,
    Spent: b.spent,
    color: b.color,
  }));

  return (
    <div className="p-4 lg:p-8 space-y-6">
      {/* Header stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Budget", value: fmt(totalBudget), icon: "💰", color: "bg-indigo-50 text-indigo-600" },
          { label: "Total Spent", value: fmt(totalSpent), icon: "📊", color: "bg-amber-50 text-amber-600" },
          { label: "Remaining", value: fmt(totalBudget - totalSpent), icon: "✅", color: "bg-emerald-50 text-emerald-600" },
          { label: "Over Budget", value: `${overBudgetCount} ${overBudgetCount === 1 ? "category" : "categories"}`, icon: "⚠️", color: "bg-red-50 text-red-600" },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100"
          >
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-base mb-3 ${s.color}`}>{s.icon}</div>
            <p className="text-slate-500 mb-0.5" style={{ fontSize: "12px" }}>{s.label}</p>
            <p className="text-slate-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "18px" }}>{s.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Bar Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 bg-white rounded-2xl p-5 shadow-sm border border-slate-100"
        >
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-slate-800" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "15px" }}>
                Budget vs Spending
              </h3>
              <p className="text-slate-400" style={{ fontSize: "12px" }}>Category comparison for March 2026</p>
            </div>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5 text-slate-500" style={{ fontSize: "12px" }}>
                <span className="w-3 h-3 rounded-full bg-slate-200" />Budget
              </span>
              <span className="flex items-center gap-1.5 text-slate-500" style={{ fontSize: "12px" }}>
                <span className="w-3 h-3 rounded-full bg-indigo-500" />Spent
              </span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={barData} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v}`} />
              <Tooltip content={<BarTooltip />} />
              <Bar dataKey="Budget" fill="#e2e8f0" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Spent" radius={[4, 4, 0, 0]}>
                {barData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Pie + utilization */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex flex-col"
        >
          <h3 className="text-slate-800 mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "15px" }}>
            Spending Distribution
          </h3>
          <p className="text-slate-400 mb-3" style={{ fontSize: "12px" }}>By category</p>
          <ResponsiveContainer width="100%" height={150}>
            <PieChart>
              <Pie data={budgets} cx="50%" cy="50%" outerRadius={65} innerRadius={40} dataKey="spent" paddingAngle={2}>
                {budgets.map((b) => <Cell key={b.id} fill={b.color} />)}
              </Pie>
              <Tooltip content={<PieTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          {/* Overall utilization */}
          <div className="mt-auto pt-3 border-t border-slate-50">
            <div className="flex justify-between mb-2">
              <span className="text-slate-600" style={{ fontSize: "13px", fontWeight: 500 }}>Overall Utilization</span>
              <span className="text-slate-800" style={{ fontSize: "13px", fontWeight: 700 }}>{utilization.toFixed(0)}%</span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${utilization}%` }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="h-full rounded-full"
                style={{ background: utilization > 90 ? "#ef4444" : utilization > 75 ? "#f59e0b" : "#10b981" }}
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Budget Cards Grid */}
      <div className="flex items-center justify-between">
        <h2 className="text-slate-800" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "16px" }}>
          Category Budgets
        </h2>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-xl hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-500/20"
          style={{ fontSize: "13px", fontWeight: 600 }}
        >
          <Plus size={15} />
          Add Budget
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {budgets.map((b, i) => <BudgetCard key={b.id} budget={b} index={i} />)}
      </div>

      {/* Add Budget Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6"
          >
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-slate-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "18px" }}>
                New Budget Category
              </h2>
              <button onClick={() => setShowModal(false)} className="p-2 rounded-lg text-slate-400 hover:bg-slate-100">✕</button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-slate-600 mb-1.5" style={{ fontSize: "13px", fontWeight: 500 }}>Category</label>
                <select className="w-full border border-slate-200 rounded-xl px-3 py-2.5 outline-none focus:border-indigo-400 text-slate-800 bg-white" style={{ fontSize: "14px" }}>
                  <option>Select category...</option>
                  <option>Housing</option>
                  <option>Food & Dining</option>
                  <option>Transport</option>
                  <option>Entertainment</option>
                  <option>Shopping</option>
                </select>
              </div>
              <div>
                <label className="block text-slate-600 mb-1.5" style={{ fontSize: "13px", fontWeight: 500 }}>Monthly Limit ($)</label>
                <input type="number" placeholder="0.00" className="w-full border border-slate-200 rounded-xl px-3 py-2.5 outline-none focus:border-indigo-400 text-slate-800" style={{ fontSize: "14px" }} />
              </div>
              <div className="flex gap-3 pt-2">
                <button onClick={() => setShowModal(false)} className="flex-1 py-2.5 border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 transition-colors" style={{ fontSize: "14px", fontWeight: 500 }}>Cancel</button>
                <button onClick={() => setShowModal(false)} className="flex-1 py-2.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-500/20" style={{ fontSize: "14px", fontWeight: 600 }}>Create Budget</button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}