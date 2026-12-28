import { useState } from "react";
import { Link } from "react-router-dom";

export function Logo({ light = false, size = "md" }) {
  const box = size === "lg" ? "h-10 w-10 text-lg" : "h-9 w-9 text-base";
  return (
    <Link to="/" className="flex items-center gap-2.5">
      <span
        className={`grid ${box} place-items-center rounded-blob font-bold ${
          light ? "bg-white/25 text-white" : "bg-gradient-to-br from-brand-400 to-brand-700 text-white"
        }`}
      >
        M
      </span>
      <span className={`text-xl font-bold ${light ? "text-white" : "text-brand-900"}`}>MedNest</span>
    </Link>
  );
}

const btnVariants = {
  primary: "bg-brand-500 text-white shadow-btn hover:bg-brand-600",
  solid: "bg-brand-600 text-white shadow-btn hover:bg-brand-700",
  peach: "bg-peach-300 text-white shadow-peach hover:bg-peach-400",
  outline: "border border-brand-500 text-brand-600 bg-transparent hover:bg-brand-50",
  ghost: "border border-brand-100 text-ink-soft bg-white hover:bg-brand-50",
  danger: "bg-rose-50 text-rose-400 hover:bg-rose-100",
  soft: "bg-brand-100 text-brand-700 hover:bg-brand-200",
};
const btnSizes = {
  sm: "px-4 py-1.5 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-[15px]",
};

export function Button({ as: As, to, variant = "primary", size = "md", className = "", children, ...rest }) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-full font-semibold transition ${btnVariants[variant]} ${btnSizes[size]} ${className}`;
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>;
  return <button className={cls} {...rest}>{children}</button>;
}

const pillTones = {
  green: "bg-brand-100 text-brand-600",
  amber: "bg-peach-100 text-peach-400",
  red: "bg-rose-50 text-rose-400",
  pink: "bg-rose-100 text-rose-400",
  mint: "bg-brand-50 text-brand-700",
};
export function Pill({ tone = "green", children, className = "" }) {
  return (
    <span className={`inline-block whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold ${pillTones[tone]} ${className}`}>
      {children}
    </span>
  );
}

const avatarTones = ["bg-brand-500", "bg-peach-300", "bg-rose-300", "bg-brand-700"];
export function Avatar({ initials, tone = 0, size = "md" }) {
  const dims = { sm: "h-9 w-9 text-xs", md: "h-12 w-12 text-sm", lg: "h-[72px] w-[72px] text-2xl", xl: "h-24 w-24 text-3xl" }[size];
  return (
    <span className={`grid shrink-0 place-items-center rounded-blob font-bold text-white ${dims} ${avatarTones[tone % 4]}`}>
      {initials}
    </span>
  );
}

export function IconBox({ children, tone = "green" }) {
  const t = { green: "bg-brand-100", pink: "bg-rose-100", amber: "bg-peach-100", mint: "bg-brand-50", red: "bg-rose-50" }[tone];
  return <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl text-xl ${t}`}>{children}</span>;
}

export function Tabs({ tabs, value, onChange }) {
  return (
    <div className="inline-flex gap-1 rounded-2xl bg-brand-50 p-1.5">
      {tabs.map((t) => (
        <button
          key={t}
          onClick={() => onChange(t)}
          className={`rounded-xl px-5 py-2 text-sm font-semibold transition ${
            value === t ? "bg-white text-brand-600 shadow-card" : "text-ink-soft hover:text-brand-600"
          }`}
        >
          {t}
        </button>
      ))}
    </div>
  );
}

export function StatCard({ icon, value, label, tone = "green" }) {
  return (
    <div className="card p-5">
      <IconBox tone={tone}>{icon}</IconBox>
      <div className="mt-3 text-3xl font-bold text-brand-900">{value}</div>
      <div className="mt-1 text-sm font-medium text-ink-soft">{label}</div>
    </div>
  );
}

export function Toggle({ checked, onChange }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 rounded-full transition ${checked ? "bg-brand-500" : "bg-brand-100"}`}
      aria-pressed={checked}
    >
      <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${checked ? "left-[22px]" : "left-0.5"}`} />
    </button>
  );
}

export function SectionTitle({ children, action }) {
  return (
    <div className="mb-4 flex items-center justify-between">
      <h2 className="text-lg font-bold text-brand-900">{children}</h2>
      {action}
    </div>
  );
}

export function DataTable({ head, children }) {
  return (
    <div className="overflow-x-auto rounded-3xl border border-brand-100/70 bg-white shadow-card">
      <table className="w-full">
        <thead>
          <tr className="border-b border-brand-100">
            {head.map((h) => (
              <th key={h} className="th">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-brand-100/70">{children}</tbody>
      </table>
    </div>
  );
}

export function useToast() {
  const [msg, setMsg] = useState(null);
  const show = (m) => {
    setMsg(m);
    setTimeout(() => setMsg(null), 2200);
  };
  const node = msg ? (
    <div className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-full bg-brand-900 px-5 py-3 text-sm font-semibold text-white shadow-frame">
      {msg}
    </div>
  ) : null;
  return [show, node];
}
