import { Link } from "react-router-dom";
import { Frame } from "../components/Layouts.jsx";
import { Button } from "../components/ui.jsx";

const states = [
  { icon: "⚠️", bg: "bg-rose-50", title: "Something went wrong", text: "We couldn't load this page. Check your connection and try again.", btn: "Retry", to: "/states" },
  { icon: "📭", bg: "bg-brand-100", title: "No appointments yet", text: "When you book a visit, it'll show up here.", btn: "Find a doctor", to: "/doctors" },
  { icon: "🔌", bg: "bg-peach-100", title: "You're offline", text: "Some features are unavailable until you reconnect.", btn: "Try again", to: "/states", ghost: true },
  { icon: "🔒", bg: "bg-rose-50", title: "Session expired", text: "For your security, please log in again.", btn: "Log in", to: "/auth" },
  { icon: "✅", bg: "bg-brand-100", title: "Booking confirmed!", text: "A confirmation has been sent to your email.", btn: "View appointment", to: "/appointments", outline: true },
  { icon: "🚫", bg: "bg-rose-50", title: "404 — Page not found", text: "The page you're looking for doesn't exist or moved.", btn: "Back to dashboard", to: "/patient" },
];

export default function States() {
  return (
    <Frame>
      <Link to="/patient" className="mb-5 inline-block rounded-full border border-brand-100 bg-white px-3 py-1.5 text-sm font-semibold text-ink-soft hover:bg-brand-50">← Dashboard</Link>
      <div className="grid gap-5 md:grid-cols-2">
        {states.map((s) => (
          <div key={s.title} className="card flex min-h-[290px] flex-col items-center justify-center p-8 text-center">
            <span className={`grid h-20 w-20 place-items-center rounded-blob text-4xl ${s.bg}`}>{s.icon}</span>
            <h3 className="mt-5 font-bold">{s.title}</h3>
            <p className="mt-1 max-w-[320px] text-sm text-ink-soft">{s.text}</p>
            <Button to={s.to} variant={s.ghost ? "ghost" : s.outline ? "outline" : "primary"} size="sm" className="mt-4">{s.btn}</Button>
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function NotFound() {
  return (
    <Frame className="text-center">
      <div className="py-20">
        <span className="grid mx-auto h-24 w-24 place-items-center rounded-blob bg-rose-50 text-5xl">🚫</span>
        <h1 className="mt-5 text-2xl font-bold">404 — Page not found</h1>
        <p className="mt-2 text-sm text-ink-soft">The page you're looking for doesn't exist or moved.</p>
        <Button to="/patient" className="mt-5">Back to dashboard</Button>
      </div>
    </Frame>
  );
}
