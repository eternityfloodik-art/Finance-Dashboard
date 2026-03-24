import { NavLink, Outlet, useLocation } from "react-router";
import { useState } from "react";
import {
  LayoutDashboard,
  ArrowLeftRight,
  PieChart,
  Target,
  Settings,
  Bell,
  Search,
  ChevronLeft,
  Wallet,
  TrendingUp,
  Menu,
  X,
} from "lucide-react";
import { AVATAR_URL } from "../data/mockData";

const navItems = [
  { path: "/", label: "Dashboard", icon: LayoutDashboard },
  { path: "/transactions", label: "Transactions", icon: ArrowLeftRight },
  { path: "/budget", label: "Budget", icon: PieChart },
  { path: "/goals", label: "Goals", icon: Target },
];

export function Layout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const pageTitle = () => {
    const path = location.pathname;
    if (path === "/") return "Dashboard";
    if (path === "/transactions") return "Transactions";
    if (path === "/budget") return "Budget";
    if (path === "/goals") return "Goals";
    if (path === "/settings") return "Settings";
    return "Finova";
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:relative z-30 h-full flex flex-col
          bg-slate-900 text-white transition-all duration-300 ease-in-out
          ${collapsed ? "w-20" : "w-64"}
          ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        {/* Logo */}
        <div className={`flex items-center gap-3 px-5 py-6 border-b border-white/10 ${collapsed ? "justify-center px-0" : ""}`}>
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center flex-shrink-0 shadow-lg">
            <Wallet size={18} className="text-white" />
          </div>
          {!collapsed && (
            <div>
              <span className="text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "18px" }}>
                Finova
              </span>
              <p className="text-slate-400 mt-0" style={{ fontSize: "11px" }}>Personal Finance</p>
            </div>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map(({ path, label, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/"}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group
                ${isActive
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/30"
                  : "text-slate-400 hover:bg-white/10 hover:text-white"
                }
                ${collapsed ? "justify-center" : ""}
              `}
            >
              <Icon size={20} className="flex-shrink-0" />
              {!collapsed && <span style={{ fontWeight: 500, fontSize: "14px" }}>{label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Portfolio badge */}
        {!collapsed && (
          <div className="mx-3 mb-4 p-3 rounded-xl bg-gradient-to-br from-indigo-600/30 to-purple-600/20 border border-indigo-500/20">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp size={14} className="text-indigo-400" />
              <span className="text-indigo-300" style={{ fontSize: "12px", fontWeight: 600 }}>Pro Tip</span>
            </div>
            <p className="text-slate-300" style={{ fontSize: "11px", lineHeight: "1.5" }}>
              You're saving 38% of your income this month! 🎉
            </p>
          </div>
        )}

        {/* Settings + Collapse */}
        <div className="px-3 pb-4 space-y-1 border-t border-white/10 pt-3">
          <NavLink
            to="/settings"
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200
              ${isActive ? "bg-indigo-600 text-white" : "text-slate-400 hover:bg-white/10 hover:text-white"}
              ${collapsed ? "justify-center" : ""}
            `}
          >
            <Settings size={20} />
            {!collapsed && <span style={{ fontWeight: 500, fontSize: "14px" }}>Settings</span>}
          </NavLink>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-slate-400 hover:bg-white/10 hover:text-white transition-all duration-200"
            style={{ justifyContent: collapsed ? "center" : "flex-start" }}
          >
            <ChevronLeft size={20} className={`transition-transform duration-300 ${collapsed ? "rotate-180" : ""}`} />
            {!collapsed && <span style={{ fontWeight: 500, fontSize: "14px" }}>Collapse</span>}
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        {/* Top Header */}
        <header className="bg-white border-b border-slate-100 px-4 lg:px-8 py-4 flex items-center justify-between flex-shrink-0 shadow-sm">
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden p-2 rounded-lg text-slate-500 hover:bg-slate-100"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={20} />
            </button>
            <div>
              <h1 className="text-slate-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "20px", lineHeight: "1.3" }}>
                {pageTitle()}
              </h1>
              <p className="text-slate-500" style={{ fontSize: "13px" }}>
                {new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="hidden sm:flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 w-52">
              <Search size={15} className="text-slate-400 flex-shrink-0" />
              <input
                type="text"
                placeholder="Search..."
                className="bg-transparent outline-none text-slate-700 w-full placeholder-slate-400"
                style={{ fontSize: "13px" }}
              />
            </div>
            {/* Bell */}
            <button className="relative p-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-500 hover:bg-slate-100 transition-colors">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500" />
            </button>
            {/* Avatar */}
            <div className="flex items-center gap-2.5 cursor-pointer group">
              <img
                src={AVATAR_URL}
                alt="User"
                className="w-9 h-9 rounded-full object-cover ring-2 ring-indigo-500/30 group-hover:ring-indigo-500/60 transition-all"
              />
              <div className="hidden sm:block">
                <p className="text-slate-800" style={{ fontSize: "13px", fontWeight: 600 }}>Sophia Chen</p>
                <p className="text-slate-400" style={{ fontSize: "11px" }}>Free Plan</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
