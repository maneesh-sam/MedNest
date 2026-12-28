import { useState } from "react";
import { Link } from "react-router-dom";
import { Frame } from "../components/Layouts.jsx";
import { Avatar, Button } from "../components/ui.jsx";
import { doctors } from "../data.js";

export default function DoctorListing() {
  const [q, setQ] = useState("");
  const [spec, setSpec] = useState("All specialties");
  const specs = ["All specialties", ...new Set(doctors.map((d) => d.role))];

  const list = doctors.filter((d) => {
    const hay = `${d.name} ${d.role} ${d.tags.join(" ")}`.toLowerCase();
    return hay.includes(q.toLowerCase()) && (spec === "All specialties" || d.role === spec);
  });

  return (
    <Frame>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link to="/patient" className="rounded-full border border-brand-100 bg-white px-3 py-1.5 text-sm font-semibold text-ink-soft hover:bg-brand-50">← Dashboard</Link>
          <h1 className="text-xl font-bold">Find a doctor</h1>
        </div>
        <div className="flex gap-3">
          <input value={q} onChange={(e) => setQ(e.target.value)} className="field !w-64 !rounded-2xl" placeholder="Search specialty, doctor, or condition" />
          <select value={spec} onChange={(e) => setSpec(e.target.value)} className="rounded-2xl bg-brand-100/60 px-4 py-3 text-sm font-semibold text-ink">
            {specs.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {list.map((d) => (
          <div key={d.slug} className="card flex gap-5 p-5">
            <Avatar initials={d.initials} tone={d.tone} size="lg" />
            <div className="min-w-0">
              <div className="text-lg font-bold">{d.name}</div>
              <div className="text-sm font-bold text-brand-600">{d.role} · {d.creds}</div>
              <div className="mt-2 flex flex-wrap gap-2">
                {d.tags.map((t) => (
                  <span key={t} className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-ink-soft">{t}</span>
                ))}
              </div>
              <div className="mt-3 text-xs text-ink-soft">
                ⭐ {d.rating.toFixed(1)} ({d.reviews} reviews) · {d.years} yrs exp · 📍 {d.place}
              </div>
              <div className="mt-4 flex gap-2">
                <Button to="/book" variant="primary" size="sm">Book slot</Button>
                <Button to={`/doctors/${d.slug}`} variant="ghost" size="sm">View profile</Button>
              </div>
            </div>
          </div>
        ))}
        {list.length === 0 && <p className="col-span-2 py-10 text-center text-ink-soft">No doctors match your search.</p>}
      </div>
    </Frame>
  );
}
