import { useState } from "react";
import { DoctorLayout, PageHeader } from "../components/Layouts.jsx";
import { Button, useToast } from "../components/ui.jsx";

const initial = [
  { day: "Monday", open: true, hours: "9:00 AM – 5:00 PM", slot: "30 min" },
  { day: "Tuesday", open: true, hours: "10:00 AM – 6:00 PM", slot: "30 min" },
  { day: "Wednesday", open: true, hours: "9:30 AM – 4:30 PM", slot: "20 min" },
  { day: "Thursday", open: true, hours: "9:00 AM – 5:00 PM", slot: "30 min" },
  { day: "Friday", open: true, hours: "9:00 AM – 1:00 PM", slot: "30 min" },
  { day: "Saturday", open: false, hours: "—", slot: "—" },
  { day: "Sunday", open: false, hours: "—", slot: "—" },
];

export default function DoctorAvailabilityMgmt() {
  const [rows, setRows] = useState(initial);
  const [toast, toastNode] = useToast();
  const toggle = (i) => setRows((r) => r.map((x, k) => (k === i ? { ...x, open: !x.open, hours: !x.open ? "9:00 AM – 5:00 PM" : "—", slot: !x.open ? "30 min" : "—" } : x)));

  return (
    <DoctorLayout>
      <PageHeader title="Availability" subtitle="Set your working hours & time off" action={<Button variant="primary" onClick={() => toast("New slot added")}>+ Add time slot</Button>} />
      <div className="card overflow-x-auto p-3">
        <table className="w-full">
          <thead>
            <tr>{["Day", "Status", "Working hours", "Slot length", ""].map((h) => <th key={h} className="th">{h}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-brand-100">
            {rows.map((r, i) => (
              <tr key={r.day}>
                <td className="td font-bold text-brand-900">{r.day}</td>
                <td className="td">
                  <label className="flex cursor-pointer items-center gap-2">
                    <input type="checkbox" checked={r.open} onChange={() => toggle(i)} className="h-4 w-4 accent-brand-500" />
                    <span className={r.open ? "" : "text-ink-faint"}>{r.open ? "Open" : "Closed"}</span>
                  </label>
                </td>
                <td className="td">{r.hours}</td>
                <td className="td">{r.slot}</td>
                <td className="td"><button onClick={() => toast(`Editing ${r.day}`)} className="font-bold text-brand-600">Edit</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card mt-5 flex flex-wrap items-center justify-between gap-4 p-6">
        <div>
          <div className="font-bold">Block time off</div>
          <div className="text-sm text-ink-soft">Mark vacation, conference, or leave days as unavailable.</div>
        </div>
        <Button variant="outline" onClick={() => toast("Select dates to block")}>+ Block dates</Button>
      </div>
      {toastNode}
    </DoctorLayout>
  );
}
