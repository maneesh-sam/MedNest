import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { PatientLayout, PageHeader } from "../components/Layouts.jsx";
import { Button, IconBox, Pill, Tabs, DataTable, useToast } from "../components/ui.jsx";

const methods = [
  ["💳", "Credit / Debit card", "green"],
  ["🏦", "Bank transfer", "mint"],
  ["🛡️", "Insurance claim", "amber"],
  ["📱", "Digital wallet (Pay / GPay)", "pink"],
];

const past = [
  ["Dr. Liu Mei", "Jul 12, 2026", "$70.00", "Paid", "green"],
  ["Dr. Sana Patel", "Jun 02, 2026", "$65.00", "Paid", "green"],
  ["Dr. Amara Reyes", "Apr 28, 2026", "$85.00", "Refunded", "red"],
];

export default function Appointments() {
  const [params] = useSearchParams();
  const [tab, setTab] = useState(params.get("tab") || "Upcoming");
  const [method, setMethod] = useState(0);
  const [reyesConfirmed, setReyes] = useState(true);
  const [dentalPaid, setDentalPaid] = useState(false);
  const [toast, toastNode] = useToast();

  return (
    <PatientLayout>
      <PageHeader title="Appointments" subtitle="Manage visits, payments and history" />
      <Tabs tabs={["Upcoming", "Payment", "Past visits"]} value={tab} onChange={setTab} />

      {tab === "Upcoming" && (
        <div className="card mt-6 divide-y divide-brand-100 px-6">
          {reyesConfirmed && (
            <div className="flex flex-wrap items-center gap-4 py-5">
              <IconBox tone="green">🫀</IconBox>
              <div className="min-w-0 flex-1">
                <div className="text-sm font-bold">Dr. Amara Reyes — Cardiology</div>
                <div className="text-xs text-ink-soft">Wed, Aug 20 · 1:00 PM · In-person</div>
              </div>
              <Pill tone="green">Confirmed</Pill>
              <Button variant="ghost" size="sm" to="/book">Reschedule</Button>
              <Button variant="danger" size="sm" onClick={() => { setReyes(false); toast("Appointment cancelled"); }}>Cancel</Button>
            </div>
          )}
          <div className="flex flex-wrap items-center gap-4 py-5">
            <IconBox tone="pink">🦷</IconBox>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-bold">Dr. Kian Osei — Dental</div>
              <div className="text-xs text-ink-soft">Mon, Aug 24 · 10:00 AM · In-person</div>
            </div>
            {dentalPaid ? <Pill tone="green">Paid</Pill> : <Pill tone="amber">Awaiting payment</Pill>}
            {!dentalPaid && <Button variant="primary" size="sm" onClick={() => setTab("Payment")}>Pay now</Button>}
          </div>
          {!reyesConfirmed && <div className="py-4 text-sm text-ink-soft">Your cardiology visit was cancelled.</div>}
        </div>
      )}

      {tab === "Payment" && (
        <div className="mt-6 grid gap-5 lg:grid-cols-[1.7fr_1fr]">
          <div className="card p-6">
            <h2 className="mb-3 font-bold">Choose payment method</h2>
            <div className="divide-y divide-brand-100">
              {methods.map(([icon, label, tone], i) => (
                <label key={label} className="flex cursor-pointer items-center gap-4 py-4">
                  <IconBox tone={tone}>{icon}</IconBox>
                  <span className="flex-1 text-sm font-bold">{label}</span>
                  <input type="radio" name="pm" checked={method === i} onChange={() => setMethod(i)} className="h-4 w-4 accent-brand-500" />
                </label>
              ))}
            </div>
            {method === 0 && (
              <div className="mt-4 grid gap-4 sm:grid-cols-[2fr_1fr_1fr]">
                <div><label className="label">Card number</label><input className="field" placeholder="4242 4242 4242 4242" /></div>
                <div><label className="label">Expiry</label><input className="field" placeholder="08/29" /></div>
                <div><label className="label">CVC</label><input className="field" placeholder="123" /></div>
              </div>
            )}
          </div>

          <div className="card self-start p-6">
            <h2 className="mb-3 font-bold">Order summary</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-ink-soft">Dental consultation</span><b>$60.00</b></div>
              <div className="flex justify-between"><span className="text-ink-soft">Platform fee</span><b>$2.00</b></div>
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-brand-100 pt-3">
              <b className="text-sm">Total</b><b className="text-xl text-brand-600">$62.00</b>
            </div>
            <Button variant="peach" size="lg" className="mt-5 w-full" onClick={() => { setDentalPaid(true); toast("Payment successful 🎉"); setTab("Upcoming"); }}>
              Confirm & pay
            </Button>
            <p className="mt-3 text-center text-xs text-ink-faint">🔒 Payments are encrypted & secure</p>
          </div>
        </div>
      )}

      {tab === "Past visits" && (
        <div className="mt-6">
          <DataTable head={["Doctor", "Date", "Amount", "Status", ""]}>
            {past.map(([doc, date, amt, st, tone]) => (
              <tr key={doc + date}>
                <td className="td font-bold text-brand-900">{doc}</td>
                <td className="td">{date}</td>
                <td className="td">{amt}</td>
                <td className="td"><Pill tone={tone}>{st}</Pill></td>
                <td className="td"><button onClick={() => toast("Receipt downloaded")} className="font-bold text-brand-600">Receipt</button></td>
              </tr>
            ))}
          </DataTable>
        </div>
      )}
      {toastNode}
    </PatientLayout>
  );
}
