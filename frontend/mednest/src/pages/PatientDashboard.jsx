import { Link } from "react-router-dom";
import { PatientLayout } from "../components/Layouts.jsx";
import { Button, Pill, IconBox, StatCard, Avatar } from "../components/ui.jsx";

const appts = [
  { icon: "🫀", tone: "green", title: "Dr. Amara Reyes — Cardiology", when: "Fri, Aug 21 · 4:30 PM · Video call", status: "Confirmed", pill: "green" },
  { icon: "🦷", tone: "pink", title: "Dr. Kian Osei — Dental", when: "Mon, Aug 24 · 10:00 AM · In-person", status: "Pending", pill: "amber" },
  { icon: "🧪", tone: "amber", title: "Blood panel — Home collection", when: "Wed, Aug 26 · 8:00 AM", status: "Scheduled", pill: "green" },
];

export default function PatientDashboard() {
  return (
    <PatientLayout>
      <div className="mb-7 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[26px] font-bold">Good afternoon, Jordan 👋</h1>
          <p className="mt-1 text-sm text-ink-soft">Here's what's happening with your care today</p>
        </div>
        <Button to="/emergency" variant="peach" size="md">🚨 Emergency booking</Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Link to="/appointments"><StatCard icon="📅" value="2" label="Upcoming visits" /></Link>
        <Link to="/lab"><StatCard icon="💊" value="3" label="Active prescriptions" tone="pink" /></Link>
        <Link to="/records"><StatCard icon="🧪" value="1" label="Pending lab result" tone="amber" /></Link>
        <Link to="/records"><StatCard icon="📁" value="12" label="Medical records" tone="mint" /></Link>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1.55fr_1fr]">
        <section className="card p-6">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-bold">Upcoming appointments</h2>
            <Link to="/appointments" className="text-sm font-bold text-brand-600">View all →</Link>
          </div>
          <div className="divide-y divide-brand-100">
            {appts.map((a) => (
              <div key={a.title} className="flex items-center gap-4 py-4">
                <IconBox tone={a.tone}>{a.icon}</IconBox>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-bold">{a.title}</div>
                  <div className="text-xs text-ink-soft">{a.when}</div>
                </div>
                <Pill tone={a.pill}>{a.status}</Pill>
              </div>
            ))}
          </div>
        </section>

        <section className="card self-start p-6">
          <h2 className="mb-4 text-lg font-bold">Recommended for you</h2>
          <div className="space-y-4">
            <Link to="/doctors/amara-reyes" className="flex items-center gap-3">
              <Avatar initials="AR" tone={0} />
              <div><div className="text-sm font-bold">Dr. Amara Reyes</div><div className="text-xs font-semibold text-brand-600">Cardiologist · 4.9 ★</div></div>
            </Link>
            <Link to="/doctors/sana-patel" className="flex items-center gap-3">
              <Avatar initials="SP" tone={1} />
              <div><div className="text-sm font-bold">Dr. Sana Patel</div><div className="text-xs font-semibold text-brand-600">Dermatologist · 4.8 ★</div></div>
            </Link>
          </div>
          <Button to="/doctors" variant="outline" className="mt-5 w-full">Browse all doctors</Button>
        </section>
      </div>
    </PatientLayout>
  );
}
