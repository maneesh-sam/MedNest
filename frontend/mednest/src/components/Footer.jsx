
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="w-full border-t border-brand-100 bg-[#F1F8F5] px-8 pb-6 pt-10 max-sm:px-5">
      <div className="mx-auto grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-5">

        {/* Brand */}
        <div className="lg:col-span-2">
          <Link to="/" className="mb-4 inline-flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#398E7D] text-sm font-bold text-white">
              M
            </span>
            <span className="text-xl font-bold text-brand-900">
              MedNest
            </span>
          </Link>

          <p className="max-w-sm text-sm leading-6 text-ink-soft">
            Your health, our priority. Find trusted doctors, book appointments
            and manage your healthcare in one place.
          </p>

          <div className="mt-4 flex gap-3">
            <span className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-brand-700">
              Trusted healthcare
            </span>
            <span className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-brand-700">
              Easy appointments
            </span>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-4 text-sm font-bold text-brand-900">
            Quick Links
          </h3>
          <div className="flex flex-col gap-3 text-sm text-ink-soft">
            <Link to="/" className="hover:text-brand-600">Home</Link>
            <Link to="/doctors" className="hover:text-brand-600">Find Doctors</Link>
            <Link to="/appointments" className="hover:text-brand-600">Appointments</Link>
            <Link to="/auth" className="hover:text-brand-600">Login / Register</Link>
          </div>
        </div>

        {/* Services */}
        <div>
          <h3 className="mb-4 text-sm font-bold text-brand-900">
            Our Services
          </h3>
          <div className="flex flex-col gap-3 text-sm text-ink-soft">
            <Link to="/doctors" className="hover:text-brand-600">Doctor Consultation</Link>
            <Link to="/lab" className="hover:text-brand-600">Lab Tests</Link>
            <Link to="/lab" className="hover:text-brand-600">Pharmacy</Link>
            <Link to="/emergency" className="hover:text-brand-600">Emergency Care</Link>
          </div>
        </div>

        {/* Support */}
        <div>
          <h3 className="mb-4 text-sm font-bold text-brand-900">
            Support
          </h3>
          <div className="flex flex-col gap-3 text-sm text-ink-soft">
            <Link to="/notifications" className="hover:text-brand-600">Notifications</Link>
            <Link to="/settings" className="hover:text-brand-600">Settings</Link>
            <Link to="/profile" className="hover:text-brand-600">My Profile</Link>
            <Link to="/emergency" className="hover:text-brand-600">Emergency Help</Link>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mx-auto mt-10 flex max-w-7xl flex-wrap items-center justify-between gap-3 border-t border-brand-100 pt-5">
        <p className="text-xs text-ink-soft">
          © {new Date().getFullYear()} MedNest. All rights reserved.
        </p>

        <p className="text-xs font-medium text-brand-700">
          Made with care for healthier lives.
        </p>
      </div>
    </footer>
  );
}
