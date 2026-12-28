# MedNest – Hospital Appointment App (React + Tailwind CSS)

All 22 screens from the prototype, wired together with React Router.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build -> dist/
npm run build:single   # one self-contained dist/index.html
```

## Moving between pages

- Every button/link navigates to the matching screen (e.g. Get started → Login → Dashboard → 
tors → Profile → Availability → Booking → Payment).
- A floating **☰ Screens** button (bottom-right) lists all screens so you can jump anywhere.
- Login page has "Demo: Doctor" and "Demo: Admin" links to reach the other roles.

## Routes

| Route | Screen |
|---|---|
| `/` | 01 Splash & Welcome |
| `/auth` | 02 Login / Register |
| `/patient` | 03 Patient Dashboard |
| `/doctors` | 04 Doctor Listing |
| `/doctors/:slug` | 05 Doctor Profile |
| `/doctors/:slug/availability` | 06 Doctor Availability |
| `/book` | 07 Appointment Booking |
| `/appointments` | 08 Appointments & Payment |
| `/emergency` | 09 Emergency Booking |
| `/lab` | 9b Lab Tests & Pharmacy |
| `/notifications` | 10 Notifications |
| `/profile` | 11 Patient Profile |
| `/records` | 12 Medical Records |
| `/doctor`, `/doctor/appointments`, `/doctor/availability`, `/doctor/patients` | 13–16 Doctor |
| `/admin`, `/admin/management`, `/admin/reports` | 17–19 Admin |
| `/settings` | 20 Settings |
| `/states` | 21 Error & System States |

## Structure

```
src/
  App.jsx            routes
  data.js            sample data
  components/        ui.jsx, Layouts.jsx (sidebars), ScreenMenu.jsx
  pages/             one file per screen
```

Colours and fonts live in `tailwind.config.js`.
