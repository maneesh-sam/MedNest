import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import ScreenMenu from "./components/ScreenMenu.jsx";

import Splash from "./pages/Splash.jsx";
import Auth from "./pages/Auth.jsx";
import PatientDashboard from "./pages/PatientDashboard.jsx";
import DoctorListing from "./pages/DoctorListing.jsx";
import DoctorProfile from "./pages/DoctorProfile.jsx";
import DoctorAvailability from "./pages/DoctorAvailability.jsx";
import Booking from "./pages/Booking.jsx";
import Appointments from "./pages/Appointments.jsx";
import Emergency from "./pages/Emergency.jsx";
import LabPharmacy from "./pages/LabPharmacy.jsx";
import Notifications from "./pages/Notifications.jsx";
import PatientProfile from "./pages/PatientProfile.jsx";
import MedicalRecords from "./pages/MedicalRecords.jsx";
import DoctorDashboard from "./pages/DoctorDashboard.jsx";
import DoctorAppointments from "./pages/DoctorAppointments.jsx";
import DoctorAvailabilityMgmt from "./pages/DoctorAvailabilityMgmt.jsx";
import DoctorPatients from "./pages/DoctorPatients.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import AdminManagement from "./pages/AdminManagement.jsx";
import AdminReports from "./pages/AdminReports.jsx";
import Settings from "./pages/Settings.jsx";
import States, { NotFound } from "./pages/States.jsx";

function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollTop />
      <Routes>
        {/* Public */}
        <Route path="/" element={<Splash />} />
        <Route path="/auth" element={<Auth />} />

        {/* Patient */}
        <Route path="/patient" element={<PatientDashboard />} />
        <Route path="/doctors" element={<DoctorListing />} />
        <Route path="/doctors/:slug" element={<DoctorProfile />} />
        <Route path="/doctors/:slug/availability" element={<DoctorAvailability />} />
        <Route path="/book" element={<Booking />} />
        <Route path="/appointments" element={<Appointments />} />
        <Route path="/emergency" element={<Emergency />} />
        <Route path="/lab" element={<LabPharmacy />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/profile" element={<PatientProfile />} />
        <Route path="/records" element={<MedicalRecords />} />

        {/* Doctor */}
        <Route path="/doctor" element={<DoctorDashboard />} />
        <Route path="/doctor/appointments" element={<DoctorAppointments />} />
        <Route path="/doctor/availability" element={<DoctorAvailabilityMgmt />} />
        <Route path="/doctor/patients" element={<DoctorPatients />} />

        {/* Admin */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/management" element={<AdminManagement />} />
        <Route path="/admin/reports" element={<AdminReports />} />

        {/* System */}
        <Route path="/settings" element={<Settings />} />
        <Route path="/states" element={<States />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <ScreenMenu />
    </>
  );
}
