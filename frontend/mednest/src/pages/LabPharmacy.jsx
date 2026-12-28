import { useState } from "react";
import { PatientLayout, PageHeader } from "../components/Layouts.jsx";
import { Button, IconBox, Tabs, DataTable, useToast } from "../components/ui.jsx";

const tests = [
  ["🩸", "pink", "Blood test", "CBC, glucose, lipid panel & more. Home sample pickup available.", "$25.00"],
  ["👁", "mint", "Eye test", "Vision acuity, pressure check & retina screening.", "$30.00"],
  ["🩻", "amber", "Body scan", "Full-body MRI / CT screening at partner imaging centers.", "$120.00"],
];
const meds = [
  ["Atorvastatin", "20mg · once daily", "Dr. Amara Reyes", 2, "$14.00"],
  ["Amoxicillin", "500mg · 3x daily", "Dr. Liu Mei", 0, "$9.50"],
  ["Cetirizine", "10mg · as needed", "Dr. Sana Patel", 4, "$6.00"],
];

export default function LabPharmacy() {
  const [tab, setTab] = useState("Lab tests");
  const [toast, toastNode] = useToast();
  return (
    <PatientLayout>
      <PageHeader title="Lab & Pharmacy" subtitle="Book tests and manage your prescriptions" />
      <Tabs tabs={["Lab tests", "Pharmacy / Tablets"]} value={tab} onChange={setTab} />

      {tab === "Lab tests" ? (
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {tests.map(([icon, tone, name, desc, price]) => (
            <div key={name} className="card p-6">
              <IconBox tone={tone}>{icon}</IconBox>
              <h3 className="mt-3 font-bold">{name}</h3>
              <p className="mt-1 text-sm text-ink-soft">{desc}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xl font-bold text-brand-600">{price}</span>
                <Button variant="primary" size="sm" onClick={() => toast(`${name} booked`)}>Book test</Button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-6">
          <DataTable head={["Medicine", "Dosage", "Prescribed by", "Refills left", "Price", ""]}>
            {meds.map(([m, dose, by, refills, price]) => (
              <tr key={m}>
                <td className="td font-bold text-brand-900">{m}</td>
                <td className="td">{dose}</td>
                <td className="td">{by}</td>
                <td className="td">{refills}</td>
                <td className="td">{price}</td>
                <td className="td">
                  {refills === 0
                    ? <Button variant="ghost" size="sm" onClick={() => toast("Renewal requested")}>Request renewal</Button>
                    : <Button variant="primary" size="sm" onClick={() => toast(`${m} refill ordered`)}>Order refill</Button>}
                </td>
              </tr>
            ))}
          </DataTable>
        </div>
      )}
      {toastNode}
    </PatientLayout>
  );
}
