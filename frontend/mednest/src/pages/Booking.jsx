import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Frame } from "../components/Layouts.jsx";
import { Avatar, Button } from "../components/ui.jsx";

const days = [16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29];
const disabledDays = [16, 17];
const times = ["9:00 AM", "9:30 AM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM", "3:30 PM", "4:00 PM"];
const taken = ["9:30 AM", "2:30 PM"];

export default function Booking() {
  const [day, setDay] = useState(20);
  const [time, setTime] = useState("1:00 PM");
  const [reason, setReason] = useState("");
  const nav = useNavigate();
  // Aug 16 is a Sunday in this prototype calendar
  const label = `${["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][(day - 16) % 7]}, Aug ${day}`;

  return (
    <Frame>
      <Link to="/doctors/amara-reyes/availability" className="mb-5 inline-block rounded-full border border-brand-100 bg-white px-3 py-1.5 text-sm font-semibold text-ink-soft hover:bg-brand-50">← Availability</Link>
      <div className="grid gap-5 lg:grid-cols-[1.9fr_1fr]">
        <div className="space-y-5">
          <div className="card p-6">
            <h2 className="mb-4 font-bold">Select a date</h2>
            <div className="mb-2 grid grid-cols-7 gap-2 text-center text-xs font-bold text-ink-faint">
              {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => <div key={d}>{d}</div>)}
            </div>
            <div className="grid grid-cols-7 gap-2">
              {days.map((d) => {
                const off = disabledDays.includes(d);
                const on = d === day;
                return (
                  <button
                    key={d}
                    disabled={off}
                    onClick={() => setDay(d)}
                    className={`rounded-xl border py-2.5 text-sm font-bold transition ${
                      off ? "border-brand-100 bg-brand-50 text-ink-faint"
                      : on ? "border-brand-500 bg-brand-500 text-white"
                      : "border-brand-100 bg-white text-ink hover:border-brand-500"
                    }`}
                  >{d}</button>
                );
              })}
            </div>

            <h3 className="mb-3 mt-6 font-bold">Available times · {label}</h3>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {times.map((t) => {
                const off = taken.includes(t);
                return (
                  <button
                    key={t}
                    disabled={off}
                    onClick={() => setTime(t)}
                    className={`rounded-xl border py-2.5 text-sm font-bold transition ${
                      off ? "border-brand-100 bg-brand-50 text-ink-faint line-through"
                      : time === t ? "border-brand-500 bg-brand-500 text-white"
                      : "border-brand-100 bg-white text-ink hover:border-brand-500"
                    }`}
                  >{t}</button>
                );
              })}
            </div>
          </div>

          <div className="card p-6">
            <h2 className="mb-3 font-bold">Reason for visit</h2>
            <textarea value={reason} onChange={(e) => setReason(e.target.value)} rows={3} className="field" placeholder="Briefly describe your symptoms or reason for this visit…" />
          </div>
        </div>

        <div className="card self-start p-6">
          <h2 className="mb-4 font-bold">Booking summary</h2>
          <div className="flex items-center gap-3 border-b border-brand-100 pb-4">
            <Avatar initials="AR" tone={0} size="sm" />
            <div><div className="text-sm font-bold">Dr. Amara Reyes</div><div className="text-xs font-bold text-brand-600">Cardiologist</div></div>
          </div>
          <dl className="space-y-2.5 py-4 text-sm">
            <div className="flex justify-between"><dt className="text-ink-soft">Date</dt><dd className="font-bold">{label}</dd></div>
            <div className="flex justify-between"><dt className="text-ink-soft">Time</dt><dd className="font-bold">{time}</dd></div>
            <div className="flex justify-between"><dt className="text-ink-soft">Type</dt><dd className="font-bold">In-person</dd></div>
          </dl>
          <div className="flex justify-between border-t border-brand-100 pt-4 text-sm">
            <span className="text-ink-soft">Consultation fee</span><span className="font-bold text-brand-600">$85.00</span>
          </div>
          <Button variant="primary" size="lg" className="mt-5 w-full" onClick={() => nav("/appointments?tab=Payment")}>Continue to payment</Button>
        </div>
      </div>
    </Frame>
  );
}
