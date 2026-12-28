import { Link, useParams } from "react-router-dom";
import { Frame } from "../components/Layouts.jsx";
import { Avatar, Button, IconBox } from "../components/ui.jsx";
import { doctors } from "../data.js";

export default function DoctorProfile() {
  const { slug } = useParams();
  const d = doctors.find((x) => x.slug === slug) || doctors[0];
  const isReyes = d.slug === "amara-reyes";

  return (
    <Frame>
      <Link to="/doctors" className="mb-5 inline-block rounded-full border border-brand-100 bg-white px-3 py-1.5 text-sm font-semibold text-ink-soft hover:bg-brand-50">← All doctors</Link>
      <div className="grid gap-5 lg:grid-cols-[1.9fr_1fr]">
        <div className="space-y-5">
          <div className="card flex items-center gap-6 p-6">
            <Avatar initials={d.initials} tone={d.tone} size="xl" />
            <div>
              <h1 className="text-2xl font-bold">{d.name}</h1>
              <div className="text-sm font-bold text-brand-600">{d.role} · {d.creds}</div>
              <div className="mt-2 flex flex-wrap gap-4 text-sm text-ink-soft">
                <span>⭐ {d.rating.toFixed(1)} ({d.reviews} reviews)</span>
                <span>👥 {isReyes ? "3,400+" : "1,200+"} patients</span>
                <span>🏥 {d.place}</span>
              </div>
            </div>
          </div>

          <div className="card p-6">
            <h2 className="mb-2 font-bold">About</h2>
            <p className="text-sm leading-7 text-ink-soft">
              {d.name.replace("Dr. ", "Dr. ").split(" ")[1]} specializes in {d.role.toLowerCase()} care with a focus on {d.tags.join(", ").toLowerCase()}.
              {" "}She takes an unhurried, education-first approach with every patient.
            </p>
          </div>

          <div className="card p-6">
            <h2 className="mb-2 font-bold">Experience</h2>
            <div className="divide-y divide-brand-100">
              {[
                ["🏥", `Senior ${d.role} — MedNest ${d.place}`, "2018 — Present"],
                ["🏥", `${d.role} Fellow — St. Luke's Heart Institute`, "2014 — 2018"],
                ["🎓", "MD, Internal Medicine — Boston University", "2010 — 2014"],
              ].map(([i, t, y]) => (
                <div key={t} className="flex items-center gap-4 py-4">
                  <IconBox tone="green">{i}</IconBox>
                  <div><div className="text-sm font-bold">{t}</div><div className="text-xs text-ink-soft">{y}</div></div>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-6">
            <h2 className="mb-2 font-bold">Awards & recognition</h2>
            <div className="divide-y divide-brand-100">
              {[["Top " + d.role + " — City Health Awards", "2023"], ["Excellence in Patient Care", "2021"]].map(([t, y]) => (
                <div key={t} className="flex items-center gap-4 py-4">
                  <IconBox tone="amber">🏆</IconBox>
                  <div><div className="text-sm font-bold">{t}</div><div className="text-xs text-ink-soft">{y}</div></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-5 self-start">
          <div className="card p-5">
            <h3 className="mb-3 text-sm font-bold">Conditions treated</h3>
            <div className="flex flex-wrap gap-2">
              {[...d.tags, "Chest pain", "High cholesterol"].slice(0, isReyes ? 5 : 3).map((t) => (
                <span key={t} className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-ink-soft">{t}</span>
              ))}
            </div>
          </div>
          <div className="card p-5">
            <h3 className="text-sm font-bold">Consultation fee</h3>
            <div className="mt-1 text-2xl font-bold text-brand-600">$85 <span className="text-xs font-medium text-ink-soft">/ visit</span></div>
          </div>
          <Button to={`/doctors/${d.slug}/availability`} variant="primary" size="lg" className="w-full">Check availability</Button>
        </div>
      </div>
    </Frame>
  );
}
