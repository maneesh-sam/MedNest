import { AdminLayout, PageHeader } from "../components/Layouts.jsx";
import { Button, DataTable, useToast } from "../components/ui.jsx";

const specialties = [
  ["Cardiology", 32, "bg-brand-500"],
  ["Dermatology", 24, "bg-peach-300"],
  ["Pediatrics", 21, "bg-rose-300"],
  ["Dental", 14, "bg-peach-400"],
];
const revenue = [
  ["Mar", 50], ["Apr", 68], ["May", 58], ["Jun", 78], ["Jul", 100], ["Aug", 82],
];

export default function AdminReports() {
  const [toast, toastNode] = useToast();
  return (
    <AdminLayout>
      <PageHeader
        title="Reports & analytics"
        subtitle="Last 30 days · all campuses"
        action={<Button variant="outline" size="sm" onClick={() => toast("CSV exported")}>Export CSV</Button>}
      />
      <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr]">
        <section className="card p-6">
          <h2 className="mb-4 font-bold">Appointments by specialty</h2>
          <div className="space-y-4">
            {specialties.map(([n, v, c]) => (
              <div key={n}>
                <div className="mb-1.5 flex justify-between text-sm"><span>{n}</span><b>{v}%</b></div>
                <div className="h-2 rounded-full bg-brand-50"><div className={`h-2 rounded-full ${c}`} style={{ width: `${v * 3}%`, maxWidth: "100%" }} /></div>
              </div>
            ))}
          </div>
        </section>

        <section className="card p-6">
          <h2 className="mb-4 font-bold">Revenue trend</h2>
          <div className="flex h-36 items-end gap-2.5">
            {revenue.map(([m, h]) => (
              <div key={m} className={`flex-1 rounded-t-lg ${m === "Jul" ? "bg-brand-500" : "bg-brand-100"}`} style={{ height: `${h}%` }} />
            ))}
          </div>
          <div className="mt-2 flex justify-between text-xs text-ink-faint">{revenue.map(([m]) => <span key={m}>{m}</span>)}</div>
        </section>
      </div>

      <section className="card mt-5 p-6">
        <h2 className="mb-3 font-bold">Top rated doctors</h2>
        <table className="w-full">
          <thead><tr className="border-b border-brand-100">{["Doctor", "Visits", "Rating", "No-show rate"].map((h) => <th key={h} className="th !px-3">{h}</th>)}</tr></thead>
          <tbody className="divide-y divide-brand-100">
            {[["Dr. Liu Mei", 301, "5.0", "1.2%"], ["Dr. Amara Reyes", 212, "4.9", "2.0%"], ["Dr. Sana Patel", 150, "4.8", "3.4%"]].map(([n, v, r, ns]) => (
              <tr key={n}>
                <td className="td !px-3 font-bold text-brand-900">{n}</td><td className="td !px-3">{v}</td>
                <td className="td !px-3">⭐ {r}</td><td className="td !px-3">{ns}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      {toastNode}
    </AdminLayout>
  );
}
