import { useState } from "react";
import { goals, Goal as GoalType } from "../data/mockData";
import { Plus, Calendar, TrendingUp, Target, CheckCircle, Clock } from "lucide-react";
import { motion } from "motion/react";
import { RadialBarChart, RadialBar, ResponsiveContainer, Tooltip } from "recharts";

const fmt = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0 }).format(n);

function daysLeft(deadline: string) {
  const today = new Date();
  const end = new Date(deadline);
  const diff = Math.ceil((end.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  return diff;
}

function monthsLeft(deadline: string) {
  const today = new Date();
  const end = new Date(deadline);
  const months = (end.getFullYear() - today.getFullYear()) * 12 + (end.getMonth() - today.getMonth());
  return Math.max(0, months);
}

function GoalCard({ goal, index }: { goal: GoalType; index: number }) {
  const [showContribute, setShowContribute] = useState(false);
  const pct = Math.min((goal.current / goal.target) * 100, 100);
  const remaining = goal.target - goal.current;
  const days = daysLeft(goal.deadline);
  const months = monthsLeft(goal.deadline);
  const achieved = goal.current >= goal.target;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-lg transition-shadow group"
    >
      {/* Image or gradient header */}
      <div className="relative h-36 overflow-hidden">
        {goal.image ? (
          <img src={goal.image} alt={goal.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <div className="w-full h-full" style={{ background: `linear-gradient(135deg, ${goal.color}33, ${goal.color}66)` }}>
            <div className="absolute inset-0 flex items-center justify-center">
              <Target size={48} style={{ color: goal.color, opacity: 0.6 }} />
            </div>
          </div>
        )}
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        {/* Achieved badge */}
        {achieved && (
          <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-emerald-500 text-white px-3 py-1.5 rounded-full shadow-lg">
            <CheckCircle size={13} />
            <span style={{ fontSize: "11px", fontWeight: 700 }}>Achieved!</span>
          </div>
        )}
        {/* Deadline pill */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-black/50 backdrop-blur-sm text-white px-2.5 py-1.5 rounded-full">
          <Clock size={11} />
          <span style={{ fontSize: "11px", fontWeight: 500 }}>
            {days <= 0 ? "Deadline passed" : `${days} days left`}
          </span>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="text-slate-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "16px" }}>
              {goal.title}
            </h3>
            <p className="text-slate-400" style={{ fontSize: "12px" }}>{goal.description}</p>
          </div>
          <div className="text-right flex-shrink-0 ml-3">
            <p className="text-slate-800" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "15px" }}>
              {fmt(goal.current)}
            </p>
            <p className="text-slate-400" style={{ fontSize: "11px" }}>of {fmt(goal.target)}</p>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mb-4">
          <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ delay: index * 0.08 + 0.3, duration: 1, ease: "easeOut" }}
              className="h-full rounded-full"
              style={{ background: achieved ? "#10b981" : `linear-gradient(90deg, ${goal.color}, ${goal.color}cc)` }}
            />
          </div>
          <div className="flex justify-between mt-1.5">
            <span className="text-slate-400" style={{ fontSize: "11px" }}>{pct.toFixed(1)}% complete</span>
            <span className="text-slate-500" style={{ fontSize: "11px", fontWeight: 500 }}>{fmt(remaining)} to go</span>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-slate-50 rounded-xl p-3">
            <div className="flex items-center gap-1.5 mb-1">
              <TrendingUp size={12} className="text-slate-400" />
              <span className="text-slate-500" style={{ fontSize: "11px" }}>Monthly savings</span>
            </div>
            <p className="text-slate-800" style={{ fontSize: "14px", fontWeight: 600 }}>
              {fmt(goal.monthlyContribution)}
            </p>
          </div>
          <div className="bg-slate-50 rounded-xl p-3">
            <div className="flex items-center gap-1.5 mb-1">
              <Calendar size={12} className="text-slate-400" />
              <span className="text-slate-500" style={{ fontSize: "11px" }}>Time remaining</span>
            </div>
            <p className="text-slate-800" style={{ fontSize: "14px", fontWeight: 600 }}>
              {months} months
            </p>
          </div>
        </div>

        {/* Contribute button */}
        {!showContribute ? (
          <button
            onClick={() => setShowContribute(true)}
            className="w-full py-2.5 rounded-xl transition-all duration-200 text-white shadow-md"
            style={{ background: achieved ? "#10b981" : goal.color, fontSize: "13px", fontWeight: 600 }}
          >
            {achieved ? "Goal Complete 🎉" : "+ Add Contribution"}
          </button>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex gap-2"
          >
            <input
              type="number"
              placeholder="Amount..."
              className="flex-1 border border-slate-200 rounded-xl px-3 py-2 outline-none focus:border-indigo-400 text-slate-800"
              style={{ fontSize: "13px" }}
            />
            <button
              onClick={() => setShowContribute(false)}
              className="px-4 py-2 rounded-xl text-white transition-colors"
              style={{ background: goal.color, fontSize: "13px", fontWeight: 600 }}
            >
              Save
            </button>
            <button
              onClick={() => setShowContribute(false)}
              className="px-3 py-2 rounded-xl bg-slate-100 text-slate-500 hover:bg-slate-200 transition-colors"
              style={{ fontSize: "13px" }}
            >
              ✕
            </button>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

export function Goals() {
  const [showModal, setShowModal] = useState(false);

  const totalSaved = goals.reduce((s, g) => s + g.current, 0);
  const totalTarget = goals.reduce((s, g) => s + g.target, 0);
  const totalMonthly = goals.reduce((s, g) => s + g.monthlyContribution, 0);
  const achievedCount = goals.filter((g) => g.current >= g.target).length;

  const radialData = goals.map((g) => ({
    name: g.title,
    value: Math.min((g.current / g.target) * 100, 100),
    fill: g.color,
  }));

  return (
    <div className="p-4 lg:p-8 space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Saved", value: fmt(totalSaved), emoji: "💰", color: "from-indigo-500 to-indigo-600" },
          { label: "Total Target", value: fmt(totalTarget), emoji: "🎯", color: "from-violet-500 to-purple-600" },
          { label: "Monthly Contribution", value: fmt(totalMonthly), emoji: "📅", color: "from-emerald-500 to-emerald-600" },
          { label: "Goals Achieved", value: `${achievedCount} / ${goals.length}`, emoji: "🏆", color: "from-amber-500 to-orange-500" },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100"
          >
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center mb-3 text-lg shadow-md`}>
              {s.emoji}
            </div>
            <p className="text-slate-500 mb-1" style={{ fontSize: "12px" }}>{s.label}</p>
            <p className="text-slate-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "20px" }}>{s.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Overall progress visualization */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100"
      >
        <div className="flex flex-col lg:flex-row items-center gap-6">
          <div className="flex-shrink-0">
            <h3 className="text-slate-800 text-center mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "15px" }}>
              Goals Progress Overview
            </h3>
            <ResponsiveContainer width={220} height={180}>
              <RadialBarChart cx="50%" cy="50%" innerRadius={25} outerRadius={85} data={radialData} startAngle={90} endAngle={-270}>
                <RadialBar dataKey="value" cornerRadius={6} background={{ fill: "#f8fafc" }} />
                <Tooltip
                  content={({ active, payload }) => active && payload?.length ? (
                    <div className="bg-slate-900 text-white px-3 py-2 rounded-xl shadow-xl">
                      <p style={{ fontSize: "12px", fontWeight: 600 }}>{payload[0].payload.name}</p>
                      <p style={{ fontSize: "12px", color: payload[0].payload.fill }}>{payload[0].value?.toFixed(1)}%</p>
                    </div>
                  ) : null}
                />
              </RadialBarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex-1 grid grid-cols-2 gap-3">
            {goals.map((g) => {
              const pct = Math.min((g.current / g.target) * 100, 100);
              return (
                <div key={g.id} className="bg-slate-50 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-slate-700" style={{ fontSize: "13px", fontWeight: 600 }}>{g.title}</span>
                    <span style={{ fontSize: "12px", fontWeight: 700, color: g.color }}>{pct.toFixed(0)}%</span>
                  </div>
                  <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${pct}%`, background: g.color }}
                    />
                  </div>
                  <p className="text-slate-400 mt-1.5" style={{ fontSize: "11px" }}>
                    {fmt(g.current)} of {fmt(g.target)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Goal Cards */}
      <div className="flex items-center justify-between">
        <h2 className="text-slate-800" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "16px" }}>
          Your Goals
        </h2>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-xl hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-500/20"
          style={{ fontSize: "13px", fontWeight: 600 }}
        >
          <Plus size={15} />
          New Goal
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {goals.map((goal, i) => <GoalCard key={goal.id} goal={goal} index={i} />)}
      </div>

      {/* New Goal Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6"
          >
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-slate-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "18px" }}>
                Create New Goal
              </h2>
              <button onClick={() => setShowModal(false)} className="p-2 rounded-lg text-slate-400 hover:bg-slate-100">✕</button>
            </div>
            <div className="space-y-4">
              {[
                { label: "Goal Title", placeholder: "e.g. Dream Vacation" },
                { label: "Description", placeholder: "What are you saving for?" },
                { label: "Target Amount ($)", placeholder: "0.00" },
                { label: "Monthly Contribution ($)", placeholder: "0.00" },
              ].map((f) => (
                <div key={f.label}>
                  <label className="block text-slate-600 mb-1.5" style={{ fontSize: "13px", fontWeight: 500 }}>{f.label}</label>
                  <input
                    type="text"
                    placeholder={f.placeholder}
                    className="w-full border border-slate-200 rounded-xl px-3 py-2.5 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 text-slate-800"
                    style={{ fontSize: "14px" }}
                  />
                </div>
              ))}
              <div>
                <label className="block text-slate-600 mb-1.5" style={{ fontSize: "13px", fontWeight: 500 }}>Deadline</label>
                <input
                  type="date"
                  className="w-full border border-slate-200 rounded-xl px-3 py-2.5 outline-none focus:border-indigo-400 text-slate-800"
                  style={{ fontSize: "14px" }}
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button onClick={() => setShowModal(false)} className="flex-1 py-2.5 border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 transition-colors" style={{ fontSize: "14px", fontWeight: 500 }}>Cancel</button>
                <button onClick={() => setShowModal(false)} className="flex-1 py-2.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-500/20" style={{ fontSize: "14px", fontWeight: 600 }}>Create Goal</button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}