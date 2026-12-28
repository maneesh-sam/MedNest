export const doctors = [
  { slug: "amara-reyes", initials: "AR", tone: 0, name: "Dr. Amara Reyes", role: "Cardiologist", creds: "MD, FACC", tags: ["Hypertension", "Arrhythmia", "Heart failure"], rating: 4.9, reviews: 212, years: 12, place: "Main Campus" },
  { slug: "sana-patel", initials: "SP", tone: 1, name: "Dr. Sana Patel", role: "Dermatologist", creds: "MD", tags: ["Acne", "Eczema", "Skin allergies"], rating: 4.8, reviews: 150, years: 8, place: "North Wing" },
  { slug: "kian-osei", initials: "KO", tone: 2, name: "Dr. Kian Osei", role: "Dental Surgeon", creds: "DDS", tags: ["Cavities", "Root canal", "Braces"], rating: 4.7, reviews: 98, years: 6, place: "East Clinic" },
  { slug: "liu-mei", initials: "LM", tone: 3, name: "Dr. Liu Mei", role: "Pediatrician", creds: "MD", tags: ["Fever", "Vaccinations", "Growth checks"], rating: 5.0, reviews: 301, years: 15, place: "Main Campus" },
];

export const weekAvailability = [
  { day: "Mon, Aug 18", slots: ["9:00 AM", "11:30 AM"], full: "Fully booked (2)" },
  { day: "Tue, Aug 19", slots: ["10:00 AM", "2:00 PM", "4:30 PM"] },
  { day: "Wed, Aug 20", slots: ["9:30 AM", "1:00 PM", "3:30 PM"], highlight: true },
  { day: "Thu, Aug 21", slots: ["9:00 AM", "11:00 AM", "4:00 PM"] },
];

export const notifications = [
  { icon: "📅", tone: "green", title: "Appointment confirmed", text: "Dr. Amara Reyes confirmed your visit for Wed, Aug 20 at 1:00 PM.", time: "2m ago" },
  { icon: "🧪", tone: "amber", title: "Lab result ready", text: "Your blood panel results have been uploaded to Medical Records.", time: "1h ago" },
  { icon: "💊", tone: "pink", title: "Refill reminder", text: "Amoxicillin has 0 refills left — request a renewal.", time: "3h ago" },
  { icon: "⚠️", tone: "red", title: "Payment failed", text: "We couldn't process payment for your dental visit. Try again.", time: "Yesterday" },
  { icon: "✅", tone: "green", title: "Visit summary added", text: "Dr. Liu Mei added notes from your last visit.", time: "2d ago" },
];
