import { Link } from "react-router-dom";
import { AdminLayout, PageHeader } from "../components/Layouts.jsx";
import { Button, IconBox, Pill, StatCard } from "../components/ui.jsx";

export default function AdminDashboard() {
  return (
    <AdminLayout>
      <PageHeader title="System overview" subtitle="MedNest platform · all campuses" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Link to="/admin/management"><StatCard icon="🧑‍⚕️" value="86" label="Active doctors" /></Link>
        <Link to="/admin/management"><StatCard icon="🧑‍🤝‍🧑" value="5,412" label="Registered patients" tone="pink" /></Link>
        <StatCard icon="📅" value="318" label="Appointments today" tone="amber" />
        <Link to="/admin/reports"><StatCard icon="💵" value="$24.1k" label="Revenue this month" tone="mint" /></Link>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1.55fr_1fr]">
        <section className="card p-6">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-bold">Pending approvals</h2>
            <Link to="/admin/management" className="text-sm font-bold text-brand-600">Manage →</Link>
          </div>
          <div className="divide-y divide-brand-100">
            {[["Dr. Farah Idris — Endocrinology", "Credential verification pending"], ["Dr. Tomas Novak — Orthopedics", "Document re-upload requested"]].map(([t, s]) => (
              <div key={t} className="flex items-center gap-4 py-4">
                <IconBox>🧑‍⚕️</IconBox>
                <div className="flex-1"><div className="text-sm font-bold">{t}</div><div className="text-xs text-ink-soft">{s}</div></div>
                <Button to="/admin/management" variant="soft" size="sm" className="!bg-peach-100 !text-peach-400">Review</Button>
              </div>
            ))}
          </div>
        </section>

        <section className="card self-start p-6">
          <h2 className="mb-3 text-lg font-bold">System health</h2>
          <div className="divide-y divide-brand-100">
            {[["Booking service", "Operational", "green", "bg-brand-500"], ["Payments", "Operational", "green", "bg-brand-500"], ["Notifications", "Degraded", "amber", "bg-peach-400"]].map(([n, s, tone, dot]) => (
              <div key={n} className="flex items-center gap-3 py-3.5">
                <span className={`h-2.5 w-2.5 rounded-full ${dot}`} />
                <span className="flex-1 text-sm font-semibold">{n}</span>
                <Pill tone={tone}>{s}</Pill>
              </div>
            ))}
          </div>
        </section>
      </div>
    </AdminLayout>
  );
}
