import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Frame } from "../components/Layouts.jsx";
import { Pill, Toggle, useToast } from "../components/ui.jsx";

export default function Settings() {
  const [twoFA, setTwoFA] = useState(false);
  const [prefs, setPrefs] = useState({ reminders: true, labs: true, promo: false });
  const [toast, toastNode] = useToast();
  const nav = useNavigate();
  const setP = (k) => (v) => setPrefs((p) => ({ ...p, [k]: v }));

  return (
    <Frame>
      <div className="mb-5 flex items-center gap-4">
        <Link to="/patient" className="rounded-full border border-brand-100 bg-white px-3 py-1.5 text-sm font-semibold text-ink-soft hover:bg-brand-50">← Back</Link>
        <h1 className="text-xl font-bold">Settings</h1>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="space-y-5">
          <section className="card p-6">
            <h2 className="mb-2 font-bold">Account</h2>
            <div className="divide-y divide-brand-100">
              <Row title="Change password" sub="Last changed 3 months ago">
                <button onClick={() => toast("Password reset email sent")} className="text-sm font-bold text-brand-600">Update</button>
              </Row>
              <Row title="Two-factor authentication" sub="Add an extra layer of security">
                <div className="flex items-center gap-3">
                  <Toggle checked={twoFA} onChange={setTwoFA} />
                  <Pill tone={twoFA ? "green" : "amber"}>{twoFA ? "On" : "Off"}</Pill>
                </div>
              </Row>
              <Row title="Linked devices" sub="2 devices signed in">
                <button onClick={() => toast("Devices list opened")} className="text-sm font-bold text-brand-600">Manage</button>
              </Row>
            </div>
          </section>

          <section className="card p-6">
            <h2 className="mb-2 font-bold">Notification preferences</h2>
            <div className="divide-y divide-brand-100">
              <Row title="Appointment reminders"><Toggle checked={prefs.reminders} onChange={setP("reminders")} /></Row>
              <Row title="Lab result alerts"><Toggle checked={prefs.labs} onChange={setP("labs")} /></Row>
              <Row title="Promotional emails"><Toggle checked={prefs.promo} onChange={setP("promo")} /></Row>
            </div>
          </section>
        </div>

        <div className="space-y-5">
          <section className="card p-6">
            <h2 className="mb-3 font-bold">Language & region</h2>
            <label className="label">Language</label>
            <select className="field mb-4"><option>English</option><option>हिन्दी</option><option>తెలుగు</option></select>
            <label className="label">Time zone</label>
            <select className="field"><option>(GMT+5:30) Hyderabad</option><option>(GMT+0:00) London</option><option>(GMT-5:00) New York</option></select>
          </section>

          <section className="card p-6">
            <h2 className="mb-1 font-bold text-rose-400">Danger zone</h2>
            <p className="text-sm text-ink-soft">Deleting your account removes all appointments and medical records permanently.</p>
            <button
              onClick={() => { if (window.confirm("Delete your account? This can't be undone.")) nav("/"); }}
              className="mt-4 w-full rounded-full bg-rose-50 py-3 text-sm font-bold text-rose-400 hover:bg-rose-100"
            >
              Delete account
            </button>
          </section>
        </div>
      </div>
      {toastNode}
    </Frame>
  );
}

function Row({ title, sub, children }) {
  return (
    <div className="flex items-center justify-between gap-4 py-4">
      <div><div className="text-sm font-bold">{title}</div>{sub && <div className="text-xs text-ink-soft">{sub}</div>}</div>
      {children}
    </div>
  );
}
