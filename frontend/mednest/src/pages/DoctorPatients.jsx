import { useState } from "react";
import { DoctorLayout, PageHeader } from "../components/Layouts.jsx";
import { DataTable, useToast } from "../components/ui.jsx";

const patients = [
  ["Jordan Lee", "Apr 28, 2026", "Hypertension", "Aug 20, 2026"],
  ["Priya Nair", "Jun 15, 2026", "Arrhythmia", "Aug 20, 2026"],
  ["Owen Bright", "May 02, 2026", "High cholesterol", "Aug 19, 2026"],
  ["Mei Lin", "Mar 20, 2026", "Routine screening", "Aug 21, 2026"],
];

export default function DoctorPatients() {
  const [q, setQ] = useState("");
  const [toast, toastNode] = useToast();
  const list = patients.filter((p) => p[0].toLowerCase().includes(q.toLowerCase()));
  return (
    <DoctorLayout>
      <PageHeader
        title="Patients"
        subtitle="312 patients under your care"
        action={<input value={q} onChange={(e) => setQ(e.target.value)} className="field !w-64 !rounded-full" placeholder="Search patients…" />}
      />
      <DataTable head={["Patient", "Last visit", "Condition", "Next appointment", ""]}>
        {list.map(([n, lv, c, na]) => (
          <tr key={n}>
            <td className="td font-bold text-brand-900">{n}</td>
            <td className="td">{lv}</td>
            <td className="td">{c}</td>
            <td className="td">{na}</td>
            <td className="td"><button onClick={() => toast(`Opening ${n}'s chart…`)} className="font-bold text-brand-600">View chart</button></td>
          </tr>
        ))}
      </DataTable>
      {toastNode}
    </DoctorLayout>
  );
}
