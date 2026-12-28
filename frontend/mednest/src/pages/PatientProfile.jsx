import { PatientLayout, PageHeader } from "../components/Layouts.jsx";
import { Avatar, Button, useToast } from "../components/ui.jsx";

export default function PatientProfile() {
  const [toast, toastNode] = useToast();
  const Field = ({ label, value, className = "" }) => (
    <div className={className}>
      <label className="label">{label}</label>
      <input className="field" defaultValue={value} />
    </div>
  );
  return (
    <PatientLayout>
      <PageHeader title="Profile" subtitle="Your personal and insurance details" />
      <div className="grid gap-5 lg:grid-cols-[1.8fr_1fr]">
        <div className="card p-6">
          <h2 className="mb-4 font-bold">Personal information</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Full name" value="Jordan Lee" />
            <Field label="Date of birth" value="04 / 12 / 1994" />
            <Field label="Email" value="jordan.lee@email.com" />
            <Field label="Phone" value="+1 555 010 2200" />
            <Field label="Address" value="12 Willow Street, Hyderabad, IN" className="sm:col-span-2" />
            <Field label="Blood group" value="O+" />
            <Field label="Emergency contact" value="+1 555 010 9981" />
          </div>
          <Button variant="primary" className="mt-5" onClick={() => toast("Changes saved")}>Save changes</Button>
        </div>

        <div className="space-y-5 self-start">
          <div className="card flex flex-col items-center p-6 text-center">
            <Avatar initials="JL" tone={1} size="xl" />
            <div className="mt-3 font-bold">Jordan Lee</div>
            <div className="text-xs text-ink-soft">Patient ID · #MN-20144</div>
            <Button variant="ghost" size="sm" className="mt-4 w-full" onClick={() => toast("Photo upload coming soon")}>Change photo</Button>
          </div>
          <div className="card p-6">
            <h3 className="mb-2 font-bold">Insurance</h3>
            <div className="text-sm font-bold">BlueCare Premium</div>
            <div className="text-xs text-ink-soft">Policy #BC-88213-JL</div>
            <Button variant="outline" size="sm" className="mt-4 w-full" onClick={() => toast("Insurance updated")}>Update insurance</Button>
          </div>
        </div>
      </div>
      {toastNode}
    </PatientLayout>
  );
}
