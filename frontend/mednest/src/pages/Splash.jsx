import { Link } from "react-router-dom";
import { Logo, Button, Pill } from "../components/ui.jsx";
import Footer from "../components/Footer.jsx";

export default function Splash() {
  return (
   <div className="relative flex min-h-screen w-full flex-col overflow-hidden border border-brand-100 bg-brand-50 shadow-frame">
    {/* decorative blobs */}
      <div className="pointer-events-none absolute -right-24 top-0 h-[350px] w-[480px] rounded-bl-[100%] bg-brand-100/80" />
      <div className="pointer-events-none absolute -left-10 bottom-0 h-[190px] w-[260px] rounded-tr-[100%] bg-rose-100/70" />

      

<header className="sticky top-0 z-50 w-full border-b border-brand-100 bg-[#D5F3D8] px-5 py-4 shadow-sm">
  <div className="grid w-full grid-cols-3 items-center">

    {/* Left - Logo */}
    <div className="flex justify-start">
      <Link to="/" className="flex items-center">
        <Logo />
      </Link>
    </div>

    {/* Center - Navigation */}
    <nav className="flex items-center justify-center gap-14 whitespace-nowrap text-[16px] font-semibold text-ink-soft max-lg:gap-4 max-md:hidden">
      <Link to="/doctors" className="hover:text-brand-600">
        Find Doctors
      </Link>
      <Link to="/lab" className="hover:text-brand-600">
        Services
      </Link>
      <a href="#how" className="hover:text-brand-600">
        How it works
      </a>
      <Link to="/emergency" className="hover:text-brand-600">
        Contact
      </Link>
    </nav>

    {/* Right - Login and Register */}
    <div className="flex justify-end gap-3">
      <Button to="/auth" variant="outline" size="m">
        Log in
      </Button>
      <Button to="/auth?tab=register" variant="peach" size="l">
        Register
      </Button>
    </div>

  </div>
</header>



      <section className="relative z-10 mx-auto max-w-[680px] px-6 pt-20 text-center">
        <Pill tone="mint" className="!bg-white shadow-card">✦ Trusted by 40+ clinics</Pill>
        <h1 className="mt-6 text-5xl font-bold leading-[1.1] text-brand-900 max-sm:text-4xl">
          Book the right doctor, right on time.
        </h1>
        <p className="mx-auto mt-5 max-w-[440px] text-base leading-relaxed text-ink-soft">
          Find specialists, check real-time availability, and manage every appointment — from booking to
          prescriptions — in one calm, uncluttered place.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button to="/auth" variant="solid" size="lg">Get started</Button>
          <a href="#how" className="inline-flex items-center rounded-full border border-brand-100 bg-white/60 px-7 py-3.5 text-[15px] font-semibold text-ink-soft hover:bg-white">
            See how it works →
          </a>
        </div>
      </section>

      <section id="how" className="relative z-10 mx-auto mt-14 max-w-[840px] rounded-t-[32px] bg-white p-6 shadow-card">
        <div className="grid gap-4 md:grid-cols-3">
          <Link to="/doctors/amara-reyes" className="rounded-2xl border border-brand-100 p-5 transition hover:shadow-card">
            <Pill tone="green">Cardiology</Pill>
            <div className="mt-3 text-lg font-bold">Dr. Amara Reyes</div>
            <div className="text-sm text-ink-soft">Next slot · Today 4:30 PM</div>
          </Link>
          <Link to="/emergency" className="rounded-2xl border border-brand-100 p-5 transition hover:shadow-card">
            <Pill tone="pink">Emergency</Pill>
            <div className="mt-3 text-lg font-bold">24/7 rapid booking</div>
            <div className="text-sm text-ink-soft">Avg. response · 3 min</div>
          </Link>
          <Link to="/lab" className="rounded-2xl border border-brand-100 p-5 transition hover:shadow-card">
            <Pill tone="amber">Lab test</Pill>
            <div className="mt-3 text-lg font-bold">Blood panel</div>
            <div className="text-sm text-ink-soft">Home sample pickup</div>
          </Link>
        </div>
      </section>
      <div className="h-10" />
      <Footer />
    </div>
  );
}
