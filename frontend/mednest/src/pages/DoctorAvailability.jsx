import { Link, useNavigate, useParams } from "react-router-dom";
import { Frame } from "../components/Layouts.jsx";
import { Button, Pill } from "../components/ui.jsx";
import { doctors, weekAvailability } from "../data.js";

export default function DoctorAvailability() {
  const { slug } = useParams();
  const d = doctors.find((x) => x.slug === slug) || doctors[0];
  const nav = useNavigate();

  return (
    <Frame>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4">
          <Link to={`/doctors/${d.slug}`} className="rounded-full border border-brand-100 bg-white px-3 py-1.5 text-sm font-semibold text-ink-soft hover:bg-brand-50">← Profile</Link>
          <h1 className="text-xl font-bold">{d.name} — this week's availability</h1>
        </div>
        <Pill tone="green">● Available today</Pill>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {weekAvailability.map((w) => (
          <div key={w.day} className={`card p-4 ${w.highlight ? "!border-brand-500" : ""}`}>
            <div className="mb-3 text-sm font-bold">{w.day}</div>
            <div className="flex flex-wrap gap-1.5">
              {w.slots.map((s) => (
                <button key={s} onClick={() => nav("/book")} className="rounded-full bg-brand-100 px-3 py-1 text-xs font-bold text-brand-700 hover:bg-brand-200">
                  {s}
                </button>
              ))}
              {w.full && <Pill tone="red">{w.full}</Pill>}
            </div>
          </div>
        ))}
      </div>

      <div className="card mt-5 flex flex-wrap items-center justify-between gap-4 p-6">
        <div>
          <div className="font-bold">Prefer video consultation?</div>
          <div className="text-sm text-ink-soft">Dr. Reyes also offers video visits Tue & Thu afternoons.</div>
        </div>
        <Button to="/book" variant="primary" size="md">Choose a slot →</Button>
      </div>
    </Frame>
  );
}
