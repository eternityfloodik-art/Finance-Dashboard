import { useState } from "react";
import { motion } from "motion/react";
import { Bell, Shield, CreditCard, Globe, Moon, Smartphone, ChevronRight, Check } from "lucide-react";
import { AVATAR_URL } from "../data/mockData";

const currencies = ["USD ($)", "EUR (€)", "GBP (£)", "JPY (¥)", "CAD (CA$)"];

function ToggleSwitch({ enabled, onChange }: { enabled: boolean; onChange: () => void }) {
  return (
    <button
      onClick={onChange}
      className={`relative inline-flex w-11 h-6 rounded-full transition-all duration-300 ${enabled ? "bg-indigo-600" : "bg-slate-200"}`}
    >
      <span
        className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm transition-all duration-300 ${enabled ? "left-6" : "left-1"}`}
      />
    </button>
  );
}

function SettingRow({ icon: Icon, iconBg, label, description, children }: {
  icon: React.ElementType;
  iconBg: string;
  label: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between py-4 border-b border-slate-50 last:border-0">
      <div className="flex items-center gap-3">
        <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${iconBg}`}>
          <Icon size={16} className="text-white" />
        </div>
        <div>
          <p className="text-slate-800" style={{ fontSize: "14px", fontWeight: 500 }}>{label}</p>
          <p className="text-slate-400" style={{ fontSize: "12px" }}>{description}</p>
        </div>
      </div>
      {children}
    </div>
  );
}

export function Settings() {
  const [toggles, setToggles] = useState({
    pushNotifications: true,
    emailAlerts: true,
    budgetWarnings: true,
    twoFactor: false,
    biometrics: true,
    darkMode: false,
  });

  const [currency, setCurrency] = useState("USD ($)");
  const [saved, setSaved] = useState(false);

  const toggle = (key: keyof typeof toggles) => {
    setToggles((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="p-4 lg:p-8 max-w-2xl">
      <div className="space-y-5">
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100"
        >
          <h3 className="text-slate-800 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "15px" }}>
            Profile
          </h3>
          <div className="flex items-center gap-4">
            <div className="relative">
              <img src={AVATAR_URL} alt="User" className="w-16 h-16 rounded-2xl object-cover shadow-md" />
              <button className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-indigo-600 flex items-center justify-center text-white text-xs shadow-md hover:bg-indigo-700 transition-colors">
                +
              </button>
            </div>
            <div className="flex-1">
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "First Name", value: "Sophia" },
                  { label: "Last Name", value: "Chen" },
                  { label: "Email", value: "sophia@finova.app" },
                  { label: "Phone", value: "+1 (555) 0192" },
                ].map((f) => (
                  <div key={f.label}>
                    <label className="block text-slate-500 mb-1" style={{ fontSize: "11px", fontWeight: 500 }}>{f.label}</label>
                    <input
                      defaultValue={f.value}
                      className="w-full border border-slate-200 rounded-xl px-3 py-2 outline-none focus:border-indigo-400 text-slate-800"
                      style={{ fontSize: "13px" }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Notifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100"
        >
          <h3 className="text-slate-800 mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "15px" }}>
            Notifications
          </h3>
          <SettingRow icon={Bell} iconBg="bg-indigo-500" label="Push Notifications" description="Get alerts on your device">
            <ToggleSwitch enabled={toggles.pushNotifications} onChange={() => toggle("pushNotifications")} />
          </SettingRow>
          <SettingRow icon={Globe} iconBg="bg-blue-500" label="Email Alerts" description="Receive weekly summaries">
            <ToggleSwitch enabled={toggles.emailAlerts} onChange={() => toggle("emailAlerts")} />
          </SettingRow>
          <SettingRow icon={Bell} iconBg="bg-amber-500" label="Budget Warnings" description="Alert when near spending limit">
            <ToggleSwitch enabled={toggles.budgetWarnings} onChange={() => toggle("budgetWarnings")} />
          </SettingRow>
        </motion.div>

        {/* Security */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100"
        >
          <h3 className="text-slate-800 mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "15px" }}>
            Security
          </h3>
          <SettingRow icon={Shield} iconBg="bg-emerald-500" label="Two-Factor Auth" description="Extra security for your account">
            <ToggleSwitch enabled={toggles.twoFactor} onChange={() => toggle("twoFactor")} />
          </SettingRow>
          <SettingRow icon={Smartphone} iconBg="bg-violet-500" label="Biometric Login" description="Use fingerprint or Face ID">
            <ToggleSwitch enabled={toggles.biometrics} onChange={() => toggle("biometrics")} />
          </SettingRow>
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-rose-500 flex items-center justify-center">
                <Shield size={16} className="text-white" />
              </div>
              <div>
                <p className="text-slate-800" style={{ fontSize: "14px", fontWeight: 500 }}>Change Password</p>
                <p className="text-slate-400" style={{ fontSize: "12px" }}>Last changed 30 days ago</p>
              </div>
            </div>
            <button className="flex items-center gap-1 text-indigo-600 hover:text-indigo-700 transition-colors" style={{ fontSize: "13px", fontWeight: 500 }}>
              Update <ChevronRight size={14} />
            </button>
          </div>
        </motion.div>

        {/* Preferences */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100"
        >
          <h3 className="text-slate-800 mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "15px" }}>
            Preferences
          </h3>
          <SettingRow icon={Moon} iconBg="bg-slate-700" label="Dark Mode" description="Switch to dark theme">
            <ToggleSwitch enabled={toggles.darkMode} onChange={() => toggle("darkMode")} />
          </SettingRow>
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-teal-500 flex items-center justify-center">
                <CreditCard size={16} className="text-white" />
              </div>
              <div>
                <p className="text-slate-800" style={{ fontSize: "14px", fontWeight: 500 }}>Currency</p>
                <p className="text-slate-400" style={{ fontSize: "12px" }}>Select your preferred currency</p>
              </div>
            </div>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="border border-slate-200 rounded-xl px-3 py-1.5 outline-none focus:border-indigo-400 text-slate-700 bg-white"
              style={{ fontSize: "13px" }}
            >
              {currencies.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
        </motion.div>

        {/* Plan */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl p-5 shadow-lg shadow-indigo-500/20 text-white"
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 bg-white/20 rounded-full text-white" style={{ fontSize: "11px", fontWeight: 600 }}>FREE PLAN</span>
              </div>
              <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "16px" }}>
                Upgrade to Finova Pro
              </h3>
              <p className="text-indigo-200 mt-0.5" style={{ fontSize: "12px" }}>Unlimited goals, advanced analytics & more</p>
            </div>
            <button className="flex-shrink-0 bg-white text-indigo-700 px-4 py-2 rounded-xl hover:bg-indigo-50 transition-colors shadow-sm" style={{ fontSize: "13px", fontWeight: 700 }}>
              Upgrade
            </button>
          </div>
        </motion.div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            onClick={handleSave}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl transition-all text-white shadow-md ${saved ? "bg-emerald-500 shadow-emerald-500/20" : "bg-indigo-600 hover:bg-indigo-700 shadow-indigo-500/20"}`}
            style={{ fontSize: "14px", fontWeight: 600 }}
          >
            {saved ? <Check size={16} /> : null}
            {saved ? "Saved!" : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}
