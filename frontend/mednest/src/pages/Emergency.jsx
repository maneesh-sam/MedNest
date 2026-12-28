import { useState } from "react";
import { Link } from "react-router-dom";
import { Frame } from "../components/Layouts.jsx";
import { Button, IconBox, useToast } from "../components/ui.jsx";

const kinds = ["Chest pain", "Severe injury", "High fever", "Breathing issue", "Allergic reaction", "Other"];

export default function Emergency() {
  const [kind, setKind] = useState("Chest pain");
  const [loc, setLoc] = useState("12 Willow Street, Hyderabad");
  const [sent, setSent] = useState(false);
  const [toast, toastNode] = useToast();

  return (
    <div className="mx-auto my-6 max-w-[1240px] overflow-hidden rounded-[28px] border border-brand-100 bg-brand-50 shadow-frame max-lg:my-0 max-lg:rounded-none">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-gradient-to-r from-rose-500 to-[#e06060] px-8 py-6 text-white">
        <div>
          <h1 className="text-2xl font-bold">🚨 Emergency booking</h1>
          <p className="text-sm text-white/85">Connects you with the nearest available emergency doctor in minutes</p>
        </div>
        <span className="rounded-full bg-white/25 px-4 py-1.5 text-xs font-bold">● Live · 3 doctors on call</span>
      </div>

      <div className="grid gap-5 p-8 max-sm:p-5 lg:grid-cols-2">
        <div className="card p-6">
          <h2 className="mb-4 font-bold">What's the emergency?</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {kinds.map((k) => (
              <button
                key={k}
                onClick={() => setKind(k)}
                className={`rounded-2xl px-3 py-3 text-xs font-bold transition ${
                  kind === k ? "bg-rose-50 text-rose-400 ring-1 ring-rose-300" : "bg-brand-50 text-ink-soft hover:bg-brand-100"
                }`}
              >{k}</button>
            ))}
          </div>
          <label className="label mt-5">Your current location</label>
          <input value={loc} onChange={(e) => setLoc(e.target.value)} className="field" />
          <button
            onClick={() => { setSent(true); toast("Request sent — doctor on the way"); }}
            className="mt-5 w-full rounded-full bg-rose-400 py-3.5 text-sm font-bold text-white shadow-lg shadow-rose-400/30 hover:bg-rose-500"
          >
            {sent ? "✓ Doctor requested · ETA 5 min" : "Request emergency doctor now"}
          </button>
        </div>

        <div className="card p-6">
          <h2 className="mb-2 font-bold">Nearest on-call doctors</h2>
          <div className="divide-y divide-brand-100">
            {[["Dr. Owen Bright", "0.8 km away · ETA 5 min"], ["Dr. Priya Nair", "1.4 km away · ETA 8 min"]].map(([n, s]) => (
              <div key={n} className="flex items-center gap-4 py-4">
                <IconBox tone="pink">🚑</IconBox>
                <div><div className="text-sm font-bold">{n}</div><div className="text-xs text-ink-soft">{s}</div></div>
              </div>
            ))}
          </div>
          <div className="mt-2 rounded-2xl bg-rose-50 p-4 text-sm font-bold text-rose-400">
            If this is life-threatening, call your local emergency number immediately.
          </div>
        </div>
      </div>
      <div className="px-8 pb-6 max-sm:px-5">
        <Link to="/patient" className="text-sm font-bold text-brand-600">← Back to dashboard</Link>
      </div>
      {toastNode}
    </div>
  );
}
