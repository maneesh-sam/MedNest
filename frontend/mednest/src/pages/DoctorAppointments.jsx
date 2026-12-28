import { useState } from "react";
import { DoctorLayout, PageHeader } from "../components/Layouts.jsx";
import { Button, Pill, Tabs, DataTable, useToast } from "../components/ui.jsx";

const initial = [
  { id: 1, patient: "Wren Hall", when: "Aug 18 · 11:30 AM", reason: "Chest tightness, new patient" },
  { id: 2, patient: "Owen Bright", when: "Aug 19 · 3:00 PM", reason: "Follow-up on medication" },
  { id: 3, patient: "Mei Lin", when: "Aug 21 · 9:00 AM", reason: "Annual heart screening" },
];

export default function DoctorAppointments() {
  const [tab, setTab] = useState("Requests");
  const [requests, setRequests] = useState(initial);
  const [confirmed, setConfirmed] = useState([
    { patient: "Jordan Lee", when: "Aug 20 · 1:00 PM", type: "Video" },
    { patient: "Priya Nair", when: "Aug 20 · 2:00 PM", type: "In-person" },
  ]);
  const [toast, toastNode] = useToast();

  const accept = (r) => {
    setRequests((x) => x.filter((i) => i.id !== r.id));
    setConfirmed((c) => [...c, { patient: r.patient, when: r.when, type: "In-person" }]);
    toast(`Accepted ${r.patient}`);
  };
  const decline = (r) => {
    setRequests((x) => x.filter((i) => i.id !== r.id));
    toast(`Declined ${r.patient}`);
  };

  return (
    <DoctorLayout>
      <PageHeader title="Appointments" subtitle="Manage requests, confirmations & visit notes" />
      <Tabs tabs={[`Requests (${requests.length})`, "Confirmed", "Completed"]} value={tab === "Requests" ? `Requests (${requests.length})` : tab} onChange={(t) => setTab(t.startsWith("Requests") ? "Requests" : t)} />

      <div className="mt-6">
        {tab === "Requests" && (
          requests.length ? (
            <DataTable head={["Patient", "Requested", "Reason", ""]}>
              {requests.map((r) => (
                <tr key={r.id}>
                  <td className="td font-bold text-brand-900">{r.patient}</td>
                  <td className="td">{r.when}</td>
                  <td className="td">{r.reason}</td>
                  <td className="td">
                    <div className="flex gap-2">
                      <Button variant="primary" size="sm" onClick={() => accept(r)}>Accept</Button>
                      <Button variant="ghost" size="sm" onClick={() => decline(r)}>Decline</Button>
                    </div>
                  </td>
                </tr>
              ))}
            </DataTable>
          ) : <Empty title="All caught up" text="No pending requests right now." />
        )}

        {tab === "Confirmed" && (
          <DataTable head={["Patient", "Date", "Type", "Status", ""]}>
            {confirmed.map((c) => (
              <tr key={c.patient + c.when}>
                <td className="td font-bold text-brand-900">{c.patient}</td>
                <td className="td">{c.when}</td>
                <td className="td">{c.type}</td>
                <td className="td"><Pill>Confirmed</Pill></td>
                <td className="td"><button onClick={() => toast("Opening chart…")} className="font-bold text-brand-600">Open chart</button></td>
              </tr>
            ))}
          </DataTable>
        )}

        {tab === "Completed" && <Empty title="No completed visits yet today" text="Finished appointments will show up here with visit notes." />}
      </div>
      {toastNode}
    </DoctorLayout>
  );
}

function Empty({ title, text }) {
  return (
    <div className="flex flex-col items-center py-14 text-center">
      <span className="grid h-20 w-20 place-items-center rounded-blob bg-brand-100 text-3xl">📁</span>
      <h3 className="mt-4 font-bold">{title}</h3>
      <p className="mt-1 text-sm text-ink-soft">{text}</p>
    </div>
  );
}
