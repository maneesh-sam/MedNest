import { NavLink, Link } from "react-router-dom";
import { Avatar } from "./ui.jsx";
import Footer from "./Footer.jsx";


/* ---------- Dashboard shell (sidebar + content) ---------- */
function Shell({ items, user, bg, children }) {
  return (
    <div className="flex min-h-screen w-full overflow-hidden border border-brand-100 bg-brand-50 shadow-frame">
      <aside className={`flex w-[236px] shrink-0 flex-col p-5 text-white max-md:hidden ${bg}`}>
        <Link to="/" className="mb-7 flex items-center gap-2.5 px-1">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-white/25 text-sm font-bold">M</span>
          <span className="text-lg font-bold">MedNest</span>
        </Link>

        <nav className="flex flex-col gap-1">
          {items.map((i) => (
            <NavLink
              key={i.to}
              to={i.to}
              end={i.end}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                  isActive ? "bg-white/20 text-white" : "text-white/75 hover:bg-white/10"
                }`
              }
            >
              <span className="w-5 text-center">{i.icon}</span>
              {i.label}
            </NavLink>
          ))}
        </nav>

        <Link to="/settings" className="mt-auto flex items-center gap-3 rounded-2xl bg-white/15 p-3 hover:bg-white/20">
          <Avatar initials={user.initials} tone={1} size="sm" />
          <div className="leading-tight">
            <div className="text-sm font-bold">{user.name}</div>
            <div className="text-xs text-white/70">{user.role}</div>
          </div>
        </Link>
      </aside>
<main className="min-w-0 min-h-screen flex-1 flex flex-col p-8 max-sm:p-5">
  <div className="flex-1">
    {children}
  </div>

  <Footer />
</main>
    </div>
  );
}

export function PatientLayout({ children }) {
  const items = [
    { to: "/patient", icon: "⌂", label: "Dashboard", end: true },
    { to: "/doctors", icon: "🩺", label: "Find Doctors" },
    { to: "/appointments", icon: "📅", label: "Appointments" },
    { to: "/lab", icon: "🧪", label: "Lab & Pharmacy" },
    { to: "/records", icon: "📋", label: "Medical Records" },
    { to: "/notifications", icon: "🔔", label: "Notifications" },
    { to: "/profile", icon: "👤", label: "Profile" },
  ];
  return (
    <Shell items={items} bg="bg-[#66948b]" user={{ initials: "JL", name: "Jordan Lee", role: "Patient" }}>
      {children}
    </Shell>
  );
}

export function DoctorLayout({ children }) {
  const items = [
    { to: "/doctor", icon: "⌂", label: "Dashboard", end: true },
    { to: "/doctor/appointments", icon: "📅", label: "Appointments" },
    { to: "/doctor/availability", icon: "🕐", label: "Availability" },
    { to: "/doctor/patients", icon: "🧑‍🤝‍🧑", label: "Patients" },
    { to: "/notifications", icon: "🔔", label: "Notifications" },
    { to: "/settings", icon: "⚙", label: "Settings" },
  ];
  return (
    <Shell items={items} bg="bg-brand-700" user={{ initials: "AR", name: "Dr. Amara Reyes", role: "Cardiologist" }}>
      {children}
    </Shell>
  );
}

export function AdminLayout({ children }) {
  const items = [
    { to: "/admin", icon: "⌂", label: "Dashboard", end: true },
    { to: "/admin/management", icon: "🛠", label: "Management" },
    { to: "/admin/reports", icon: "📊", label: "Reports" },
    { to: "/settings", icon: "⚙", label: "Settings" },
  ];
  return (
    <Shell items={items} bg="bg-brand-700" user={{ initials: "SA", name: "Sam Ahmed", role: "Admin" }}>
      {children}
    </Shell>
  );
}

/* Plain framed page (no sidebar) */
export function Frame({ children, className = "" }) {
  return (
    <div className={`flex min-h-screen w-full flex-col rounded-none border border-brand-100 bg-brand-50 p-8 shadow-frame max-sm:p-5 ${className}`}>
      <div className="flex-1">
        {children}
        <Footer />
      </div>
      
    </div>
  );
}


export function PageHeader({ title, subtitle, action }) {
  return (
    <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
      <div>
        <h1 className="text-[26px] font-bold leading-tight text-brand-900">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-ink-soft">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}
