import { useState } from "react";
import { PatientLayout, PageHeader } from "../components/Layouts.jsx";
import { Pill, Tabs, DataTable, useToast } from "../components/ui.jsx";

export default function MedicalRecords() {
  const [tab, setTab] = useState("Visit history");
  const [toast, toastNode] = useToast();
  const link = (label, msg) => (
    <button onClick={() => toast(msg)} className="font-bold text-brand-600">{label}</button>
  );

  return (
    <PatientLayout>
      <PageHeader title="Medical Records" subtitle="Visits, lab reports and prescriptions" />
      <Tabs tabs={["Visit history", "Lab reports", "Prescriptions"]} value={tab} onChange={setTab} />
      <div className="mt-6">
        {tab === "Visit history" && (
          <DataTable head={["Date", "Doctor", "Diagnosis", "Type", ""]}>
            {[
              ["Jul 12, 2026", "Dr. Liu Mei", "Seasonal allergy", "In-person"],
              ["Jun 02, 2026", "Dr. Sana Patel", "Mild eczema", "Video"],
              ["Apr 28, 2026", "Dr. Amara Reyes", "Routine cardiac checkup", "In-person"],
            ].map(([d, doc, dx, t]) => (
              <tr key={d}>
                <td className="td">{d}</td>
                <td className="td font-bold text-brand-900">{doc}</td>
                <td className="td">{dx}</td>
                <td className="td"><Pill>{t}</Pill></td>
                <td className="td">{link("View", "Opening visit summary…")}</td>
              </tr>
            ))}
          </DataTable>
        )}
        {tab === "Lab reports" && (
          <DataTable head={["Test", "Date", "Result", ""]}>
            {[
              ["Blood panel — CBC", "Aug 12, 2026", "Normal", "green"],
              ["Lipid profile", "Aug 12, 2026", "Borderline", "amber"],
              ["Eye examination", "May 03, 2026", "Normal", "green"],
            ].map(([t, d, r, tone]) => (
              <tr key={t}>
                <td className="td font-bold text-brand-900">{t}</td>
                <td className="td">{d}</td>
                <td className="td"><Pill tone={tone}>{r}</Pill></td>
                <td className="td">{link("Download PDF", "Report downloaded")}</td>
              </tr>
            ))}
          </DataTable>
        )}
        {tab === "Prescriptions" && (
          <DataTable head={["Medicine", "Prescribed", "Doctor", ""]}>
            {[
              ["Atorvastatin 20mg", "Apr 28, 2026", "Dr. Amara Reyes"],
              ["Amoxicillin 500mg", "Jul 12, 2026", "Dr. Liu Mei"],
            ].map(([m, d, doc]) => (
              <tr key={m}>
                <td className="td font-bold text-brand-900">{m}</td>
                <td className="td">{d}</td>
                <td className="td">{doc}</td>
                <td className="td">{link("Download", "Prescription downloaded")}</td>
              </tr>
            ))}
          </DataTable>
        )}
      </div>
      {toastNode}
    </PatientLayout>
  );
}
