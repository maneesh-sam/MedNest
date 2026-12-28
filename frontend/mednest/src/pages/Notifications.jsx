import { useState } from "react";
import { Link } from "react-router-dom";
import { Frame } from "../components/Layouts.jsx";
import { IconBox } from "../components/ui.jsx";
import { notifications } from "../data.js";

export default function Notifications() {
  const [read, setRead] = useState(false);
  return (
    <Frame>
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/patient" className="rounded-full border border-brand-100 bg-white px-3 py-1.5 text-sm font-semibold text-ink-soft hover:bg-brand-50">← Dashboard</Link>
          <h1 className="text-xl font-bold">Notifications</h1>
        </div>
        <button onClick={() => setRead(true)} className="text-sm font-bold text-brand-600">Mark all as read</button>
      </div>
      <div className="card divide-y divide-brand-100 px-6">
        {notifications.map((n) => (
          <div key={n.title} className={`flex items-center gap-4 py-5 transition ${read ? "opacity-60" : ""}`}>
            <IconBox tone={n.tone}>{n.icon}</IconBox>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-bold">{n.title}</div>
              <div className="text-sm text-ink-soft">{n.text}</div>
            </div>
            <span className="shrink-0 text-xs text-ink-faint">{n.time}</span>
          </div>
        ))}
      </div>
    </Frame>
  );
}
