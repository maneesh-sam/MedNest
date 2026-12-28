import { Link } from "react-router-dom";
import { DoctorLayout } from "../components/Layouts.jsx";
import { Button, IconBox, Pill, StatCard } from "../components/ui.jsx";

const schedule = [
  ["Jordan Lee", "9:00 AM · Follow-up · Video", "Confirmed", "green"],
  ["Wren Hall", "11:30 AM · New patient · In-person", "Pending", "amber"],
  ["Priya Nair", "2:00 PM · Routine checkup · In-person", "Confirmed", "green"],
];
const bars = [55, 70, 95, 40, 62];

export default function DoctorDashboard() {
  return (
    <DoctorLayout>
      <div className="mb-7 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[26px] font-bold">Good morning, Dr. Reyes</h1>
          <p className="mt-1 text-sm text-ink-soft">You have 6 appointments today</p>
        </div>
        <Button to="/doctor/availability" variant="primary">Manage availability</Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Link to="/doctor/appointments"><StatCard icon="📅" value="6" label="Today's appointments" /></Link>
        <Link to="/doctor/appointments"><StatCard icon="⏳" value="3" label="Pending confirmations" tone="amber" /></Link>
        <Link to="/doctor/patients"><StatCard icon="🧑‍🤝‍🧑" value="312" label="Total patients" tone="mint" /></Link>
        <StatCard icon="⭐" value="4.9" label="Patient rating" tone="pink" />
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1.55fr_1fr]">
        <section className="card p-6">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-bold">Today's schedule</h2>
            <Link to="/doctor/appointments" className="text-sm font-bold text-brand-600">View all →</Link>
          </div>
          <div className="divide-y divide-brand-100">
            {schedule.map(([n, s, st, tone]) => (
              <div key={n} className="flex items-center gap-4 py-4">
                <IconBox tone="green">🧑</IconBox>
                <div className="flex-1"><div className="text-sm font-bold">{n}</div><div className="text-xs text-ink-soft">{s}</div></div>
                <Pill tone={tone}>{st}</Pill>
              </div>
            ))}
          </div>
        </section>

        <section className="card self-start p-6">
          <h2 className="mb-4 text-lg font-bold">This week</h2>
          <div className="flex h-40 items-end gap-3">
            {bars.map((h, i) => (
              <div key={i} className={`flex-1 rounded-t-xl ${i === 2 ? "bg-brand-500" : "bg-brand-100"}`} style={{ height: `${h}%` }} />
            ))}
          </div>
          <div className="mt-2 flex justify-between text-xs text-ink-faint">
            {["Mon", "Tue", "Wed", "Thu", "Fri"].map((d) => <span key={d}>{d}</span>)}
          </div>
        </section>
      </div>
    </DoctorLayout>
  );
}
