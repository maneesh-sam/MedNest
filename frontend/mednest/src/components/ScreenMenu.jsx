import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export const SCREENS = [
  { group: "Public", items: [
    { n: "01", label: "Splash & Welcome", to: "/" },
    { n: "02", label: "Login / Register", to: "/auth" },
  ]},
  { group: "Patient", items: [
    { n: "03", label: "Patient Dashboard", to: "/patient" },
    { n: "04", label: "Doctor Listing", to: "/doctors" },
    { n: "05", label: "Doctor Profile", to: "/doctors/amara-reyes" },
    { n: "06", label: "Doctor Availability", to: "/doctors/amara-reyes/availability" },
    { n: "07", label: "Appointment Booking", to: "/book" },
    { n: "08", label: "Appointments & Payment", to: "/appointments" },
    { n: "09", label: "Emergency Booking", to: "/emergency" },
    { n: "9b", label: "Lab Tests & Pharmacy", to: "/lab" },
    { n: "10", label: "Notifications", to: "/notifications" },
    { n: "11", label: "Patient Profile", to: "/profile" },
    { n: "12", label: "Medical Records", to: "/records" },
  ]},
  { group: "Doctor", items: [
    { n: "13", label: "Doctor Dashboard", to: "/doctor" },
    { n: "14", label: "Doctor Appointments", to: "/doctor/appointments" },
    { n: "15", label: "Availability Mgmt", to: "/doctor/availability" },
    { n: "16", label: "Doctor Patients", to: "/doctor/patients" },
  ]},
  { group: "Admin", items: [
    { n: "17", label: "Admin Dashboard", to: "/admin" },
    { n: "18", label: "Admin Management", to: "/admin/management" },
    { n: "19", label: "Reports & Analytics", to: "/admin/reports" },
  ]},
  { group: "System", items: [
    { n: "20", label: "Settings", to: "/settings" },
    { n: "21", label: "Error & System States", to: "/states" },
  ]},
];

/** Floating prototype navigator – jump to any screen. */
export default function ScreenMenu() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="mb-3 max-h-[70vh] w-64 overflow-y-auto rounded-3xl border border-brand-100 bg-white p-4 shadow-frame">
          <div className="mb-2 text-xs font-bold uppercase tracking-wider text-ink-faint">All screens</div>
          {SCREENS.map((g) => (
            <div key={g.group} className="mb-3">
              <div className="mb-1 text-[11px] font-bold text-brand-600">{g.group}</div>
              {g.items.map((s) => (
                <Link
                  key={s.to}
                  to={s.to}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-2 rounded-xl px-2.5 py-1.5 text-sm ${
                    pathname === s.to ? "bg-brand-100 font-bold text-brand-700" : "text-ink hover:bg-brand-50"
                  }`}
                >
                  <span className="w-6 text-xs text-ink-faint">{s.n}</span>
                  {s.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
      )}
      <button
        onClick={() => setOpen((o) => !o)}
        className="ml-auto flex items-center gap-2 rounded-full bg-brand-900 px-5 py-3 text-sm font-semibold text-white shadow-frame hover:bg-brand-800"
      >
        {open ? "✕ Close" : "☰ Screens"}
      </button>
    </div>
  );
}
