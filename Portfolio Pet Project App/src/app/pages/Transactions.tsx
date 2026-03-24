import { useState, useMemo } from "react";
import { Search, Filter, ArrowUpRight, ArrowDownRight, ChevronDown, Download } from "lucide-react";
import { transactions, Transaction, Category } from "../data/mockData";
import { motion, AnimatePresence } from "motion/react";

const fmt = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2 }).format(Math.abs(n));

const CATEGORIES: Category[] = [
  "Housing", "Food & Dining", "Transport", "Entertainment",
  "Shopping", "Healthcare", "Utilities", "Income", "Freelance", "Investment"
];

const categoryColors: Record<string, string> = {
  Housing: "bg-indigo-100 text-indigo-700",
  "Food & Dining": "bg-amber-100 text-amber-700",
  Transport: "bg-emerald-100 text-emerald-700",
  Entertainment: "bg-pink-100 text-pink-700",
  Shopping: "bg-blue-100 text-blue-700",
  Healthcare: "bg-teal-100 text-teal-700",
  Utilities: "bg-violet-100 text-violet-700",
  Income: "bg-green-100 text-green-700",
  Freelance: "bg-cyan-100 text-cyan-700",
  Investment: "bg-orange-100 text-orange-700",
};

export function Transactions() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedType, setSelectedType] = useState<string>("All");
  const [sortBy, setSortBy] = useState<"date" | "amount">("date");

  const filtered = useMemo(() => {
    return transactions
      .filter((tx) => {
        const matchSearch = tx.title.toLowerCase().includes(search.toLowerCase()) ||
          tx.category.toLowerCase().includes(search.toLowerCase());
        const matchCat = selectedCategory === "All" || tx.category === selectedCategory;
        const matchType = selectedType === "All" || tx.type === selectedType;
        return matchSearch && matchCat && matchType;
      })
      .sort((a, b) => {
        if (sortBy === "date") return new Date(b.date).getTime() - new Date(a.date).getTime();
        return Math.abs(b.amount) - Math.abs(a.amount);
      });
  }, [search, selectedCategory, selectedType, sortBy]);

  const totalIncome = filtered.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const totalExpenses = filtered.filter((t) => t.type === "expense").reduce((s, t) => s + Math.abs(t.amount), 0);

  return (
    <div className="p-4 lg:p-8 space-y-5">
      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total Income", value: fmt(totalIncome), color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-100" },
          { label: "Total Expenses", value: fmt(totalExpenses), color: "text-red-500", bg: "bg-red-50", border: "border-red-100" },
          { label: "Net Flow", value: fmt(totalIncome - totalExpenses), color: totalIncome > totalExpenses ? "text-emerald-600" : "text-red-500", bg: totalIncome > totalExpenses ? "bg-emerald-50" : "bg-red-50", border: totalIncome > totalExpenses ? "border-emerald-100" : "border-red-100" },
        ].map((s) => (
          <div key={s.label} className={`${s.bg} border ${s.border} rounded-2xl p-4`}>
            <p className="text-slate-500 mb-1" style={{ fontSize: "12px" }}>{s.label}</p>
            <p className={`${s.color}`} style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "18px" }}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
        <div className="flex flex-wrap items-center gap-3">
          {/* Search */}
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 flex-1 min-w-48">
            <Search size={15} className="text-slate-400 flex-shrink-0" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              type="text"
              placeholder="Search transactions..."
              className="bg-transparent outline-none text-slate-700 w-full placeholder-slate-400"
              style={{ fontSize: "13px" }}
            />
          </div>

          {/* Category Filter */}
          <div className="relative">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="appearance-none bg-slate-50 border border-slate-200 rounded-xl pl-3 pr-8 py-2 outline-none text-slate-700 cursor-pointer hover:border-indigo-300 transition-colors"
              style={{ fontSize: "13px" }}
            >
              <option value="All">All Categories</option>
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>

          {/* Type Filter */}
          <div className="flex bg-slate-100 rounded-xl p-1">
            {["All", "income", "expense"].map((t) => (
              <button
                key={t}
                onClick={() => setSelectedType(t)}
                className={`px-3 py-1.5 rounded-lg capitalize transition-all ${selectedType === t ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
                style={{ fontSize: "12px", fontWeight: selectedType === t ? 600 : 400 }}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Sort */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "date" | "amount")}
              className="appearance-none bg-slate-50 border border-slate-200 rounded-xl pl-3 pr-8 py-2 outline-none text-slate-700 cursor-pointer hover:border-indigo-300 transition-colors"
              style={{ fontSize: "13px" }}
            >
              <option value="date">Sort by Date</option>
              <option value="amount">Sort by Amount</option>
            </select>
            <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>

          <button className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-xl hover:bg-indigo-700 transition-colors shadow-sm ml-auto"
            style={{ fontSize: "13px", fontWeight: 600 }}>
            <Download size={14} />
            Export
          </button>
        </div>
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between">
        <p className="text-slate-500" style={{ fontSize: "13px" }}>
          Showing <span className="text-slate-800 font-semibold">{filtered.length}</span> transactions
        </p>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-emerald-600" style={{ fontSize: "12px", fontWeight: 500 }}>
            <ArrowUpRight size={13} />
            {fmt(totalIncome)} in
          </span>
          <span className="flex items-center gap-1.5 text-red-500" style={{ fontSize: "12px", fontWeight: 500 }}>
            <ArrowDownRight size={13} />
            {fmt(totalExpenses)} out
          </span>
        </div>
      </div>

      {/* Transaction List */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        {filtered.length === 0 ? (
          <div className="py-16 text-center">
            <div className="text-4xl mb-3">🔍</div>
            <p className="text-slate-500" style={{ fontSize: "14px" }}>No transactions found</p>
            <p className="text-slate-400" style={{ fontSize: "12px" }}>Try adjusting your search or filters</p>
          </div>
        ) : (
          <AnimatePresence>
            {filtered.map((tx, i) => (
              <motion.div
                key={tx.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.02 }}
                className="flex items-center justify-between px-5 py-4 border-b border-slate-50 last:border-0 hover:bg-slate-50/70 transition-colors group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-lg flex-shrink-0 group-hover:bg-slate-200 transition-colors">
                    {tx.icon}
                  </div>
                  <div>
                    <p className="text-slate-800" style={{ fontSize: "14px", fontWeight: 500 }}>{tx.title}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-medium ${categoryColors[tx.category] || "bg-slate-100 text-slate-600"}`}
                        style={{ fontSize: "11px" }}
                      >
                        {tx.category}
                      </span>
                      <span className="text-slate-400" style={{ fontSize: "12px" }}>
                        {new Date(tx.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                      </span>
                    </div>
                  </div>
                </div>
                <div className={`flex items-center gap-1.5 ${tx.type === "income" ? "text-emerald-600" : "text-slate-800"}`}
                  style={{ fontSize: "15px", fontWeight: 600 }}>
                  {tx.type === "income" ? (
                    <ArrowUpRight size={16} className="text-emerald-500" />
                  ) : (
                    <ArrowDownRight size={16} className="text-red-400" />
                  )}
                  {tx.type === "income" ? "+" : "-"}{fmt(tx.amount)}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
