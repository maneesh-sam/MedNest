import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Logo, Tabs, Button } from "../components/ui.jsx";

export default function Auth() {
  const [params] = useSearchParams();
  const [tab, setTab] = useState(params.get("tab") === "register" ? "Register" : "Log in");
  const nav = useNavigate();
  const isLogin = tab === "Log in";

  const submit = (e) => {
    e.preventDefault();
    nav("/patient");
  };

  return (
    <div className="mx-auto my-6 grid max-w-[1240px] overflow-hidden rounded-[28px] border border-brand-100 bg-brand-50 shadow-frame md:grid-cols-2 max-lg:my-0 max-lg:rounded-none">
      {/* left hero */}
      <div className="relative flex min-h-[420px] flex-col justify-between overflow-hidden bg-gradient-to-b from-brand-500 to-brand-700 p-12 text-white max-sm:p-7 md:min-h-[700px]">
        <div className="absolute -left-20 -top-16 h-72 w-72 rounded-full bg-white/10" />
        <div className="absolute -bottom-10 -right-16 h-72 w-60 rounded-full bg-peach-300/30" />
        <div className="relative"><Logo light /></div>
        <div className="relative">
          <h2 className="max-w-[420px] text-3xl font-bold leading-tight">Care that fits your calendar, not the other way around.</h2>
          <p className="mt-3 max-w-[300px] text-sm text-white/80">
            Real-time slots, digital records, and reminders that keep you a step ahead of every visit.
          </p>
        </div>
      </div>

      {/* right form */}
      <div className="flex flex-col justify-center px-14 py-12 max-sm:px-6">
        <div className="mx-auto w-full max-w-[490px]">
          <Tabs tabs={["Log in", "Register"]} value={tab} onChange={setTab} />
          <h1 className="mt-8 text-2xl font-bold">{isLogin ? "Welcome back" : "Create your account"}</h1>
          <p className="mt-1 text-sm text-ink-soft">
            {isLogin ? "Log in to manage your appointments and records." : "Join MedNest to book and manage your care."}
          </p>

          <form onSubmit={submit} className="mt-6 space-y-4">
            {!isLogin && (
              <div>
                <label className="label">Full name</label>
                <input className="field" placeholder="Jordan Lee" />
              </div>
            )}
            <div>
              <label className="label">Email address</label>
              <input type="email" className="field" placeholder="you@example.com" />
            </div>
            <div>
              <label className="label">Password</label>
              <input type="password" className="field" placeholder="••••••••" />
            </div>
            {isLogin ? (
              <div className="flex items-center justify-between text-sm text-ink-soft">
                <label className="flex items-center gap-2"><input type="checkbox" /> Remember me</label>
                <Link to="/auth" className="font-bold text-brand-600">Forgot password?</Link>
              </div>
            ) : (
              <label className="flex items-center gap-2 text-sm text-ink-soft"><input type="checkbox" /> I agree to the Terms & Privacy Policy</label>
            )}
            <Button variant="primary" size="lg" className="w-full">{isLogin ? "Log in" : "Create account"}</Button>
          </form>

          <div className="my-5 flex items-center gap-3 text-xs text-ink-faint">
            <span className="h-px flex-1 bg-brand-100" /> or continue with <span className="h-px flex-1 bg-brand-100" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button className="rounded-full border border-brand-100 bg-white py-3 text-sm font-semibold text-ink-soft hover:bg-brand-50">Google</button>
            <button className="rounded-full border border-brand-100 bg-white py-3 text-sm font-semibold text-ink-soft hover:bg-brand-50">Apple ID</button>
          </div>
          <p className="mt-6 text-center text-sm text-ink-soft">
            {isLogin ? "New here? " : "Already have an account? "}
            <button onClick={() => setTab(isLogin ? "Register" : "Log in")} className="font-bold text-brand-600">
              {isLogin ? "Create an account" : "Log in"}
            </button>
          </p>

          <div className="mt-6 flex justify-center gap-4 text-xs text-ink-faint">
            <Link to="/doctor" className="hover:text-brand-600">Demo: Doctor →</Link>
            <Link to="/admin" className="hover:text-brand-600">Demo: Admin →</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
