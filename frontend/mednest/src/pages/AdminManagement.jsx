import { useState } from "react";
import { AdminLayout, PageHeader } from "../components/Layouts.jsx";
import { Button, Pill, Tabs, DataTable, useToast } from "../components/ui.jsx";

const tone = { Active: "green", Pending: "amber", Suspended: "red", New: "mint" };

export default function AdminManagement() {
  const [tab, setTab] = useState("Doctors");
  const [toast, toastNode] = useToast();
  const manage = (n) => <button onClick={() => toast(`Managing ${n}`)} className="font-bold text-brand-600">Manage</button>;

  return (
    <AdminLayout>
      <PageHeader title="Management" subtitle="Doctors, patients & staff accounts" action={<Button variant="primary" onClick={() => toast("Add doctor form opened")}>+ Add doctor</Button>} />
      <Tabs tabs={["Doctors", "Patients", "Staff"]} value={tab} onChange={setTab} />
      <div className="mt-6">
        {tab === "Doctors" && (
          <DataTable head={["Name", "Specialty", "Campus", "Status", ""]}>
            {[
              ["Dr. Amara Reyes", "Cardiology", "Main Campus", "Active"],
              ["Dr. Sana Patel", "Dermatology", "North Wing", "Active"],
              ["Dr. Farah Idris", "Endocrinology", "East Clinic", "Pending"],
              ["Dr. Tomas Novak", "Orthopedics", "Main Campus", "Suspended"],
            ].map(([n, s, c, st]) => (
              <tr key={n}>
                <td className="td font-bold text-brand-900">{n}</td><td className="td">{s}</td><td className="td">{c}</td>
                <td className="td"><Pill tone={tone[st]}>{st}</Pill></td><td className="td">{manage(n)}</td>
              </tr>
            ))}
          </DataTable>
        )}
        {tab === "Patients" && (
          <DataTable head={["Name", "Registered", "Last visit", "Status", ""]}>
            {[
              ["Jordan Lee", "Jan 4, 2025", "Apr 28, 2026", "Active"],
              ["Wren Hall", "Aug 10, 2026", "—", "New"],
            ].map(([n, r, l, st]) => (
              <tr key={n}>
                <td className="td font-bold text-brand-900">{n}</td><td className="td">{r}</td><td className="td">{l}</td>
                <td className="td"><Pill tone={tone[st]}>{st}</Pill></td><td className="td">{manage(n)}</td>
              </tr>
            ))}
          </DataTable>
        )}
        {tab === "Staff" && (
          <DataTable head={["Name", "Role", "Campus", ""]}>
            {[["Sam Ahmed", "Super Admin", "All campuses"], ["Rita Gomez", "Front desk", "Main Campus"]].map(([n, r, c]) => (
              <tr key={n}>
                <td className="td font-bold text-brand-900">{n}</td><td className="td">{r}</td><td className="td">{c}</td><td className="td">{manage(n)}</td>
              </tr>
            ))}
          </DataTable>
        )}
      </div>
      {toastNode}
    </AdminLayout>
  );
}
